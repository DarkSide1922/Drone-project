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
    brand:          'DroneDJIJJ',
    tagline:        'Live aerial feed — enter passcode to access',
    passcode_label: 'Access Passcode',
    passcode_ph:    '••••••••',
    sign_in:        'Sign In',
    footer_lock:    '🔐 DroneDJIJJ · Secured Access',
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
    tab_library:    'Library',
    btn_rec_start:  '⏺ Record',
    btn_rec_stop:   '⏹ Stop Rec',
    btn_snap:       '📸 Snapshot',
    rec_active:     'Recording…',
    rec_saved:      'Video saved to library',
    snap_saved:     'Image saved to library',
    lib_empty:      'No captures yet. Start recording or take a snapshot.',
    lib_images:     'Images',
    lib_videos:     'Videos',
    lib_all:        'All',
    lib_delete:     'Delete',
    lib_download:   'Download',
    lib_clear:      'Clear All',
    no_video_rec:   'No active stream to record',
    btn_report:     'Report',
    report_title:   'EMERGENCY INCIDENT REPORT',
    report_unit:    'DroneDJIJJ Aerial Unit',
    rep_file:       'File Name',
    rep_type:       'Capture Type',
    rep_date:       'Date',
    rep_time:       'Time (Local)',
    rep_utc:        'Time (UTC)',
    rep_duration:   'Duration',
    rep_size:       'File Size',
    rep_res:        'Resolution',
    rep_lat:        'Latitude',
    rep_lon:        'Longitude',
    rep_accuracy:   'GPS Accuracy',
    rep_alt:        'Altitude',
    rep_gps_wait:   'Acquiring…',
    rep_gps_deny:   'Permission denied',
    rep_gps_na:     'Not available',
    rep_stream:     'Stream URL',
    rep_operator:   'Operator Role',
    rep_browser:    'Device / Browser',
    rep_platform:   'Platform',
    rep_conn:       'Network Type',
    rep_notes:      'Incident Notes',
    rep_notes_ph:   'Add notes for emergency responders…',
    rep_save_notes: 'Save Notes',
    rep_download:   'Download Report (.txt)',
    rep_close:      'Close',
    rep_video:      'Video Recording',
    rep_image:      'Still Image (Snapshot)',
    rep_na:         'N/A',
    rep_saved:      'Notes saved',
  },
  ar: {
    dir: 'rtl',
    brand:          'DroneDJIJJ',
    tagline:        'بث هوائي مباشر — أدخل كلمة المرور للوصول',
    passcode_label: 'كلمة المرور',
    passcode_ph:    '••••••••',
    sign_in:        'تسجيل الدخول',
    footer_lock:    '🔐 DroneDJIJJ · وصول آمن',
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
    tab_library:    'المكتبة',
    btn_rec_start:  '⏺ تسجيل',
    btn_rec_stop:   '⏹ إيقاف التسجيل',
    btn_snap:       '📸 لقطة',
    rec_active:     'جاري التسجيل…',
    rec_saved:      'تم حفظ الفيديو في المكتبة',
    snap_saved:     'تم حفظ الصورة في المكتبة',
    lib_empty:      'لا توجد تسجيلات بعد. ابدأ التسجيل أو التقط صورة.',
    lib_images:     'الصور',
    lib_videos:     'الفيديوهات',
    lib_all:        'الكل',
    lib_delete:     'حذف',
    lib_download:   'تنزيل',
    lib_clear:      'مسح الكل',
    no_video_rec:   'لا يوجد بث نشط للتسجيل',
    btn_report:     'تقرير',
    report_title:   'تقرير حادثة طارئة',
    report_unit:    'وحدة الطيران DroneDJIJJ',
    rep_file:       'اسم الملف',
    rep_type:       'نوع التسجيل',
    rep_date:       'التاريخ',
    rep_time:       'الوقت (محلي)',
    rep_utc:        'الوقت (UTC)',
    rep_duration:   'المدة',
    rep_size:       'حجم الملف',
    rep_res:        'الدقة',
    rep_lat:        'خط العرض',
    rep_lon:        'خط الطول',
    rep_accuracy:   'دقة GPS',
    rep_alt:        'الارتفاع',
    rep_gps_wait:   'جاري تحديد الموقع…',
    rep_gps_deny:   'تم رفض الصلاحية',
    rep_gps_na:     'غير متاح',
    rep_stream:     'رابط البث',
    rep_operator:   'صلاحية المشغّل',
    rep_browser:    'الجهاز / المتصفح',
    rep_platform:   'المنصة',
    rep_conn:       'نوع الشبكة',
    rep_notes:      'ملاحظات الحادثة',
    rep_notes_ph:   'أضف ملاحظات لفرق الطوارئ…',
    rep_save_notes: 'حفظ الملاحظات',
    rep_download:   'تنزيل التقرير (.txt)',
    rep_close:      'إغلاق',
    rep_video:      'تسجيل فيديو',
    rep_image:      'صورة ثابتة (لقطة شاشة)',
    rep_na:         'غير متاح',
    rep_saved:      'تم حفظ الملاحظات',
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
  setTimeout(renderLibrary, 100);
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
   التسجيل والمكتبة — Recording & Library
   ============================================================ */
let mediaRecorder = null;
let recordedChunks = [];
let isRecording = false;
let recTimer = null;
let recSeconds = 0;

// مكتبة الوسائط محفوظة في localStorage
function getLibrary() {
  try { return JSON.parse(localStorage.getItem('drone_library') || '[]'); }
  catch { return []; }
}
function saveLibrary(lib) {
  try { localStorage.setItem('drone_library', JSON.stringify(lib)); }
  catch { toast('Storage full — download files to free space', 'bad'); }
}

function startRecording() {
  if (!vid.srcObject && !vid.src) { toast(t('no_video_rec'), 'bad'); return; }
  if (isRecording) return;
  // استخدام captureStream لالتقاط البث من عنصر الفيديو
  let stream;
  try { stream = vid.captureStream ? vid.captureStream() : vid.mozCaptureStream(); }
  catch { toast(t('no_video_rec'), 'bad'); return; }

  const mimeType = ['video/webm;codecs=vp9','video/webm;codecs=vp8','video/webm','video/mp4']
    .find(m => MediaRecorder.isTypeSupported(m)) || '';
  recordedChunks = [];
  mediaRecorder = new MediaRecorder(stream, mimeType ? { mimeType } : {});
  mediaRecorder.ondataavailable = e => { if (e.data.size > 0) recordedChunks.push(e.data); };
  mediaRecorder.onstop = saveRecording;
  mediaRecorder.start(1000);
  isRecording = true;
  recSeconds = 0;

  // تحديث واجهة التسجيل
  const recBtn  = document.getElementById('recBtn');
  const recInd  = document.getElementById('recIndicator');
  if (recBtn) { recBtn.textContent = t('btn_rec_stop'); recBtn.classList.add('recording'); }
  if (recInd) recInd.classList.add('show');

  recTimer = setInterval(() => {
    recSeconds++;
    const el = document.getElementById('recTime');
    if (el) el.textContent = `${pad(Math.floor(recSeconds/60))}:${pad(recSeconds%60)}`;
  }, 1000);

  logEvent('⏺ ' + (currentLang === 'ar' ? 'بدأ التسجيل' : 'Recording started'));
  toast(t('rec_active'), 'ok');
}

function stopRecording() {
  if (!isRecording || !mediaRecorder) return;
  mediaRecorder.stop();
  isRecording = false;
  clearInterval(recTimer);
  const recBtn = document.getElementById('recBtn');
  const recInd = document.getElementById('recIndicator');
  if (recBtn) { recBtn.textContent = t('btn_rec_start'); recBtn.classList.remove('recording'); }
  if (recInd) recInd.classList.remove('show');
  const el = document.getElementById('recTime');
  if (el) el.textContent = '00:00';
}

function toggleRecording() {
  if (isRecording) stopRecording(); else startRecording();
}

async function saveRecording() {
  if (!recordedChunks.length) return;
  const blob = new Blob(recordedChunks, { type: recordedChunks[0].type || 'video/webm' });
  const ext  = blob.type.includes('mp4') ? 'mp4' : 'webm';
  const url  = URL.createObjectURL(blob);
  const name = `drone_rec_${new Date().toISOString().replace(/[:.]/g,'-')}.${ext}`;
  const dur  = `${pad(Math.floor(recSeconds/60))}:${pad(recSeconds%60)}`;
  const entry = await buildMediaEntry('video', name, url, formatSize(blob.size), { duration: dur });
  const lib   = getLibrary();
  lib.unshift(entry);
  saveLibrary(lib);
  renderLibrary();
  toast(t('rec_saved'), 'ok');
  logEvent('💾 ' + (currentLang === 'ar' ? 'تم حفظ الفيديو: ' : 'Video saved: ') + name);
}

async function takeSnapshot() {
  if (!vid.videoWidth) { toast(t('no_video'), 'bad'); return; }
  const c = document.createElement('canvas');
  c.width = vid.videoWidth; c.height = vid.videoHeight;
  c.getContext('2d').drawImage(vid, 0, 0);
  const url   = c.toDataURL('image/png');
  const name  = `drone_snap_${new Date().toISOString().replace(/[:.]/g,'-')}.png`;
  const entry = await buildMediaEntry('image', name, url, formatSize(Math.round(url.length * 0.75)), {});
  const lib   = getLibrary();
  lib.unshift(entry);
  saveLibrary(lib);
  renderLibrary();
  toast(t('snap_saved'), 'ok');
  logEvent('📸 ' + (currentLang === 'ar' ? 'تم حفظ الصورة: ' : 'Snapshot saved: ') + name);
}

function formatSize(bytes) {
  if (bytes < 1024) return bytes + ' B';
  if (bytes < 1024*1024) return (bytes/1024).toFixed(1) + ' KB';
  return (bytes/(1024*1024)).toFixed(1) + ' MB';
}

let libFilter = 'all';

function setLibFilter(f) {
  libFilter = f;
  document.querySelectorAll('.lib-filter-btn').forEach(b =>
    b.classList.toggle('active', b.dataset.filter === f));
  renderLibrary();
}

function renderLibrary() {
  const container = document.getElementById('libraryGrid');
  if (!container) return;
  const lib = getLibrary().filter(item =>
    libFilter === 'all' || item.type === libFilter.replace('s','').replace('image','image').replace('video','video')
  );
  if (!lib.length) {
    container.innerHTML = `<div class="lib-empty">${t('lib_empty')}</div>`;
    return;
  }
  container.innerHTML = lib.map((item, i) => `
    <div class="lib-card" data-index="${i}">
      <div class="lib-thumb">
        ${item.type === 'image'
          ? `<img src="${item.url}" alt="${item.name}" loading="lazy">`
          : `<video src="${item.url}" preload="metadata"></video>`}
        <div class="lib-type-badge">${item.type === 'image' ? '📸' : '🎬'}</div>
      </div>
      <div class="lib-info">
        <div class="lib-name" title="${item.name}">${item.name}</div>
        <div class="lib-meta">${item.date} · ${item.size}</div>
        <div class="lib-actions">
          <button class="lib-btn lib-rep" onclick="openReport(${i})">🚨 ${t('btn_report')}</button>
          <a class="lib-btn lib-dl" href="${item.url}" download="${item.name}">${t('lib_download')}</a>
          <button class="lib-btn lib-del" onclick="deleteLibItem(${i})">${t('lib_delete')}</button>
        </div>
      </div>
    </div>
  `).join('');
}

function deleteLibItem(index) {
  const lib = getLibrary();
  if (lib[index] && lib[index].url.startsWith('blob:')) URL.revokeObjectURL(lib[index].url);
  lib.splice(index, 1);
  saveLibrary(lib);
  renderLibrary();
  logEvent('🗑 ' + (currentLang === 'ar' ? 'تم حذف عنصر من المكتبة' : 'Library item deleted'));
}

function clearLibrary() {
  getLibrary().forEach(item => { if (item.url.startsWith('blob:')) URL.revokeObjectURL(item.url); });
  saveLibrary([]);
  renderLibrary();
  toast(currentLang === 'ar' ? 'تم مسح المكتبة' : 'Library cleared', 'ok');
  logEvent('🗑 ' + (currentLang === 'ar' ? 'تم مسح المكتبة بالكامل' : 'Library cleared'));
}

/* ============================================================
   تقرير الطوارئ — Emergency Report
   ============================================================ */

// الحصول على موقع GPS عند الالتقاط وحفظه مع الوسائط
function getGPS() {
  return new Promise(resolve => {
    if (!navigator.geolocation) { resolve(null); return; }
    navigator.geolocation.getCurrentPosition(
      pos => resolve({
        lat:      pos.coords.latitude.toFixed(6),
        lon:      pos.coords.longitude.toFixed(6),
        accuracy: pos.coords.accuracy ? pos.coords.accuracy.toFixed(1) + ' m' : t('rep_na'),
        altitude: pos.coords.altitude ? pos.coords.altitude.toFixed(1) + ' m' : t('rep_na'),
      }),
      () => resolve(null),
      { timeout: 6000, enableHighAccuracy: true }
    );
  });
}

function getNetworkType() {
  const conn = navigator.connection || navigator.mozConnection || navigator.webkitConnection;
  if (!conn) return t('rep_na');
  return [conn.effectiveType, conn.type].filter(Boolean).join(' / ') || t('rep_na');
}

// حفظ الوسائط مع بيانات التقرير
async function buildMediaEntry(type, name, url, size, extraMeta) {
  const now    = new Date();
  const gps    = await getGPS();
  return {
    type, name, url, size,
    date:     now.toLocaleDateString(),
    time:     now.toLocaleTimeString(),
    utc:      now.toUTCString(),
    iso:      now.toISOString(),
    gps,
    stream:   currentUrl || t('rep_na'),
    operator: currentRole || t('rep_na'),
    browser:  navigator.userAgent,
    platform: navigator.platform || t('rep_na'),
    network:  getNetworkType(),
    res:      (vid.videoWidth && vid.videoHeight) ? `${vid.videoWidth} × ${vid.videoHeight}` : t('rep_na'),
    notes:    '',
    ...extraMeta,
  };
}

// تحديث ملاحظات العنصر في المكتبة
function saveNotes(index) {
  const lib  = getLibrary();
  const area = document.getElementById('repNotes_' + index);
  if (!lib[index] || !area) return;
  lib[index].notes = area.value;
  saveLibrary(lib);
  toast(t('rep_saved'), 'ok');
}

// فتح نافذة التقرير
function openReport(index) {
  const lib  = getLibrary();
  const item = lib[index];
  if (!item) return;

  const gpsLine = item.gps
    ? `${item.gps.lat}, ${item.gps.lon}`
    : t('rep_gps_na');
  const accLine  = item.gps ? item.gps.accuracy : t('rep_na');
  const altLine  = item.gps ? item.gps.altitude : t('rep_na');
  const mapsLink = item.gps
    ? `https://maps.google.com/?q=${item.gps.lat},${item.gps.lon}`
    : null;

  // إزالة أي نافذة سابقة
  const old = document.getElementById('repModal');
  if (old) old.remove();

  const modal = document.createElement('div');
  modal.id = 'repModal';
  modal.className = 'rep-modal-overlay';
  modal.innerHTML = `
    <div class="rep-modal">
      <div class="rep-header">
        <div class="rep-logo">🚨</div>
        <div>
          <div class="rep-title">${t('report_title')}</div>
          <div class="rep-unit">${t('report_unit')}</div>
        </div>
        <button class="rep-close" onclick="document.getElementById('repModal').remove()">✕</button>
      </div>

      <div class="rep-body">

        <div class="rep-section">
          <div class="rep-section-title">📁 ${currentLang==='ar'?'معلومات الملف':'File Information'}</div>
          <div class="rep-row"><span>${t('rep_file')}</span><span class="rep-mono">${item.name}</span></div>
          <div class="rep-row"><span>${t('rep_type')}</span><span>${item.type==='video'?t('rep_video'):t('rep_image')}</span></div>
          <div class="rep-row"><span>${t('rep_size')}</span><span>${item.size}</span></div>
          ${item.duration ? `<div class="rep-row"><span>${t('rep_duration')}</span><span>${item.duration}</span></div>` : ''}
          <div class="rep-row"><span>${t('rep_res')}</span><span>${item.res}</span></div>
        </div>

        <div class="rep-section">
          <div class="rep-section-title">🕐 ${currentLang==='ar'?'التوقيت':'Timestamp'}</div>
          <div class="rep-row"><span>${t('rep_date')}</span><span>${item.date}</span></div>
          <div class="rep-row"><span>${t('rep_time')}</span><span class="rep-mono">${item.time}</span></div>
          <div class="rep-row"><span>${t('rep_utc')}</span><span class="rep-mono">${item.utc}</span></div>
        </div>

        <div class="rep-section">
          <div class="rep-section-title">📍 ${currentLang==='ar'?'الموقع الجغرافي':'GPS Location'}</div>
          <div class="rep-row"><span>${t('rep_lat')} / ${t('rep_lon')}</span>
            <span class="rep-mono ${item.gps?'rep-gps-ok':''}">${gpsLine}
            ${mapsLink?`<a href="${mapsLink}" target="_blank" class="rep-map-link">🗺 Map</a>`:''}</span>
          </div>
          <div class="rep-row"><span>${t('rep_accuracy')}</span><span>${accLine}</span></div>
          <div class="rep-row"><span>${t('rep_alt')}</span><span>${altLine}</span></div>
        </div>

        <div class="rep-section">
          <div class="rep-section-title">📡 ${currentLang==='ar'?'معلومات البث والشبكة':'Stream & Network'}</div>
          <div class="rep-row"><span>${t('rep_stream')}</span><span class="rep-mono rep-truncate">${item.stream}</span></div>
          <div class="rep-row"><span>${t('rep_conn')}</span><span>${item.network}</span></div>
          <div class="rep-row"><span>${t('rep_operator')}</span><span>${item.operator}</span></div>
        </div>

        <div class="rep-section">
          <div class="rep-section-title">💻 ${currentLang==='ar'?'معلومات الجهاز':'Device Info'}</div>
          <div class="rep-row"><span>${t('rep_platform')}</span><span>${item.platform}</span></div>
          <div class="rep-row rep-ua"><span>${t('rep_browser')}</span><span class="rep-mono rep-truncate">${item.browser}</span></div>
        </div>

        <div class="rep-section rep-notes-section">
          <div class="rep-section-title">📝 ${t('rep_notes')}</div>
          <textarea id="repNotes_${index}" class="rep-notes-area"
            placeholder="${t('rep_notes_ph')}">${item.notes||''}</textarea>
          <button class="rep-save-btn" onclick="saveNotes(${index})">${t('rep_save_notes')}</button>
        </div>

      </div>

      <div class="rep-footer">
        <button class="rep-dl-btn" onclick="downloadReport(${index})">⬇ ${t('rep_download')}</button>
        <button class="rep-close-btn" onclick="document.getElementById('repModal').remove()">${t('rep_close')}</button>
      </div>
    </div>
  `;
  document.body.appendChild(modal);
  modal.addEventListener('click', e => { if (e.target === modal) modal.remove(); });
}

function downloadReport(index) {
  const lib  = getLibrary();
  const item = lib[index];
  if (!item) return;

  const gpsLine = item.gps
    ? `${item.gps.lat}, ${item.gps.lon}  (Accuracy: ${item.gps.accuracy}, Altitude: ${item.gps.altitude})`
    : 'Not available';

  const notesEl = document.getElementById('repNotes_' + index);
  const notes   = notesEl ? notesEl.value : (item.notes || 'None');

  const lines = [
    '================================================================',
    '          EMERGENCY INCIDENT REPORT — DroneDJIJJ',
    '================================================================',
    '',
    '[ FILE INFORMATION ]',
    `  File Name   : ${item.name}`,
    `  Capture Type: ${item.type === 'video' ? 'Video Recording' : 'Still Image (Snapshot)'}`,
    `  File Size   : ${item.size}`,
    `  Resolution  : ${item.res}`,
    item.duration ? `  Duration    : ${item.duration}` : '',
    '',
    '[ TIMESTAMP ]',
    `  Date        : ${item.date}`,
    `  Local Time  : ${item.time}`,
    `  UTC Time    : ${item.utc}`,
    `  ISO 8601    : ${item.iso}`,
    '',
    '[ GPS LOCATION ]',
    `  Coordinates : ${gpsLine}`,
    item.gps ? `  Google Maps : https://maps.google.com/?q=${item.gps.lat},${item.gps.lon}` : '',
    '',
    '[ STREAM & NETWORK ]',
    `  Stream URL  : ${item.stream}`,
    `  Network     : ${item.network}`,
    `  Operator    : ${item.operator}`,
    '',
    '[ DEVICE ]',
    `  Platform    : ${item.platform}`,
    `  User Agent  : ${item.browser}`,
    '',
    '[ INCIDENT NOTES ]',
    notes,
    '',
    '================================================================',
    `  Generated   : ${new Date().toUTCString()}`,
    '================================================================',
  ].filter(l => l !== null).join('\n');

  const blob = new Blob([lines], { type: 'text/plain' });
  const a    = document.createElement('a');
  a.href     = URL.createObjectURL(blob);
  a.download = item.name.replace(/\.[^.]+$/, '') + '_REPORT.txt';
  a.click();
  logEvent('📄 Report downloaded: ' + item.name);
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
    renderLibrary();
    logEvent('🔄 ' + (currentLang === 'ar' ? 'استُعيدت الجلسة كـ ' : 'Session restored as ') + savedRole);
  }
})();
