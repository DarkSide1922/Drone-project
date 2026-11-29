/*
 * ============================================================
 * DronDjiJJ.cloud — ملف JavaScript الرئيسي
 * يتضمن: تبديل الوضع، تعدد اللغات، تسجيل الدخول،
 *         بث HLS، الإحصاءات، إدارة المستخدمين
 * ============================================================
 */

/* ============================================================
   قاموس الترجمة — عربي وإنجليزي
   ============================================================ */
const LANG = {
  en: {
    dir: 'ltr',
    brand:          'DronDjiJJ.cloud',
    tagline:        'Live aerial feed — enter passcode to access',
    passcode_label: 'Access Passcode',
    passcode_ph:    '••••••••',
    sign_in:        'Sign In',
    footer_lock:    '🔐 DronDjiJJ.cloud · Secured Access',
    err_msg:        'Incorrect passcode — please try again.',
    sign_out:       'Sign out',
    offline:        'Offline',
    live_txt:       'Live',
    connecting_txt: 'Connecting…',
    no_feed:        'No Active Feed',
    no_feed_sub:    'Waiting for stream…\nOpen Setup tab to connect.',
    no_feed_viewer: 'Waiting for the drone feed…\nContact admin for access issues.',
    no_stream:      'No stream configured',
    copy_url:       'Copy URL',
    tab_setup:      'Setup',
    tab_stats:      'Stats',
    tab_users:      'Users',
    sec_stream:     'Stream Configuration',
    proto_label:    'Protocol',
    url_label:      'Stream URL',
    url_ph:         'http://your-vps/hls/drone.m3u8',
    url_hint:       'Your VPS HLS endpoint.',
    key_label:      'Stream Key',
    key_ph:         'drone',
    key_hint:       'Key entered in DJI Fly (e.g. "drone").',
    btn_connect:    'Connect',
    btn_stop:       'Stop',
    sec_conn:       'Connection Status',
    state_lbl:      'State',
    proto_lbl:      'Protocol',
    buffer_lbl:     'Buffer',
    res_lbl:        'Resolution',
    recon_lbl:      'Reconnects',
    idle:           'Idle',
    sec_health:     'Stream Health',
    uptime_lbl:     'Uptime',
    fps_lbl:        'Frame Rate',
    res_lbl2:       'Resolution',
    drop_lbl:       'Dropped',
    buf_lbl:        'Buffer',
    recon_lbl2:     'Reconnects',
    frags_lbl:      'HLS Segments',
    lvl_lbl:        'Quality Level',
    bw_lbl:         'Bandwidth',
    totalF_lbl:     'Total Frames',
    qual_lbl:       'Quality',
    start_lbl:      'Started At',
    net_lbl:        'Network Detail',
    codec_lbl:      'Codec',
    container_lbl:  'Container',
    player_lbl:     'Player',
    reset_stats:    '↺ Reset stats',
    sec_access:     'Access Control',
    access_info:    'Passcodes saved locally. Change these on first login.',
    admin_name:     'Admin',
    admin_role:     'Full access · all tabs',
    viewer_name:    'Viewer',
    viewer_role:    'Watch-only · stats',
    new_pass_ph:    'New passcode',
    save_btn:       'Save',
    sec_saved_url:  'Saved Stream URL',
    saved_url_ph:   'HLS URL to persist across sessions',
    save_url_btn:   'Save URL',
    sec_log:        'Event Log',
    clear_log:      'Clear log',
    sys_ready:      'System ready.',
    log_cleared:    'Log cleared.',
    min_6:          'Min 6 characters required',
    url_first:      'Enter a URL first',
    no_url_set:     'No URL set',
    url_copied:     'URL copied',
    copy_failed:    'Copy failed',
    url_saved:      'URL saved',
    disconnected:   'Stream disconnected',
    snapshot_tab:   'Snapshot opened in new tab',
    no_video:       'No video active',
    stats_reset:    'Stats reset',
    hls_hint:       'HLS converts RTMP output to browser-playable video.',
    rtmp_hint:      '⚠️ RTMP cannot play in browsers — switch to HLS.',
    webrtc_hint:    'WebRTC needs a signaling server. Advanced setup.',
    rtmp_warn:      'Switch to HLS protocol. RTMP cannot play in browsers natively.',
    webrtc_warn:    'WebRTC requires a signaling server on your VPS.',
    no_hls:         '❌ Your browser does not support HLS. Use Chrome or Firefox.',
    enter_url:      '⚠️ Enter a Stream URL first.',
    badge_admin:    'Admin',
    badge_viewer:   'Viewer',
    local_time:     'local time',
    sec_lbl:        'seconds',
    frames_lbl:     'frames',
    retries_lbl:    'retries',
    loaded_lbl:     'loaded',
    hls_level:      'HLS level',
    estimated:      'estimated',
    decoded:        'decoded',
    good_frames:    '% good frames',
    hh_mm_ss:       'HH:MM:SS',
    fps_unit:       'fps',
    w_x_h:          'W × H',
  },
  ar: {
    dir: 'rtl',
    brand:          'DronDjiJJ.cloud',
    tagline:        'بث هوائي مباشر — أدخل كلمة المرور للوصول',
    passcode_label: 'كلمة المرور',
    passcode_ph:    '••••••••',
    sign_in:        'تسجيل الدخول',
    footer_lock:    '🔐 DronDjiJJ.cloud · وصول آمن',
    err_msg:        'كلمة المرور غير صحيحة — حاول مجدداً.',
    sign_out:       'تسجيل الخروج',
    offline:        'غير متصل',
    live_txt:       'مباشر',
    connecting_txt: 'جاري الاتصال…',
    no_feed:        'لا يوجد بث نشط',
    no_feed_sub:    'في انتظار البث…\nافتح تبويب الإعداد للاتصال.',
    no_feed_viewer: 'في انتظار بث الطائرة…\nتواصل مع المسؤول.',
    no_stream:      'لم يُضبط أي بث',
    copy_url:       'نسخ الرابط',
    tab_setup:      'الإعداد',
    tab_stats:      'الإحصاء',
    tab_users:      'المستخدمون',
    sec_stream:     'إعدادات البث',
    proto_label:    'البروتوكول',
    url_label:      'رابط البث',
    url_ph:         'http://your-vps/hls/drone.m3u8',
    url_hint:       'نقطة نهاية HLS على الخادم.',
    key_label:      'مفتاح البث',
    key_ph:         'drone',
    key_hint:       'المفتاح المُدخل في تطبيق DJI Fly.',
    btn_connect:    'اتصال',
    btn_stop:       'إيقاف',
    sec_conn:       'حالة الاتصال',
    state_lbl:      'الحالة',
    proto_lbl:      'البروتوكول',
    buffer_lbl:     'المخزن المؤقت',
    res_lbl:        'الدقة',
    recon_lbl:      'إعادة الاتصال',
    idle:           'خامل',
    sec_health:     'صحة البث',
    uptime_lbl:     'مدة التشغيل',
    fps_lbl:        'معدل الإطارات',
    res_lbl2:       'الدقة',
    drop_lbl:       'الإطارات المفقودة',
    buf_lbl:        'المخزن المؤقت',
    recon_lbl2:     'إعادة الاتصال',
    frags_lbl:      'مقاطع HLS',
    lvl_lbl:        'مستوى الجودة',
    bw_lbl:         'عرض النطاق',
    totalF_lbl:     'إجمالي الإطارات',
    qual_lbl:       'الجودة',
    start_lbl:      'وقت البدء',
    net_lbl:        'تفاصيل الشبكة',
    codec_lbl:      'ترميز الفيديو',
    container_lbl:  'الحاوية',
    player_lbl:     'المشغل',
    reset_stats:    '↺ إعادة تعيين الإحصاء',
    sec_access:     'التحكم بالوصول',
    access_info:    'كلمات المرور محفوظة محلياً. غيّرها عند أول دخول.',
    admin_name:     'المسؤول',
    admin_role:     'وصول كامل · جميع التبويبات',
    viewer_name:    'مشاهد',
    viewer_role:    'مشاهدة فقط · الإحصاء',
    new_pass_ph:    'كلمة مرور جديدة',
    save_btn:       'حفظ',
    sec_saved_url:  'رابط البث المحفوظ',
    saved_url_ph:   'رابط HLS للحفاظ عليه بين الجلسات',
    save_url_btn:   'حفظ الرابط',
    sec_log:        'سجل الأحداث',
    clear_log:      'مسح السجل',
    sys_ready:      'النظام جاهز.',
    log_cleared:    'تم مسح السجل.',
    min_6:          'الحد الأدنى 6 أحرف',
    url_first:      'أدخل رابطاً أولاً',
    no_url_set:     'لم يُعيَّن رابط',
    url_copied:     'تم نسخ الرابط',
    copy_failed:    'فشل النسخ',
    url_saved:      'تم حفظ الرابط',
    disconnected:   'تم قطع البث',
    snapshot_tab:   'تم فتح لقطة الشاشة في تبويب جديد',
    no_video:       'لا يوجد فيديو نشط',
    stats_reset:    'تم إعادة تعيين الإحصاء',
    hls_hint:       'يحوّل HLS مخرجات RTMP إلى فيديو قابل للتشغيل في المتصفح.',
    rtmp_hint:      '⚠️ RTMP لا يعمل في المتصفح — استخدم HLS.',
    webrtc_hint:    'WebRTC يتطلب خادم إشارات. إعداد متقدم.',
    rtmp_warn:      'بدّل إلى HLS. بروتوكول RTMP لا يعمل في المتصفحات.',
    webrtc_warn:    'WebRTC يتطلب خادم إشارات على الخادم الخاص بك.',
    no_hls:         '❌ متصفحك لا يدعم HLS. استخدم Chrome أو Firefox.',
    enter_url:      '⚠️ أدخل رابط البث أولاً.',
    badge_admin:    'مسؤول',
    badge_viewer:   'مشاهد',
    local_time:     'التوقيت المحلي',
    sec_lbl:        'ثانية',
    frames_lbl:     'إطار',
    retries_lbl:    'محاولة',
    loaded_lbl:     'محمّل',
    hls_level:      'مستوى HLS',
    estimated:      'تقديري',
    decoded:        'مُفكَّك',
    good_frames:    '% إطارات سليمة',
    hh_mm_ss:       'س:د:ث',
    fps_unit:       'إطار/ث',
    w_x_h:          'عرض × ارتفاع',
  }
};

/* ============================================================
   اللغة الحالية والوضع
   ============================================================ */
let currentLang = localStorage.getItem('drone_lang') || 'en';

function t(key) { return (LANG[currentLang] || LANG.en)[key] || key; }

/* ============================================================
   تطبيق اللغة على الصفحة
   ============================================================ */
function applyLang(lang) {
  currentLang = lang;
  localStorage.setItem('drone_lang', lang);
  const L = LANG[lang] || LANG.en;
  document.documentElement.setAttribute('lang', lang);
  document.documentElement.setAttribute('dir', L.dir);

  // تحديث النصوص بالمعرّف data-i18n
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (key && L[key] !== undefined) el.textContent = L[key];
  });

  // تحديث placeholder بالمعرّف data-i18n-ph
  document.querySelectorAll('[data-i18n-ph]').forEach(el => {
    const key = el.getAttribute('data-i18n-ph');
    if (key && L[key] !== undefined) el.placeholder = L[key];
  });

  // تحديث تلميح البروتوكول
  onProtoChange();

  // تحديث حالة الهيدر
  const hTxt = document.getElementById('hStatus');
  if (hTxt) {
    const dot = document.getElementById('hDot');
    if (dot.classList.contains('live'))            hTxt.textContent = L.live_txt;
    else if (dot.classList.contains('connecting')) hTxt.textContent = L.connecting_txt;
    else                                           hTxt.textContent = L.offline;
  }

  // تحديث أزرار اللغة
  document.querySelectorAll('.lang-btn').forEach(b => {
    b.classList.toggle('active', b.dataset.lang === lang);
  });
}

/* ============================================================
   تبديل الوضع الفاتح/الداكن
   ============================================================ */
function toggleTheme() {
  const html   = document.documentElement;
  const isDark = html.getAttribute('data-theme') === 'dark';
  const next   = isDark ? 'light' : 'dark';
  html.setAttribute('data-theme', next);
  localStorage.setItem('drone_theme', next);
}

/* تطبيق الوضع المحفوظ فوراً لتجنب الوميض */
(function applyStoredTheme() {
  const saved = localStorage.getItem('drone_theme');
  if (saved) document.documentElement.setAttribute('data-theme', saved);
})();

/* ============================================================
   المتغيرات العامة
   ============================================================ */
let currentRole = null, hlsObj = null, streamStart = null;
let uptimeTick  = null, statsTick = null;
let recons = 0, currentUrl = '', isMuted = true, totalFrags = 0;

const vid = document.getElementById('drone');

/* ============================================================
   كلمات المرور — محفوظة في localStorage
   ============================================================ */
function loadPasscodes() {
  return {
    admin:  localStorage.getItem('pc_admin')  || 'Admin@2025!',
    viewer: localStorage.getItem('pc_viewer') || 'View@2025'
  };
}

/* ============================================================
   تسجيل الدخول
   ============================================================ */
function doLogin() {
  const entered = document.getElementById('passInput').value;
  const pcs     = loadPasscodes();
  let role = null;

  if      (entered === pcs.admin)  role = 'admin';
  else if (entered === pcs.viewer) role = 'viewer';

  if (!role) {
    document.getElementById('loginErr').classList.add('show');
    document.getElementById('passInput').value = '';
    document.getElementById('passInput').focus();
    logEvent('❌ ' + (currentLang === 'ar' ? 'محاولة دخول فاشلة' : 'Failed login attempt'));
    return;
  }

  currentRole = role;
  sessionStorage.setItem('drone_role', role);
  applyRole(role);
  showApp();
  logEvent('✅ ' + (currentLang === 'ar' ? 'تم الدخول كـ ' : 'Logged in as ') + role.toUpperCase());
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

function showApp() {
  const ls  = document.getElementById('loginScreen');
  const app = document.getElementById('appShell');
  ls.classList.add('fade-out');
  setTimeout(() => { ls.style.display = 'none'; }, 450);
  app.classList.add('visible');
  const saved = localStorage.getItem('saved_hls_url');
  if (saved) {
    const su = document.getElementById('streamUrl');
    const sv = document.getElementById('savedUrl');
    if (su) su.value = saved;
    if (sv) sv.value = saved;
  }
}

function doLogout() {
  sessionStorage.removeItem('drone_role');
  stopStream(false);
  location.reload();
}

/* ============================================================
   تطبيق صلاحيات الدور
   ============================================================ */
function applyRole(role) {
  const badge   = document.getElementById('roleBadge');
  const adminEls = document.querySelectorAll('.admin-only');

  badge.textContent = role === 'admin' ? t('badge_admin') : t('badge_viewer');
  badge.className   = `rbadge ${role}`;

  if (role === 'admin') {
    adminEls.forEach(el => el.style.display = 'flex');
    switchTab('setup');
  } else {
    adminEls.forEach(el => el.style.display = 'none');
    const pill = document.getElementById('urlPill');
    if (pill) pill.style.display = 'none';
    const sub = document.getElementById('noFeedSub');
    if (sub) sub.textContent = t('no_feed_viewer');
    switchTab('stats');
  }
}

function switchTab(name) {
  document.querySelectorAll('.stab').forEach(b   => b.classList.remove('on'));
  document.querySelectorAll('.spanel').forEach(p => p.classList.remove('on'));
  const btn = document.getElementById('tab-' + name);
  const pnl = document.getElementById('panel-' + name);
  if (btn) btn.classList.add('on');
  if (pnl) pnl.classList.add('on');
}

function toggleSidebar() {
  document.getElementById('sidebar').classList.toggle('open');
  document.getElementById('sidebarBackdrop').classList.toggle('show');
}

/* ============================================================
   منطق البث
   ============================================================ */
function onProtoChange() {
  const p = document.getElementById('protocol');
  if (!p) return;
  const hints = {
    hls:       t('hls_hint'),
    rtmp_note: t('rtmp_hint'),
    webrtc:    t('webrtc_hint')
  };
  const ph = document.getElementById('protoHint');
  if (ph) ph.textContent = hints[p.value] || '';
}

function startStream() {
  const url   = document.getElementById('streamUrl').value.trim();
  const proto = document.getElementById('protocol').value;
  if (!url) { showSetupAlert('warn', t('enter_url')); return; }
  currentUrl = url;
  stopStream(false);
  const pill = document.getElementById('urlPill');
  if (pill) { pill.textContent = url; pill.classList.add('has-url'); }
  setCState(t('connecting_txt'), 'warn'); setHeaderStatus('connecting');
  clearSetupAlert();
  updateEl('nd-url',   url);
  updateEl('nd-proto', proto.toUpperCase());
  if (proto === 'hls') {
    connectHLS(url);
  } else {
    showSetupAlert('warn', proto === 'rtmp_note' ? t('rtmp_warn') : t('webrtc_warn'));
    setCState(t('idle'), '');
  }
}

function connectHLS(url) {
  if (Hls.isSupported()) {
    hlsObj = new Hls({
      liveSyncDuration: 3, liveMaxLatencyDuration: 7,
      lowLatencyMode: true, fragLoadingMaxRetry: 12, manifestLoadingMaxRetry: 12,
    });
    hlsObj.loadSource(url);
    hlsObj.attachMedia(vid);
    hlsObj.on(Hls.Events.MANIFEST_PARSED, () => {
      setCState(currentLang === 'ar' ? 'متصل' : 'Connected', 'ok');
      setHeaderStatus('live'); onStreamReady();
      logEvent('✅ HLS: ' + url);
    });
    hlsObj.on(Hls.Events.ERROR, (_, d) => {
      if (d.fatal) {
        setCState(currentLang === 'ar' ? 'خطأ — إعادة المحاولة…' : 'Error — retrying…', 'err');
        recons++; updateEl('st-recon', recons); updateEl('cRecon', recons);
        logEvent('⚠️ ' + (currentLang === 'ar' ? 'خطأ HLS، إعادة الاتصال…' : 'HLS error, reconnecting…') + ' (' + recons + ')');
        setTimeout(() => connectHLS(url), 3000);
      }
    });
    hlsObj.on(Hls.Events.FRAG_LOADED,   () => { totalFrags++; updateEl('st-frags', totalFrags); });
    hlsObj.on(Hls.Events.FRAG_BUFFERED, () => {
      const bw = Math.round((hlsObj.bandwidthEstimate || 0) / 1000);
      updateEl('st-bw', bw > 0 ? bw + ' kbps' : '— kbps');
      document.getElementById('bwBar').style.width = Math.min(100, (bw / 10000) * 100) + '%';
    });
    hlsObj.on(Hls.Events.LEVEL_SWITCHED, (_, d) => updateEl('st-lvl', 'L' + d.level));
  } else if (vid.canPlayType('application/vnd.apple.mpegurl')) {
    vid.src = url;
    vid.addEventListener('loadedmetadata', () => {
      setCState(currentLang === 'ar' ? 'متصل (أصلي)' : 'Connected (native)', 'ok');
      setHeaderStatus('live'); onStreamReady();
    });
    vid.addEventListener('error', () => setCState(currentLang === 'ar' ? 'خطأ' : 'Error', 'err'));
  } else {
    showSetupAlert('err', t('no_hls'));
    setCState(currentLang === 'ar' ? 'غير مدعوم' : 'Unsupported', 'err');
  }
}

function onStreamReady() {
  vid.play().catch(() => {});
  document.getElementById('noFeed').classList.add('gone');
  document.getElementById('liveTag').classList.add('show');
  document.getElementById('streamTimer').style.display = 'block';
  streamStart = Date.now();
  updateEl('st-started', new Date().toLocaleString());
  startUptime(); startStatsPoll();
}

function stopStream(notify = true) {
  if (hlsObj) { hlsObj.destroy(); hlsObj = null; }
  vid.src = '';
  document.getElementById('noFeed').classList.remove('gone');
  document.getElementById('liveTag').classList.remove('show');
  document.getElementById('streamTimer').style.display = 'none';
  setCState(t('idle'), ''); setHeaderStatus('idle');
  clearInterval(uptimeTick); clearInterval(statsTick);
  streamStart = null;
  if (notify) toast(t('disconnected'), '');
  logEvent('⏹ ' + (currentLang === 'ar' ? 'تم إيقاف البث' : 'Stream stopped'));
}

/* ============================================================
   المؤقتات والإحصاء
   ============================================================ */
function startUptime() {
  clearInterval(uptimeTick);
  uptimeTick = setInterval(() => {
    const secs = Math.floor((Date.now() - streamStart) / 1000);
    const fmt  = `${pad(Math.floor(secs/3600))}:${pad(Math.floor((secs%3600)/60))}:${pad(secs%60)}`;
    updateEl('st-uptime', fmt);
    const vt = document.getElementById('vcTime');
    const st = document.getElementById('streamTimer');
    if (vt) vt.textContent = fmt;
    if (st) st.textContent = fmt;
  }, 1000);
}

function startStatsPoll() {
  clearInterval(statsTick);
  statsTick = setInterval(() => {
    if (vid.videoWidth) {
      const res = `${vid.videoWidth}×${vid.videoHeight}`;
      updateEl('st-res', res); updateEl('cRes', res);
    }
    if (vid.buffered && vid.buffered.length) {
      const ahead = (vid.buffered.end(vid.buffered.length-1) - vid.currentTime).toFixed(2);
      updateEl('st-buf', ahead + 's'); updateEl('cBuf', ahead + 's');
    }
    if (vid.getVideoPlaybackQuality) {
      const q = vid.getVideoPlaybackQuality();
      const dropped = q.droppedVideoFrames, total = q.totalVideoFrames;
      updateEl('st-drop', dropped); updateEl('st-totalF', total);
      const fps = (Date.now() - streamStart) > 0
        ? Math.round(total / ((Date.now() - streamStart) / 1000)) : 0;
      updateEl('st-fps', fps > 0 ? fps : '—');
      if (total > 0) updateEl('st-qual', (((total-dropped)/total)*100).toFixed(1) + '%');
    }
  }, 2000);
}

function resetStats() {
  ['st-fps','st-res','st-buf','st-lvl','st-bw'].forEach(id => updateEl(id, '—'));
  ['st-drop','st-recon','st-totalF','st-frags'].forEach(id => updateEl(id, '0'));
  document.getElementById('bwBar').style.width = '0%';
  recons = 0; totalFrags = 0;
  if (streamStart) streamStart = Date.now();
  toast(t('stats_reset'), 'ok');
}

/* ============================================================
   أدوات التحكم بالفيديو
   ============================================================ */
function toggleMute() {
  isMuted = !isMuted; vid.muted = isMuted;
  document.getElementById('muteIcon').innerHTML = isMuted
    ? `<path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3A4.5 4.5 0 0014 7.97v8.05c1.48-.73 2.5-2.25 2.5-4.02zM14 3.23v2.06c2.89.86 5 3.54 5 6.71s-2.11 5.85-5 6.71v2.06c4.01-.91 7-4.49 7-8.77s-2.99-7.86-7-8.77z"/>`
    : `<path d="M16.5 12A4.5 4.5 0 0014 7.97v2.21l2.45 2.45c.03-.2.05-.41.05-.63zm2.5 0c0 .94-.2 1.82-.54 2.64l1.51 1.51A8.796 8.796 0 0021 12c0-4.28-2.99-7.86-7-8.77v2.06c2.89.86 5 3.54 5 6.71zM4.27 3L3 4.27 7.73 9H3v6h4l5 5v-6.73l4.25 4.25c-.67.52-1.42.93-2.25 1.18v2.06A8.99 8.99 0 0017.73 18l2 2L21 18.73l-18-18L4.27 3zM12 4L9.91 6.09 12 8.18V4z"/>`;
}

function toggleFS() {
  if (!document.fullscreenElement) document.getElementById('vw').requestFullscreen?.();
  else document.exitFullscreen?.();
}

function takeSnap() {
  if (!vid.videoWidth) { toast(t('no_video'), 'bad'); return; }
  const c = document.createElement('canvas');
  c.width = vid.videoWidth; c.height = vid.videoHeight;
  c.getContext('2d').drawImage(vid, 0, 0);
  window.open(c.toDataURL('image/png'), '_blank');
  toast(t('snapshot_tab'), 'ok');
  logEvent('📸 ' + (currentLang === 'ar' ? 'تم التقاط لقطة' : 'Snapshot taken'));
}

/* ============================================================
   إدارة المستخدمين
   ============================================================ */
function changePass(role) {
  const fields = { admin: 'newAdminPass', viewer: 'newViewerPass' };
  const inp    = document.getElementById(fields[role]);
  if (!inp) return;
  const val = inp.value.trim();
  if (val.length < 6) { toast(t('min_6'), 'bad'); return; }
  localStorage.setItem('pc_' + role, val);
  inp.value = '';
  toast(role.toUpperCase() + ' ' + (currentLang === 'ar' ? 'تم تغيير كلمة المرور' : 'passcode updated'), 'ok');
  logEvent('🔑 ' + role + ' passcode changed');
}

function saveStreamUrl() {
  const val = document.getElementById('savedUrl').value.trim();
  if (!val) { toast(t('url_first'), 'bad'); return; }
  localStorage.setItem('saved_hls_url', val);
  const su = document.getElementById('streamUrl');
  if (su) su.value = val;
  toast(t('url_saved'), 'ok');
  logEvent('💾 URL: ' + val);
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
  log.textContent += '\n[' + new Date().toLocaleTimeString() + '] ' + msg;
  log.scrollTop = log.scrollHeight;
}

function clearLog() {
  document.getElementById('eventLog').textContent = t('log_cleared');
}

/* ============================================================
   دوال مساعدة
   ============================================================ */
function updateEl(id, val) { const el = document.getElementById(id); if (el) el.textContent = val; }
function pad(n) { return String(n).padStart(2, '0'); }

function setCState(text, cls) {
  const el = document.getElementById('cState');
  if (el) { el.textContent = text; el.className = `info-val ${cls}`; }
  const cp = document.getElementById('cProto');
  if (cp) { const p = document.getElementById('protocol'); cp.textContent = p ? p.value.toUpperCase() : '—'; }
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
  document.getElementById('setupAlert').innerHTML = `<div class="alert ${type}">${msg}</div>`;
}

function clearSetupAlert() { document.getElementById('setupAlert').innerHTML = ''; }

let toastTimer;
function toast(msg, cls) {
  const el = document.getElementById('toast');
  el.className = 'toast ' + cls; el.textContent = msg;
  el.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove('show'), 3000);
}

/* ============================================================
   التهيئة عند تحميل الصفحة
   ============================================================ */
(function init() {
  // تطبيق اللغة المحفوظة
  applyLang(currentLang);

  // استعادة الجلسة
  const savedRole = sessionStorage.getItem('drone_role');
  if (savedRole) {
    currentRole = savedRole;
    applyRole(savedRole);
    showApp();
    logEvent('🔄 ' + (currentLang === 'ar' ? 'استُعيدت الجلسة كـ ' : 'Session restored as ') + savedRole);
  }
})();
