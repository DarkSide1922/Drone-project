/*
 * ============================================================
 * DroneDJIJJ — core script
 *   theme, language, login (against the API), the shared drone
 *   stream, stats, small helpers.
 * The AI snapshot / library / reports / recording code is in
 * library.js; translations are in lang.js; the API address is
 * in config.js.
 * ============================================================
 */

/* ============================================================
   Language and theme
   ============================================================ */
let currentLang = localStorage.getItem('drone_lang') || 'en';

function t(key, vars) {
  let s = (LANG[currentLang] || LANG.en)[key];
  if (s === undefined) s = LANG.en[key];
  if (s === undefined) return key;
  if (vars) s = s.replace(/\{(\w+)\}/g, (m, k) => (vars[k] !== undefined ? vars[k] : m));
  return s;
}

/* escape anything that came from the server or from other users before it goes into innerHTML */
function esc(v) {
  return String(v === null || v === undefined ? '' : v)
    .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
}

function applyLang(lang) {
  currentLang = lang;
  localStorage.setItem('drone_lang', lang);
  const L = LANG[lang] || LANG.en;
  document.documentElement.setAttribute('lang', lang);
  document.documentElement.setAttribute('dir', L.dir);

  document.querySelectorAll('[data-i18n]').forEach(el => {
    const v = L[el.getAttribute('data-i18n')];
    if (v !== undefined) el.textContent = v;
  });
  document.querySelectorAll('[data-i18n-ph]').forEach(el => {
    const v = L[el.getAttribute('data-i18n-ph')];
    if (v !== undefined) el.placeholder = v;
  });

  onProtoChange();
  if (cState.key) setCState(cState.key, cState.cls);

  const hTxt = document.getElementById('hStatus');
  const dot  = document.getElementById('hDot');
  if (hTxt && dot) {
    if (dot.classList.contains('live'))            hTxt.textContent = L.live_txt;
    else if (dot.classList.contains('connecting')) hTxt.textContent = L.connecting_txt;
    else                                           hTxt.textContent = L.offline;
  }
  const badge = document.getElementById('roleBadge');
  if (badge && session.role) badge.textContent = session.role === 'admin' ? t('badge_admin') : t('badge_viewer');

  document.querySelectorAll('.lang-btn').forEach(b => b.classList.toggle('active', b.dataset.lang === lang));
  if (typeof onLangChanged === 'function') onLangChanged();
}

function toggleTheme() {
  const html = document.documentElement;
  const next = html.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
  html.setAttribute('data-theme', next);
  localStorage.setItem('drone_theme', next);
}

(function applyStoredTheme() {
  const saved = localStorage.getItem('drone_theme');
  if (saved) document.documentElement.setAttribute('data-theme', saved);
})();

/* ============================================================
   Globals
   ============================================================ */
let session = {
  token: sessionStorage.getItem('drone_token'),
  role:  sessionStorage.getItem('drone_role'),
};
let hlsObj = null, streamStart = null, retryTimer = null, streamWanted = false;
let uptimeTick = null, statsTick = null, cfgTimer = null;
let recons = 0, currentUrl = '', isMuted = true, totalFrags = 0;
let sharedKey = '', sharedStamp = '';
let cState = { key: 'idle', cls: '' };                 // connection state, kept as a key so it re-translates
let statBase = { total: 0, dropped: 0 };               // "Reset stats" baseline (the browser counters never reset)
let fpsLast = null;                                    // previous {total, time} sample, for a real frame rate

const vid = document.getElementById('drone');

/* ============================================================
   API helper
   ============================================================ */
const API = ((window.DRONE_CONFIG && window.DRONE_CONFIG.API) || '/api').replace(/\/+$/, '');

async function api(path, opts = {}) {
  const headers = Object.assign({}, opts.headers || {});
  if (session.token) headers['Authorization'] = 'Bearer ' + session.token;
  let body = opts.body;
  if (opts.json !== undefined) { headers['Content-Type'] = 'application/json'; body = JSON.stringify(opts.json); }
  let res;
  try {
    res = await fetch(API + path, { method: opts.method || 'GET', headers, body });
  } catch (e) {
    throw Object.assign(new Error(t('err_server')), { network: true });
  }
  const data = await res.json().catch(() => ({}));
  if (res.status === 401 && session.token) { sessionExpired(); throw Object.assign(new Error('expired'), { status: 401 }); }
  if (!res.ok) throw Object.assign(new Error(data.error || res.statusText), { status: res.status, data });
  return data;
}

function mediaUrl(id, variant) {
  return `${API}/media/${encodeURIComponent(id)}/${variant}?t=${encodeURIComponent(session.token || '')}`;
}

function sessionExpired() {
  sessionStorage.setItem('drone_notice', 'session_expired');
  clearSession();
  location.reload();
}

function clearSession() {
  sessionStorage.removeItem('drone_token');
  sessionStorage.removeItem('drone_role');
  session = { token: null, role: null };
}

/* ============================================================
   Login
   ============================================================ */
function showLoginError(key) {
  const row = document.getElementById('loginErr');
  const txt = document.getElementById('loginErrText');
  txt.setAttribute('data-i18n', key);
  txt.textContent = t(key);
  row.classList.add('show');
}

async function doLogin() {
  const inp = document.getElementById('passInput');
  const btn = document.getElementById('loginBtn');
  if (!inp.value) { inp.focus(); return; }
  btn.disabled = true;
  try {
    const r = await api('/login', { method: 'POST', json: { passcode: inp.value } });
    session = { token: r.token, role: r.role };
    sessionStorage.setItem('drone_token', r.token);
    sessionStorage.setItem('drone_role', r.role);
    document.getElementById('loginErr').classList.remove('show');
    inp.value = '';
    enterApp();
    logEvent('✅ ' + t('log_login', { role: t(r.role === 'admin' ? 'badge_admin' : 'badge_viewer') }));
  } catch (e) {
    showLoginError(e.network ? 'err_server' : e.status === 429 ? 'err_locked' : 'err_msg');
    inp.value = '';
    inp.focus();
  } finally {
    btn.disabled = false;
  }
}

function togglePassVis() {
  const inp  = document.getElementById('passInput');
  const icon = document.getElementById('eyeIcon');
  if (inp.type === 'password') {
    inp.type = 'text';
    icon.innerHTML = `<path d="M17.94 17.94A10.07 10.07 0 0112 20c-7 0-11-8-11-8a18.45 18.45 0 015.06-5.94M9.9 4.24A9.12 9.12 0 0112 4c7 0 11 8 11 8a18.5 18.5 0 01-2.16 3.19m-6.72-1.07a3 3 0 11-4.24-4.24"/><line x1="1" y1="1" x2="23" y2="23"/>`;
  } else {
    inp.type = 'password';
    icon.innerHTML = `<path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/>`;
  }
}

function enterApp() {
  applyRole(session.role);
  const ls = document.getElementById('loginScreen');
  ls.classList.add('fade-out');
  setTimeout(() => { ls.style.display = 'none'; }, 450);
  document.getElementById('appShell').classList.add('visible');
  startConfigSync();
  if (typeof startLibrarySync === 'function') startLibrarySync();
}

async function doLogout() {
  try { await api('/logout', { method: 'POST' }); } catch (e) { /* leaving anyway */ }
  stopStream(false);
  clearSession();
  location.reload();
}

/* ============================================================
   Role
   ============================================================ */
function applyRole(role) {
  const badge = document.getElementById('roleBadge');
  badge.textContent = role === 'admin' ? t('badge_admin') : t('badge_viewer');
  badge.className   = `rbadge ${role}`;
  document.body.classList.toggle('role-admin', role === 'admin');
  document.body.classList.toggle('role-viewer', role !== 'admin');

  const sub = document.getElementById('noFeedSub');
  if (sub) {
    sub.setAttribute('data-i18n', role === 'admin' ? 'no_feed_sub' : 'no_feed_viewer');
    sub.textContent = t(role === 'admin' ? 'no_feed_sub' : 'no_feed_viewer');
  }
  switchTab(role === 'admin' ? 'setup' : 'library');
}

function switchTab(name) {
  document.querySelectorAll('.stab').forEach(b   => b.classList.remove('on'));
  document.querySelectorAll('.spanel').forEach(p => p.classList.remove('on'));
  const btn = document.getElementById('tab-' + name);
  const pnl = document.getElementById('panel-' + name);
  if (btn) btn.classList.add('on');
  if (pnl) pnl.classList.add('on');
  if (name === 'library' && typeof loadLibrary === 'function') { loadLibrary(true, { silent: true }); loadModelInfo(); }
}

function toggleSidebar(force) {
  const sb = document.getElementById('sidebar');
  const open = typeof force === 'boolean' ? force : !sb.classList.contains('open');
  sb.classList.toggle('open', open);
  document.getElementById('sidebarBackdrop').classList.toggle('show', open);
  const btn = document.getElementById('mobToggle');
  if (btn) btn.setAttribute('aria-expanded', String(open));
}

document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && !document.getElementById('repModal')) toggleSidebar(false);
});

/* ============================================================
   Shared drone stream
   The admin's Connect button saves the stream on the server.
   Every logged-in browser polls it and plays whatever is active,
   so viewers never type anything.
   ============================================================ */
function onProtoChange() {
  const p = document.getElementById('protocol');
  if (!p) return;
  const hints = { hls: t('hls_hint'), rtmp_note: t('rtmp_hint'), webrtc: t('webrtc_hint') };
  const ph = document.getElementById('protoHint');
  if (ph) ph.textContent = hints[p.value] || '';
}

/* Stream Key: typing "drone2" turns …/hls/drone.m3u8 into …/hls/drone2.m3u8 (and the other way round) */
const HLS_NAME = /\/([^\/?#]+)\.m3u8(?=$|[?#])/;

function keyFromUrl(url) { const m = HLS_NAME.exec(url || ''); return m ? decodeURIComponent(m[1]) : ''; }

function onKeyInput() {
  const key = document.getElementById('streamKey').value.trim();
  const su  = document.getElementById('streamUrl');
  if (!key || !/^[\w.-]+$/.test(key)) return;
  if (HLS_NAME.test(su.value)) su.value = su.value.replace(HLS_NAME, '/' + key + '.m3u8');
}

function onUrlInput() {
  const k = keyFromUrl(document.getElementById('streamUrl').value);
  if (k) document.getElementById('streamKey').value = k;
}

function startConfigSync() {
  pollConfig();
  clearInterval(cfgTimer);
  cfgTimer = setInterval(pollConfig, 8000);
}

async function pollConfig() {
  try { applySharedConfig(await api('/config')); } catch (e) { /* offline: keep what is playing */ }
}

function applySharedConfig(cfg) {
  if (cfg.updated_at && sharedStamp && cfg.updated_at < sharedStamp) return;   // stale answer
  if (cfg.updated_at) sharedStamp = cfg.updated_at;

  const su = document.getElementById('streamUrl');
  if (su && cfg.url && document.activeElement !== su && document.activeElement !== document.getElementById('streamKey')) {
    su.value = cfg.url;
    onUrlInput();
  }

  const key = cfg.active && cfg.url ? cfg.url : '';
  if (key === sharedKey) return;
  sharedKey = key;
  if (key) {
    startPlayback(key);
  } else if (streamWanted || hlsObj) {
    stopStream(false);
    logEvent('⏹ ' + t('stream_stopped_shared'));
  }
}

/* admin: Connect */
async function startStream() {
  const url   = document.getElementById('streamUrl').value.trim();
  const proto = document.getElementById('protocol').value;
  if (!url) { showSetupAlert('warn', t('enter_url')); return; }
  if (proto !== 'hls') { showSetupAlert('warn', proto === 'rtmp_note' ? t('rtmp_warn') : t('webrtc_warn')); return; }
  if (location.protocol === 'https:' && /^http:/i.test(url)) { showSetupAlert('warn', t('mixed_warn')); return; }
  clearSetupAlert();
  try {
    const cfg = await api('/config', { method: 'PUT', json: { url, protocol: proto, active: true } });
    sharedKey = '';                 // force a fresh connection even if the URL is unchanged
    applySharedConfig(cfg);
    toast(t('stream_shared'), 'ok');
  } catch (e) {
    showSetupAlert('err', e.network ? t('err_server') : t('cfg_save_failed'));
  }
}

/* admin: Stop */
async function stopSharedStream() {
  const url = document.getElementById('streamUrl').value.trim();
  try {
    const cfg = await api('/config', { method: 'PUT', json: { url, protocol: 'hls', active: false } });
    applySharedConfig(cfg);
    stopStream(false);
    toast(t('stream_stopped_shared'), '');
  } catch (e) {
    showSetupAlert('err', e.network ? t('err_server') : t('cfg_save_failed'));
  }
}

function startPlayback(url) {
  teardownPlayer();
  streamWanted = true;
  currentUrl = url;
  const pill = document.getElementById('urlPill');
  if (pill) { pill.removeAttribute('data-i18n'); pill.textContent = url; pill.classList.add('has-url'); }   // a URL is not translated
  setCState('connecting_txt', 'warn'); setHeaderStatus('connecting');
  updateEl('nd-url', url);
  updateEl('nd-proto', 'HLS');
  connectHLS(url);
}

function connectHLS(url) {
  clearTimeout(retryTimer);
  if (hlsObj) { hlsObj.destroy(); hlsObj = null; }
  if (typeof Hls !== 'undefined' && Hls.isSupported()) {
    hlsObj = new Hls({
      liveSyncDuration: 3, liveMaxLatencyDuration: 7,
      lowLatencyMode: true, fragLoadingMaxRetry: 12, manifestLoadingMaxRetry: 12,
    });
    const me = hlsObj;
    me.loadSource(url);
    me.attachMedia(vid);
    me.on(Hls.Events.MANIFEST_PARSED, () => {
      setCState('st_connected', 'ok');
      setHeaderStatus('live'); onStreamReady();
      logEvent('✅ HLS: ' + url);
    });
    me.on(Hls.Events.ERROR, (_, d) => {
      if (!d.fatal) return;
      setCState('st_err_retry', 'err');
      setHeaderStatus('connecting');
      recons++; updateEl('st-recon', recons); updateEl('cRecon', recons);
      logEvent('⚠️ ' + t('log_hls_err', { n: recons }));
      me.destroy();
      if (hlsObj === me) hlsObj = null;
      if (streamWanted && currentUrl === url) retryTimer = setTimeout(() => connectHLS(url), 3000);
    });
    me.on(Hls.Events.FRAG_LOADED,   () => { totalFrags++; updateEl('st-frags', totalFrags); });
    me.on(Hls.Events.FRAG_BUFFERED, () => {
      const bw = Math.round((me.bandwidthEstimate || 0) / 1000);
      updateEl('st-bw', bw > 0 ? bw + ' kbps' : '— kbps');
      document.getElementById('bwBar').style.width = Math.min(100, (bw / 10000) * 100) + '%';
    });
    me.on(Hls.Events.LEVEL_SWITCHED, (_, d) => updateEl('st-lvl', 'L' + d.level));
  } else if (vid.canPlayType('application/vnd.apple.mpegurl')) {
    vid.crossOrigin = 'anonymous';
    vid.src = url;
    vid.onloadedmetadata = () => {
      setCState('st_connected_native', 'ok');
      setHeaderStatus('live'); onStreamReady();
    };
    vid.onerror = () => {
      setCState('st_err_retry', 'err'); setHeaderStatus('connecting');
      recons++; updateEl('st-recon', recons); updateEl('cRecon', recons);
      if (streamWanted && currentUrl === url) retryTimer = setTimeout(() => connectHLS(url), 3000);
    };
  } else {
    showSetupAlert('err', t('no_hls'));
    setCState('st_unsupported', 'err');
  }
}

function onStreamReady() {
  vid.play().catch(() => {});
  document.getElementById('noFeed').classList.add('gone');
  document.getElementById('vw').classList.add('has-feed');
  document.getElementById('liveTag').classList.add('show');
  document.getElementById('streamTimer').style.display = 'block';
  if (!streamStart) { streamStart = Date.now(); updateEl('st-started', new Date().toLocaleString()); }
  startUptime(); startStatsPoll();
}

function teardownPlayer() {
  clearTimeout(retryTimer);
  if (hlsObj) { hlsObj.destroy(); hlsObj = null; }
  vid.onloadedmetadata = null; vid.onerror = null;
  vid.removeAttribute('src');
  vid.load();
  clearInterval(uptimeTick); clearInterval(statsTick);
  streamStart = null;
  statBase = { total: 0, dropped: 0 };   // a new <video> source starts its counters at 0
  fpsLast = null;
}

function stopStream(notify = true) {
  if (typeof isRecording !== 'undefined' && isRecording) {   // keep what was recorded instead of filming a dead feed
    stopRecording();
    toast(t('rec_stream_ended'), '');
  }
  streamWanted = false;
  sharedKey = '';
  teardownPlayer();
  document.getElementById('noFeed').classList.remove('gone');
  document.getElementById('vw').classList.remove('has-feed');
  document.getElementById('liveTag').classList.remove('show');
  document.getElementById('streamTimer').style.display = 'none';
  setCState('idle', ''); setHeaderStatus('idle');
  if (notify) toast(t('disconnected'), '');
}

/* ============================================================
   Timers and stats
   ============================================================ */
function startUptime() {
  clearInterval(uptimeTick);
  uptimeTick = setInterval(() => {
    const secs = Math.floor((Date.now() - streamStart) / 1000);
    const fmt  = `${pad(Math.floor(secs / 3600))}:${pad(Math.floor((secs % 3600) / 60))}:${pad(secs % 60)}`;
    updateEl('st-uptime', fmt);
    updateEl('vcTime', fmt);
    updateEl('streamTimer', fmt);
  }, 1000);
}

function startStatsPoll() {
  clearInterval(statsTick);
  statsTick = setInterval(() => {
    if (vid.videoWidth) {
      const res = `⁦${vid.videoWidth}×${vid.videoHeight}⁩`;   // isolated so Arabic layout does not flip it to H×W
      updateEl('st-res', res); updateEl('cRes', res);
    }
    if (vid.buffered && vid.buffered.length) {
      const ahead = (vid.buffered.end(vid.buffered.length - 1) - vid.currentTime).toFixed(2);
      updateEl('st-buf', ahead + 's'); updateEl('cBuf', ahead + 's');
    }
    if (vid.getVideoPlaybackQuality) {
      const q = vid.getVideoPlaybackQuality();
      if (q.totalVideoFrames < statBase.total) statBase = { total: 0, dropped: 0 };   // player was rebuilt
      const total = q.totalVideoFrames - statBase.total;
      const dropped = q.droppedVideoFrames - statBase.dropped;
      updateEl('st-drop', dropped); updateEl('st-totalF', total);
      const now = performance.now();
      if (fpsLast && now > fpsLast.time && q.totalVideoFrames >= fpsLast.total) {
        const fps = Math.round((q.totalVideoFrames - fpsLast.total) / ((now - fpsLast.time) / 1000));
        updateEl('st-fps', fps > 0 ? fps : '—');
      }
      fpsLast = { total: q.totalVideoFrames, time: now };
      if (total > 0) updateEl('st-qual', (((total - dropped) / total) * 100).toFixed(1) + '%');
    }
  }, 2000);
}

function resetStats() {
  ['st-fps', 'st-res', 'st-buf', 'st-lvl', 'st-bw'].forEach(id => updateEl(id, '—'));
  ['st-drop', 'st-recon', 'st-totalF', 'st-frags'].forEach(id => updateEl(id, '0'));
  document.getElementById('bwBar').style.width = '0%';
  recons = 0; totalFrags = 0;
  updateEl('cRecon', '0'); updateEl('st-qual', '—');
  if (vid.getVideoPlaybackQuality) {
    const q = vid.getVideoPlaybackQuality();
    statBase = { total: q.totalVideoFrames, dropped: q.droppedVideoFrames };
  }
  fpsLast = null;
  if (streamStart) { streamStart = Date.now(); updateEl('st-started', new Date().toLocaleString()); }
  toast(t('stats_reset'), 'ok');
}

/* ============================================================
   Video controls
   ============================================================ */
function toggleMute() {
  isMuted = !isMuted; vid.muted = isMuted;
  document.getElementById('muteIcon').innerHTML = isMuted
    ? `<path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3A4.5 4.5 0 0014 7.97v8.05c1.48-.73 2.5-2.25 2.5-4.02zM14 3.23v2.06c2.89.86 5 3.54 5 6.71s-2.11 5.85-5 6.71v2.06c4.01-.91 7-4.49 7-8.77s-2.99-7.86-7-8.77z"/>`
    : `<path d="M16.5 12A4.5 4.5 0 0014 7.97v2.21l2.45 2.45c.03-.2.05-.41.05-.63zm2.5 0c0 .94-.2 1.82-.54 2.64l1.51 1.51A8.796 8.796 0 0021 12c0-4.28-2.99-7.86-7-8.77v2.06c2.89.86 5 3.54 5 6.71zM4.27 3L3 4.27 7.73 9H3v6h4l5 5v-6.73l4.25 4.25c-.67.52-1.42.93-2.25 1.18v2.06A8.99 8.99 0 0017.73 18l2 2L21 18.73l-18-18L4.27 3zM12 4L9.91 6.09 12 8.18V4z"/>`;
}

function toggleFS() {
  const wrap = document.getElementById('vw');
  const fsEl = document.fullscreenElement || document.webkitFullscreenElement;
  if (fsEl) { (document.exitFullscreen || document.webkitExitFullscreen).call(document); return; }
  if (wrap.requestFullscreen)            wrap.requestFullscreen().catch(() => {});
  else if (wrap.webkitRequestFullscreen) wrap.webkitRequestFullscreen();
  else if (vid.webkitEnterFullscreen)    vid.webkitEnterFullscreen();   // iPhone Safari
}

/* ============================================================
   Users (admin)
   ============================================================ */
async function changePass(role) {
  const inp = document.getElementById(role === 'admin' ? 'newAdminPass' : 'newViewerPass');
  if (!inp) return;
  const val = inp.value.trim();
  if (val.length < 6) { toast(t('min_6'), 'bad'); return; }
  const name = t(role === 'admin' ? 'badge_admin' : 'badge_viewer');
  try {
    const r = await api('/admin/passcode', { method: 'POST', json: { role, passcode: val } });
    inp.value = '';
    toast(r.signed_out ? t('pass_updated_out', { role: name, n: r.signed_out }) : t('pass_updated', { role: name }), 'ok');
    logEvent('🔑 ' + t('log_pass_changed', { role: name }));
  } catch (e) {
    toast(e.network ? t('err_server') : (e.data && e.data.error === 'same_as_other_role'
      ? t('pass_same') : t('cfg_save_failed')), 'bad');
  }
}

function copyUrl() {
  if (!currentUrl) { toast(t('no_url_set'), 'bad'); return; }
  navigator.clipboard?.writeText(currentUrl)
    .then(() => toast(t('url_copied'), 'ok'))
    .catch(() => toast(t('copy_failed'), 'bad'));
}

function logEvent(msg) {
  const log = document.getElementById('eventLog');
  if (!log) return;
  log.textContent += (log.textContent ? '\n' : '') + '[' + new Date().toLocaleTimeString() + '] ' + msg;
  log.scrollTop = log.scrollHeight;
}

function clearLog() { document.getElementById('eventLog').textContent = t('log_cleared'); }

/* ============================================================
   Helpers
   ============================================================ */
function updateEl(id, val) { const el = document.getElementById(id); if (el) el.textContent = val; }
function pad(n) { return String(n).padStart(2, '0'); }

function setCState(key, cls) {
  cState = { key, cls };
  const el = document.getElementById('cState');
  if (el) { el.textContent = t(key); el.className = `info-val ${cls}`; }
  const cp = document.getElementById('cProto');
  if (cp) cp.textContent = 'HLS';
}

function setHeaderStatus(state) {
  const dot = document.getElementById('hDot');
  const txt = document.getElementById('hStatus');
  dot.className = 'sdot';
  if (state === 'live')            { dot.classList.add('live');       txt.textContent = t('live_txt'); }
  else if (state === 'connecting') { dot.classList.add('connecting'); txt.textContent = t('connecting_txt'); }
  else                             {                                   txt.textContent = t('offline'); }
}

function showSetupAlert(type, msg) {
  document.getElementById('setupAlert').innerHTML = `<div class="alert ${type}">${esc(msg)}</div>`;
}
function clearSetupAlert() { document.getElementById('setupAlert').innerHTML = ''; }

let toastTimer;
function toast(msg, cls) {
  const el = document.getElementById('toast');
  el.className = 'toast ' + (cls || ''); el.textContent = msg;
  el.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove('show'), 3500);
}

function formatSize(bytes) {
  if (bytes < 1024) return bytes + ' B';
  if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + ' KB';
  return (bytes / (1024 * 1024)).toFixed(1) + ' MB';
}

/* ============================================================
   Start-up
   ============================================================ */
(function init() {
  applyLang(currentLang);
  logEvent(t('sys_ready'));
  onUrlInput();

  const notice = sessionStorage.getItem('drone_notice');
  if (notice) { sessionStorage.removeItem('drone_notice'); showLoginError(notice); }

  if (session.token && session.role) {
    // a stored session is only trusted once the server confirms it
    api('/config').then(cfg => {
      enterApp();
      applySharedConfig(cfg);
      logEvent('🔄 ' + t('log_restored', { role: t(session.role === 'admin' ? 'badge_admin' : 'badge_viewer') }));
    }).catch(e => { if (e.network) showLoginError('err_server'); });
  }
})();
