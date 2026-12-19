/*
 * ============================================================
 * DroneDJIJJ — snapshots, AI reports, shared library, feedback,
 * and admin video recording.
 * Everything here talks to the API (see app.js: api(), mediaUrl()).
 * ============================================================
 */

const TYPES = ['no_incident', 'traffic_scene', 'vehicle_collision', 'pedestrian_incident',
               'single_vehicle', 'fire_smoke', 'crowd'];
const SEVERITIES = ['none', 'low', 'medium', 'high', 'critical'];

let libItems = [], libTotal = 0, libFilter = 'all', libTimer = null, libLoading = false;
let repItem = null;            // report currently open in the modal
let snapBusy = false;

/* ============================================================
   Small helpers
   ============================================================ */
const sevPill = s => `<span class="sev sev-${esc(s)}">${esc(t('sev_' + s))}</span>`;
const typeName = k => t('ty_' + k);
const pct = v => Math.round((v || 0) * 100);

function fmtTime(iso) {
  const d = new Date(iso);
  return isNaN(d) ? '' : d.toLocaleString(currentLang === 'ar' ? 'ar' : undefined,
    { year: 'numeric', month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' });
}

function getGPS(timeout = 4000) {
  return new Promise(resolve => {
    if (!navigator.geolocation) { resolve(null); return; }
    navigator.geolocation.getCurrentPosition(
      p => resolve({
        lat: +p.coords.latitude.toFixed(6), lon: +p.coords.longitude.toFixed(6),
        accuracy: p.coords.accuracy ? Math.round(p.coords.accuracy) + ' m' : '',
        altitude: p.coords.altitude ? Math.round(p.coords.altitude) + ' m' : '',
      }),
      () => resolve(null),
      { timeout, enableHighAccuracy: true, maximumAge: 15000 }
    );
  });
}

function networkType() {
  const c = navigator.connection || navigator.mozConnection || navigator.webkitConnection;
  return c ? [c.effectiveType, c.type].filter(Boolean).join(' / ') : '';
}

function captureMeta(gps) {
  return {
    gps, stream_url: currentUrl,
    resolution: vid.videoWidth ? `${vid.videoWidth}×${vid.videoHeight}` : '',
    platform: navigator.platform || '', browser: navigator.userAgent, network: networkType(),
    captured_at: new Date().toISOString(),
  };
}

/* ============================================================
   Snapshot -> AI analysis -> report
   Available to admin and viewers.
   ============================================================ */
function grabFrame(maxSide = 1600, quality = 0.9) {
  const w = vid.videoWidth, h = vid.videoHeight;
  const s = Math.min(1, maxSide / Math.max(w, h));
  const c = document.createElement('canvas');
  c.width = Math.round(w * s); c.height = Math.round(h * s);
  c.getContext('2d').drawImage(vid, 0, 0, c.width, c.height);
  try { return c.toDataURL('image/jpeg', quality); }
  catch (e) { toast(t('snap_tainted'), 'bad'); return null; }   // video served without CORS headers
}

function setSnapButtons(busy) {
  document.querySelectorAll('.snap-trigger').forEach(b => {
    b.disabled = busy;
    if (b.classList.contains('snap-btn')) b.textContent = busy ? t('snap_busy') : t('btn_snap');
  });
}

async function takeSnapshot() {
  if (snapBusy) return;
  if (!vid.videoWidth) { toast(t('no_video'), 'bad'); return; }
  const frame = grabFrame();                // grab first: the report must show this exact moment
  if (!frame) return;
  snapBusy = true; setSnapButtons(true);
  openReportShell();
  try {
    const gps = await getGPS();
    const item = await api('/snapshots', { method: 'POST', json: { image: frame, meta: captureMeta(gps) } });
    renderReport(item);
    toast(t('snap_saved'), 'ok');
    logEvent('📸 ' + item.id + ' — ' + typeName(item.incident.type));
    loadLibrary(true, { silent: true });
  } catch (e) {
    closeReport();
    toast(t('an_failed') + (e.network ? ': ' + t('err_server') : ''), 'bad');
  } finally {
    snapBusy = false; setSnapButtons(false);
  }
}

/* ============================================================
   Library
   ============================================================ */
function startLibrarySync() {
  loadLibrary(true);
  loadModelInfo();
  clearInterval(libTimer);
  libTimer = setInterval(() => {
    const panel = document.getElementById('panel-library');
    if (!document.hidden && panel && panel.classList.contains('on')) { loadLibrary(true, { silent: true }); loadModelInfo(); }
  }, 20000);
}

function setLibFilter(f) {
  libFilter = f;
  document.querySelectorAll('.lib-filter-btn').forEach(b => b.classList.toggle('active', b.dataset.filter === f));
  loadLibrary(true);
}

async function loadLibrary(reset = true, opts = {}) {
  if (libLoading) return;
  libLoading = true;
  const grid = document.getElementById('libraryGrid');
  try {
    const offset = reset ? 0 : libItems.length;
    const kind = libFilter === 'all' ? '' : `&kind=${libFilter}`;
    const r = await api(`/library?limit=40&offset=${offset}${kind}`);
    libItems = reset ? r.items : libItems.concat(r.items);
    libTotal = r.total;
    renderLibrary();
  } catch (e) {
    if (!opts.silent && grid) grid.innerHTML = `<div class="lib-empty">${esc(t('lib_load_err'))}</div>`;
  } finally {
    libLoading = false;
  }
}

function renderLibrary() {
  const grid = document.getElementById('libraryGrid');
  if (!grid) return;
  if (!libItems.length) { grid.innerHTML = `<div class="lib-empty">${esc(t('lib_empty'))}</div>`; return; }
  const cards = libItems.map(it => {
    const isImg = it.kind === 'image';
    const inc = it.incident;
    const head = isImg && inc
      ? `${sevPill(inc.severity)}<span class="lib-type">${esc(typeName(inc.type))}</span>`
      : `<span class="lib-type">${esc(t('lib_video'))}</span>`;
    const counts = isImg && it.counts
      ? `<span>👤 ${it.counts.people}</span><span>🚗 ${it.counts.vehicles}</span>` : '';
    const review = isImg
      ? `<span class="lib-badge ${it.has_feedback ? 'done' : ''}">${esc(t(it.has_feedback ? 'lib_reviewed' : 'lib_unreviewed'))}</span>` : '';
    return `
      <div class="lib-card" role="button" tabindex="0" data-id="${esc(it.id)}"
           onclick="openReport('${esc(it.id)}')" onkeydown="if(event.key==='Enter')openReport('${esc(it.id)}')">
        <div class="lib-thumb">
          <img src="${mediaUrl(it.id, 'thumb')}" alt="" loading="lazy" onerror="this.style.visibility='hidden'">
          <span class="lib-kind">${isImg ? '📸' : '🎬'}</span>
        </div>
        <div class="lib-info">
          <div class="lib-top">${head}</div>
          <div class="lib-counts">${counts}${review}</div>
          <div class="lib-meta">${esc(fmtTime(it.created_at))}</div>
        </div>
      </div>`;
  }).join('');
  const more = libItems.length < libTotal
    ? `<button class="btn btn-ghost btn-sm" onclick="loadLibrary(false)">${esc(t('lib_more'))} (${libTotal - libItems.length})</button>` : '';
  grid.innerHTML = cards + more;
}

async function loadModelInfo() {
  const box = document.getElementById('modelCard');
  if (!box) return;
  try {
    const m = await api('/model');
    window._model = m;
    renderModelCard();
  } catch (e) { /* the card just keeps its last content */ }
}

function renderModelCard() {
  const box = document.getElementById('modelCard');
  const m = window._model;
  if (!box || !m) return;
  const cal = m.count_calibration || {};
  const lines = [];
  lines.push(`<div class="model-top"><strong>🧠 ${esc(t('model_title'))}</strong>
    <span class="model-num">${m.samples} ${esc(t('model_examples'))}</span></div>`);
  lines.push(`<div class="model-line">${esc(m.active ? t('model_active') : t('model_inactive', { n: m.min_samples }))}</div>`);
  if (m.recent_agreement !== null && m.recent_agreement !== undefined) {
    lines.push(`<div class="model-line">${esc(t('model_agree'))}: <strong>${pct(m.recent_agreement)}%</strong> (${m.recent_n})</div>`);
  }
  if (cal.active) {
    lines.push(`<div class="model-line">${esc(t('model_counts', { p: (cal.people || 1).toFixed(2), v: (cal.vehicles || 1).toFixed(2) }))}</div>`);
  }
  box.innerHTML = lines.join('');
}

function onLangChanged() {
  renderLibrary();
  renderModelCard();
  if (repItem) renderReport(repItem);
  setSnapButtons(snapBusy);
}

/* ============================================================
   Report modal
   ============================================================ */
function closeReport() {
  const m = document.getElementById('repModal');
  if (m) m.remove();
  document.body.classList.remove('modal-open');
  repItem = null;
}

function openReportShell() {
  closeReport();
  const m = document.createElement('div');
  m.id = 'repModal';
  m.className = 'rm-overlay';
  m.innerHTML = `
    <div class="rm" role="dialog" aria-modal="true" aria-labelledby="rmTitle">
      <div class="rm-head sev-none">
        <div class="rm-icon">🚨</div>
        <div class="rm-heads"><div class="rm-title" id="rmTitle">${esc(t('r_title'))}</div><div class="rm-sub">${esc(t('r_unit'))}</div></div>
        <button class="rm-x" onclick="closeReport()" aria-label="${esc(t('r_close'))}">✕</button>
      </div>
      <div class="rm-body" id="rmBody">
        <div class="rm-loading"><div class="spinner"></div><div>${esc(t('r_loading'))}</div></div>
      </div>
    </div>`;
  m.addEventListener('click', e => { if (e.target === m) closeReport(); });
  document.body.appendChild(m);
  document.body.classList.add('modal-open');
  m.querySelector('.rm-x').focus();
  return m;
}

async function openReport(id) {
  openReportShell();
  try { renderReport(await api('/library/' + encodeURIComponent(id))); }
  catch (e) { closeReport(); toast(t('lib_load_err'), 'bad'); }
}

function findingText(f) {
  const key = 'f_' + f.code;
  const s = t(key, f);
  return s === key ? '' : s;
}

function narrative(it) {
  const a = it.analysis, inc = a.incident;
  let s = t('r_narr', {
    p: it.counts.people, v: it.counts.vehicles, type: typeName(inc.type), sev: t('sev_' + inc.severity),
    conf: pct(inc.confidence), src: t(inc.source === 'learned' ? 'src_learned' : 'src_rules'),
  });
  if (it.counts.calibrated && (it.counts.people !== it.counts.detected_people || it.counts.vehicles !== it.counts.detected_vehicles)) {
    s += ' ' + t('r_calibrated', { dp: it.counts.detected_people, dv: it.counts.detected_vehicles });
  }
  return s;
}

function row(label, value, cls = '') {
  return `<div class="rm-row"><span>${esc(label)}</span><span class="${cls}">${value}</span></div>`;
}

function detailRows(it) {
  const m = it.meta || {}, g = m.gps;
  const gps = g
    ? `${esc(g.lat)}, ${esc(g.lon)}${g.accuracy ? ` (${esc(t('r_accuracy'))} ${esc(g.accuracy)})` : ''}
       <a class="rm-link" target="_blank" rel="noopener" href="https://maps.google.com/?q=${encodeURIComponent(g.lat + ',' + g.lon)}">${esc(t('r_map'))}</a>`
    : esc(t('r_gps_na'));
  const out = [
    row(t('r_time'), esc(fmtTime(it.created_at))),
    row(t('r_gps'), gps, g ? 'rm-ok' : ''),
    m.resolution ? row(t('r_res'), esc(m.resolution), 'rm-mono') : '',
    it.kind === 'video' && m.duration ? row(t('r_duration'), esc(m.duration), 'rm-mono') : '',
    row(t('r_size'), esc(formatSize(it.size_bytes || 0))),
    row(t('r_by'), esc(t(it.role === 'admin' ? 'badge_admin' : 'badge_viewer'))),
    m.stream_url ? row(t('r_stream'), esc(m.stream_url), 'rm-mono rm-wrap') : '',
    m.platform || m.browser ? row(t('r_device'), esc([m.platform, m.network].filter(Boolean).join(' · ')) +
      (m.browser ? `<div class="rm-ua">${esc(m.browser)}</div>` : '')) : '',
  ];
  if (it.analysis) {
    out.push(row(t('r_engine'), esc(it.analysis.engine), 'rm-mono'));
    out.push(row(t('r_elapsed'), esc(it.analysis.elapsed_s + ' s'), 'rm-mono'));
  }
  return out.join('');
}

function feedbackBlock(it) {
  const fb = it.feedback, a = it.analysis;
  const opt = (list, key, sel) => list.map(v =>
    `<option value="${v}" ${v === sel ? 'selected' : ''}>${esc(t(key + v))}</option>`).join('');
  const done = fb
    ? `<div class="rm-fb-done">${esc(fb.verdict === 'correct' ? t('fb_done_yes')
        : t('fb_done_no', { type: typeName(fb.type), sev: t('sev_' + fb.severity), p: fb.people, v: fb.vehicles }))}
        <button class="rm-linkbtn" onclick="document.getElementById('rmFbActions').hidden=false;this.parentNode.hidden=true">${esc(t('fb_change'))}</button></div>`
    : '';
  return `
    <div class="rm-sec" id="rmFb">
      <div class="rm-sec-title">${esc(t('fb_title'))}</div>
      <p class="rm-help">${esc(t('fb_help'))}</p>
      ${done}
      <div id="rmFbActions" ${fb ? 'hidden' : ''}>
        <div class="rm-fb-actions">
          <button class="btn btn-ok" onclick="sendFeedback('correct')">${esc(t('fb_yes'))}</button>
          <button class="btn btn-warn" onclick="document.getElementById('rmFbForm').hidden=false">${esc(t('fb_no'))}</button>
        </div>
        <div id="rmFbForm" class="rm-fb-form" hidden>
          <label>${esc(t('fb_true_type'))}<select id="fbType">${opt(TYPES, 'ty_', fb ? fb.type : a.incident.type)}</select></label>
          <label>${esc(t('fb_true_sev'))}<select id="fbSev">${opt(SEVERITIES, 'sev_', fb ? fb.severity : a.incident.severity)}</select></label>
          <label>${esc(t('fb_true_people'))}<input id="fbPeople" type="number" min="0" max="9999" inputmode="numeric" value="${fb ? fb.people : it.counts.people}"></label>
          <label>${esc(t('fb_true_veh'))}<input id="fbVeh" type="number" min="0" max="9999" inputmode="numeric" value="${fb ? fb.vehicles : it.counts.vehicles}"></label>
          <label class="wide">${esc(t('fb_note'))}<input id="fbNote" type="text" maxlength="300"></label>
          <button class="btn btn-primary wide" onclick="sendFeedback('wrong')">${esc(t('fb_send'))}</button>
        </div>
      </div>
    </div>`;
}

function renderReport(it) {
  repItem = it;
  const modal = document.getElementById('repModal') || openReportShell();
  const isImg = it.kind === 'image' && it.analysis;
  const a = it.analysis;
  const sev = isImg ? a.incident.severity : 'none';
  const admin = session.role === 'admin';

  let body = '';
  if (isImg) {
    const inc = a.incident;
    const findings = (a.findings || []).map(findingText).filter(Boolean);
    const actions = (a.recommendations || []).map(r => t('rec_' + r));
    body += `
      <div class="rm-media">
        <div class="rm-tabs">
          <button class="on" onclick="setRmImage('annotated',this)">${esc(t('r_annotated'))}</button>
          <button onclick="setRmImage('image',this)">${esc(t('r_original'))}</button>
        </div>
        <img id="rmImg" src="${mediaUrl(it.id, 'annotated')}" alt="" onclick="window.open(this.src,'_blank')">
      </div>
      <div class="rm-tiles">
        <div class="rm-tile"><b>${it.counts.people}</b><span>👤 ${esc(t('people_lbl'))}</span></div>
        <div class="rm-tile"><b>${it.counts.vehicles}</b><span>🚗 ${esc(t('veh_lbl'))}</span></div>
        <div class="rm-tile sev-tile sev-${esc(sev)}"><b>${esc(t('sev_' + sev))}</b><span>${esc(t('r_severity'))}</span></div>
        <div class="rm-tile"><b>${pct(inc.confidence)}%</b><span>${esc(t('r_confidence'))}</span></div>
      </div>
      <div class="rm-sec">
        <div class="rm-sec-title">${esc(t('r_summary'))}</div>
        <div class="rm-incident">${esc(typeName(inc.type))}</div>
        <p class="rm-narr">${esc(narrative(it))}</p>
        ${findings.length ? `<ul class="rm-list">${findings.map(f => `<li>${esc(f)}</li>`).join('')}</ul>` : ''}
      </div>
      ${actions.length ? `<div class="rm-sec"><div class="rm-sec-title">${esc(t('r_actions'))}</div>
        <ul class="rm-list">${actions.map(f => `<li>${esc(f)}</li>`).join('')}</ul></div>` : ''}
      ${feedbackBlock(it)}`;
  } else {
    body += `<div class="rm-media"><video controls playsinline preload="metadata" src="${mediaUrl(it.id, 'video')}"></video></div>`;
  }
  body += `
    <div class="rm-sec"><div class="rm-sec-title">${esc(t('r_details'))}</div>${detailRows(it)}</div>
    <div class="rm-sec">
      <div class="rm-sec-title">${esc(t('r_notes'))}</div>
      <textarea id="rmNotes" class="rm-notes" maxlength="2000" placeholder="${esc(t('r_notes_ph'))}">${esc(it.notes || '')}</textarea>
      <button class="rm-save" onclick="saveNotes()">${esc(t('r_notes_save'))}</button>
    </div>`;

  modal.querySelector('.rm').innerHTML = `
    <div class="rm-head sev-${esc(sev)}">
      <div class="rm-icon">${it.kind === 'video' ? '🎬' : '🚨'}</div>
      <div class="rm-heads">
        <div class="rm-title" id="rmTitle">${esc(t(it.kind === 'video' ? 'r_video' : 'r_title'))}</div>
        <div class="rm-sub"><bdi dir="ltr">${esc(it.id)}</bdi> · ${esc(fmtTime(it.created_at))}</div>
      </div>
      <button class="rm-x" onclick="closeReport()" aria-label="${esc(t('r_close'))}">✕</button>
    </div>
    <div class="rm-body" id="rmBody">${body}</div>
    <div class="rm-foot">
      ${it.kind === 'video'
        ? `<a class="btn btn-primary" href="${mediaUrl(it.id, 'video')}" download>${esc(t('r_download_video'))}</a>`
        : `<button class="btn btn-primary" onclick="downloadReportTxt()">${esc(t('r_download'))}</button>`}
      ${admin && isImg ? `<button class="btn btn-ghost" onclick="reanalyze()">${esc(t('r_reanalyze'))}</button>` : ''}
      ${admin ? `<button class="btn btn-danger" onclick="deleteItem()">${esc(t('r_delete'))}</button>` : ''}
      <button class="btn btn-ghost foot-close" onclick="closeReport()">${esc(t('r_close'))}</button>
    </div>`;
  if (!modal.contains(document.activeElement)) modal.querySelector('.rm-x').focus({ preventScroll: true });
}

function setRmImage(variant, btn) {
  document.getElementById('rmImg').src = mediaUrl(repItem.id, variant);
  btn.parentNode.querySelectorAll('button').forEach(b => b.classList.toggle('on', b === btn));
}

async function refreshOpenReport() {
  if (!repItem) return;
  const id = repItem.id;
  const scroll = document.getElementById('rmBody') ? document.getElementById('rmBody').scrollTop : 0;
  const it = await api('/library/' + encodeURIComponent(id));
  renderReport(it);
  const b = document.getElementById('rmBody'); if (b) b.scrollTop = scroll;
}

async function sendFeedback(verdict) {
  if (!repItem) return;
  const payload = { verdict };
  if (verdict === 'wrong') {
    Object.assign(payload, {
      type: document.getElementById('fbType').value, severity: document.getElementById('fbSev').value,
      people: document.getElementById('fbPeople').value, vehicles: document.getElementById('fbVeh').value,
      note: document.getElementById('fbNote').value,
    });
  }
  try {
    await api(`/library/${encodeURIComponent(repItem.id)}/feedback`, { method: 'POST', json: payload });
    toast(t('fb_thanks'), 'ok');
    await refreshOpenReport();
    loadLibrary(true, { silent: true });
    loadModelInfo();
  } catch (e) { toast(e.network ? t('err_server') : t('cfg_save_failed'), 'bad'); }
}

async function saveNotes() {
  if (!repItem) return;
  try {
    await api('/library/' + encodeURIComponent(repItem.id), { method: 'PATCH', json: { notes: document.getElementById('rmNotes').value } });
    repItem.notes = document.getElementById('rmNotes').value;
    toast(t('r_notes_saved'), 'ok');
  } catch (e) { toast(t('cfg_save_failed'), 'bad'); }
}

async function reanalyze() {
  if (!repItem) return;
  const body = document.getElementById('rmBody');
  body.innerHTML = `<div class="rm-loading"><div class="spinner"></div><div>${esc(t('r_loading'))}</div></div>`;
  try {
    renderReport(await api(`/library/${encodeURIComponent(repItem.id)}/reanalyze`, { method: 'POST' }));
    toast(t('r_reanalyzed'), 'ok');
    loadLibrary(true, { silent: true });
  } catch (e) { toast(t('an_failed'), 'bad'); refreshOpenReport().catch(() => {}); }
}

async function deleteItem() {
  if (!repItem || !confirm(t('r_confirm_delete'))) return;
  try {
    await api('/library/' + encodeURIComponent(repItem.id), { method: 'DELETE' });
    closeReport();
    loadLibrary(true, { silent: true });
    loadModelInfo();
  } catch (e) { toast(t('cfg_save_failed'), 'bad'); }
}

function downloadReportTxt() {
  const it = repItem;
  if (!it || !it.analysis) return;
  const a = it.analysis, inc = a.incident, m = it.meta || {}, g = m.gps;
  const L = (k, v) => `  ${k.padEnd(18)}: ${v}`;
  const lines = [
    '================================================================',
    '  ' + t('r_title').toUpperCase() + ' — DroneDJIJJ',
    '================================================================',
    L('ID', it.id), L(t('r_time'), fmtTime(it.created_at)), L('ISO', it.created_at), '',
    '[ ' + t('r_summary') + ' ]',
    L(t('r_incident'), typeName(inc.type)), L(t('r_severity'), t('sev_' + inc.severity)),
    L(t('r_confidence'), pct(inc.confidence) + '%'),
    L(t('r_source'), t(inc.source === 'learned' ? 'src_learned' : 'src_rules')),
    L(t('people_lbl'), it.counts.people), L(t('veh_lbl'), it.counts.vehicles), '',
    narrative(it), '',
    '[ ' + t('r_findings') + ' ]',
    ...(a.findings || []).map(findingText).filter(Boolean).map(s => '  - ' + s),
    '', '[ ' + t('r_actions') + ' ]',
    ...(a.recommendations || []).map(r => '  - ' + t('rec_' + r)), '',
    '[ ' + t('r_details') + ' ]',
    L(t('r_gps'), g ? `${g.lat}, ${g.lon}` : t('r_gps_na')),
    g ? L('Google Maps', `https://maps.google.com/?q=${g.lat},${g.lon}`) : null,
    L(t('r_res'), m.resolution || '-'), L(t('r_stream'), m.stream_url || '-'),
    L(t('r_device'), [m.platform, m.network].filter(Boolean).join(' · ') || '-'),
    L(t('r_engine'), a.engine), '',
    '[ ' + t('r_notes') + ' ]', it.notes || '-', '',
    '================================================================',
    '  ' + new Date().toUTCString(),
    '================================================================',
  ].filter(l => l !== null).join('\n');
  const a2 = document.createElement('a');
  a2.href = URL.createObjectURL(new Blob(['﻿' + lines], { type: 'text/plain;charset=utf-8' }));
  a2.download = `report_${it.id}.txt`;
  a2.click();
  setTimeout(() => URL.revokeObjectURL(a2.href), 2000);
}

document.addEventListener('keydown', e => { if (e.key === 'Escape') closeReport(); });

/* ============================================================
   Admin: video recording (uploaded to the shared library)
   ============================================================ */
let mediaRecorder = null, recordedChunks = [], isRecording = false, recTimer = null, recSeconds = 0;
let recSnap = null;   // thumbnail + resolution taken the moment recording stops (the player may be gone by upload time)

function startRecording() {
  if (!vid.videoWidth) { toast(t('no_video_rec'), 'bad'); return; }
  if (isRecording) return;
  if (typeof MediaRecorder === 'undefined') { toast(t('no_video_rec'), 'bad'); return; }
  let stream;
  try { stream = vid.captureStream ? vid.captureStream() : vid.mozCaptureStream(); }
  catch (e) { toast(t('no_video_rec'), 'bad'); return; }

  const mimeType = ['video/webm;codecs=vp9', 'video/webm;codecs=vp8', 'video/webm', 'video/mp4']
    .find(m => MediaRecorder.isTypeSupported(m)) || '';
  recordedChunks = [];
  mediaRecorder = new MediaRecorder(stream, mimeType ? { mimeType } : {});
  mediaRecorder.ondataavailable = e => { if (e.data.size > 0) recordedChunks.push(e.data); };
  mediaRecorder.onstop = saveRecording;
  mediaRecorder.start(1000);
  isRecording = true; recSeconds = 0;

  document.getElementById('recBtn').textContent = t('btn_rec_stop');
  document.getElementById('recBtn').classList.add('recording');
  document.getElementById('recIndicator').classList.add('show');
  recTimer = setInterval(() => {
    recSeconds++;
    updateEl('recTime', `${pad(Math.floor(recSeconds / 60))}:${pad(recSeconds % 60)}`);
  }, 1000);
  logEvent('⏺ ' + t('log_rec_started'));
}

function stopRecording() {
  if (!isRecording || !mediaRecorder) return;
  isRecording = false;
  clearInterval(recTimer);
  recSnap = { canvas: null, resolution: vid.videoWidth ? `${vid.videoWidth}×${vid.videoHeight}` : '' };
  try {
    if (vid.videoWidth) {
      const c = document.createElement('canvas');
      c.width = 320; c.height = Math.round(320 * vid.videoHeight / vid.videoWidth) || 180;
      c.getContext('2d').drawImage(vid, 0, 0, c.width, c.height);
      recSnap.canvas = c;
    }
  } catch (e) { /* no thumbnail is fine */ }
  mediaRecorder.stop();
  document.getElementById('recBtn').textContent = t('btn_rec_start');
  document.getElementById('recBtn').classList.remove('recording');
  document.getElementById('recIndicator').classList.remove('show');
}

function toggleRecording() { if (isRecording) stopRecording(); else startRecording(); }

async function saveRecording() {
  if (!recordedChunks.length) return;
  const duration = `${pad(Math.floor(recSeconds / 60))}:${pad(recSeconds % 60)}`;
  const blob = new Blob(recordedChunks, { type: recordedChunks[0].type || 'video/webm' });
  updateEl('recTime', '00:00');
  toast(t('rec_uploading'), '');

  const snap = recSnap || {};
  recSnap = null;
  const fd = new FormData();
  fd.append('file', blob, 'rec.' + (blob.type.includes('mp4') ? 'mp4' : 'webm'));
  const meta = { ...captureMeta(await getGPS(2500)), duration };
  if (snap.resolution) meta.resolution = snap.resolution;
  fd.append('meta', JSON.stringify(meta));
  try {                                   // thumbnail of the last recorded frame
    const th = snap.canvas ? await new Promise(r => snap.canvas.toBlob(r, 'image/jpeg', 0.8)) : null;
    if (th) fd.append('thumb', th, 'th.jpg');
  } catch (e) { /* no thumbnail is fine */ }

  try {
    await api('/videos', { method: 'POST', body: fd });
    toast(t('rec_saved'), 'ok');
    logEvent('💾 ' + duration + ' · ' + formatSize(blob.size));
    loadLibrary(true, { silent: true });
  } catch (e) {
    toast(e.status === 413 ? t('rec_too_big') : t('rec_upload_failed'), 'bad');
  }
}
