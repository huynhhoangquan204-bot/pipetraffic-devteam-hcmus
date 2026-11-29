/* ===== SPA: định tuyến + trang Dự án / Đăng nhập + popup chat / Liên hệ (dùng chung hàm tiện ích trong script.js) ===== */
const app = $('#app');
const fmt = t => new Date(t).toLocaleString('vi-VN', { dateStyle: 'short', timeStyle: 'short' });
const tpl = id => { const t = document.getElementById(id); return t ? t.innerHTML : ''; };
const wrap = h => { app.innerHTML = `<div class="pt-app max-w-5xl mx-auto px-4 pt-28 pb-20 min-h-[70vh]">${h}</div>`; };
const badge = s => `<span class="tag ${s === 'Hoàn thành' ? 'done' : s === 'Đang làm' ? 'run' : ''}">${esc(s)}</span>`;
let me = Store.me();

/* --- Dự án bị admin đánh gậy: không hiển thị với ai (kể cả chủ dự án; chủ dự án chỉ thấy thông báo + nút Khiếu nại ở trang cá nhân). Lọc ngay ở Store nên mọi trang (trang chủ, tìm kiếm, trang cá nhân...) đều tuân theo --- */
const isAdminSess = () => { try { return sessionStorage.getItem('pt_admin') === '1'; } catch (x) { return false; } };
const strikeSeen = p => !p || !p.strike || isAdminSess();
(function () {
  const rawList = Store.list, rawListen = Store.listen; Store.listRaw = rawList;
  Store.list = async function (col, opt) { const r = await rawList.call(this, col, opt); return col === 'projects' ? r.filter(strikeSeen) : r; };
  Store.listen = function (col, opt, cb, er) { return rawListen.call(this, col, opt, col === 'projects' ? l => cb(l.filter(strikeSeen)) : cb, er); };
})();

/* --- Liên kết mạng xã hội ở chân trang (sửa trong config.js, mục links; để trống thì ẩn biểu tượng) --- */
const LINKS = { github: 'https://github.com/huynhhoangquan204-bot/pipetraffic-devteam-hcmus', facebook: '', youtube: 'https://www.youtube.com/watch?v=al_L4F2ac9c&t=1s', ...((window.APP_CONFIG || {}).links || {}) };
function applyLinks() {
  [['lnkGh', 'github'], ['lnkFb', 'facebook'], ['lnkYt', 'youtube']].forEach(([id, k]) => {
    const el = document.getElementById(id); if (!el) return;
    if (/^https?:\/\//i.test(LINKS[k] || '')) { el.href = LINKS[k]; el.target = '_blank'; el.rel = 'noopener'; el.hidden = false; } else el.hidden = true;
  });
}

/* --- Theo dõi thời gian thực: huỷ hết khi chuyển trang --- */
const live = [];
const stopLive = () => live.splice(0).forEach(f => f());

/* --- Nội dung sửa trong admin (Journey, Team, Review, FAQ). Admin chưa nhập thì giữ nội dung mẫu trong index.html --- */
const ccache = {};
async function contentList(col) {
  const c = ccache[col]; if (c && Date.now() - c.t < 30000) return c.v;
  const v = Content.sort(await Store.list(col)); ccache[col] = { t: Date.now(), v }; return v;
}
const scache = {};
async function siteDoc(id) {   // tài liệu đơn trong bộ sưu tập "site": video, contact
  const c = scache[id]; if (c && Date.now() - c.t < 30000) return c.v;
  const v = await Store.get('site', id); scache[id] = { t: Date.now(), v }; return v;
}
const scoped = (list, pid) => { if (!pid || !list) return list; const own = list.filter(x => x.projectId === pid); return own.length ? own : list.filter(x => !x.projectId); };
async function fillContent(r, pid) {
  const jobs = { journey: [['journey', '#journeyList', 'journey']], team: [['team', '#teamGrid', 'team']], faq: [['reviews', '#reviewList', 'reviews'], ['faq', '#faqList', 'faq']] }[r] || [];
  await Promise.all(jobs.map(async ([col, sel, fn]) => {
    const box = $(sel); if (!box) return;
    box.style.opacity = 0; box.style.transition = 'opacity .25s';
    let list = null;
    try { list = await Promise.race([contentList(col), new Promise(ok => setTimeout(() => ok(null), 2500))]); } catch (e) {}
    list = scoped(list, pid);
    if ($(sel) === box) { if (list && list.length) box.innerHTML = Content[fn](list); box.style.opacity = 1; }
  }));
  if (r === 'video') {   // Video demo: dữ liệu admin nhập (site/video); chưa có thì giữ nội dung mẫu trong index.html
    const box = $('#video'); if (!box) return;
    let d = null; try { d = (pid && await Promise.race([siteDoc('video_' + pid), new Promise(ok => setTimeout(() => ok(null), 2500))])) || await Promise.race([siteDoc('video'), new Promise(ok => setTimeout(() => ok(null), 2500))]); } catch (e) {}
    if ($('#video') === box) box.innerHTML = Content.video(d);   // d rỗng thì Content.video dùng nội dung mặc định
  }
}

/* --- Nút đăng nhập trên menu --- */
function renderAuth() {
  const btn = 'bg-sky-600 hover:bg-sky-700 text-white font-semibold text-sm px-6 py-2.5 rounded-full shadow-lg shadow-sky-600/25 transition-all hover:shadow-xl hover:scale-105 inline-flex items-center gap-2';
  $('#authSlot').innerHTML = me
    ? `<a href="#/u/${me.id}" title="Trang cá nhân" class="navuser flex items-center gap-2 text-sm font-semibold text-slate-700 hover:text-sky-600">${Avatar.html(me, 'sm')}<span class="navname">${esc(me.name)}</span></a><button data-out class="text-sm font-medium text-slate-500 hover:text-sky-600">Thoát</button>`
    : `<a href="#/login" class="${btn}"><i class="fa-solid fa-right-to-bracket text-xs"></i> Đăng nhập</a>`;
  const at = $('#authTop');
  if (at) at.innerHTML = me ? `<a href="#/u/${me.id}" title="Trang cá nhân" class="at-av">${Avatar.html(me, 'sm')}</a>` : '<a href="#/login" class="at-btn ghost">Đăng nhập</a><a href="#/login/register" class="at-btn ghost">Đăng ký</a>';
  ($('#authSlotM') || {}).innerHTML = me
    ? `<a href="#/u/${me.id}" onclick="toggleMobileMenu(true)" class="navuser flex items-center gap-3 py-2 text-slate-700 font-semibold border-b border-slate-100">${Avatar.html(me, 'sm')}<span class="navname">${esc(me.name)}</span><span class="text-xs text-sky-600 font-medium">Trang cá nhân</span></a><button data-out class="block w-full text-center py-2 text-slate-500 font-medium">Thoát</button>`
    : `<a href="#/login" onclick="toggleMobileMenu(true)" class="block text-center bg-sky-600 text-white py-3 rounded-xl font-bold mt-2 shadow-lg shadow-sky-600/30">Đăng nhập</a>`;
  const mb = $('#mbAuth'); if (mb) { mb.href = me ? '#/u/' + me.id : '#/login'; mb.innerHTML = (me ? Avatar.html(me, 'sm') : '<i class="fa-solid fa-user"></i>') + '<span>' + (me ? esc(String(me.name).split(' ').pop().slice(0, 9)) : 'Đăng nhập') + '</span>'; }
  document.querySelectorAll('[data-out]').forEach(b => b.onclick = () => { Store.setMe(null); me = null; location.hash = '#/'; route(); });
}
function setActive(key) {
  document.querySelectorAll('.nav-link').forEach(a => a.classList.toggle('nav-on', a.dataset.r === key));
}

/* --- Số liệu dự án (lượt thích, bình luận, hồ sơ chủ dự án) cho danh sách kiểu YouTube --- */
let stCache = null;
async function projStats(force) {
  const u = me ? me.id : '';
  if (!force && stCache && stCache.u === u && Date.now() - stCache.t < 15000) return stCache.v;
  const [lk, cm, pf] = await Promise.all([Store.list('plikes').catch(() => []), Store.list('comments', { where: ['approved', '==', true] }).catch(() => []), Social.profiles().catch(() => ({}))]);
  const likes = {}, mine = new Set(), cmt = {};
  lk.forEach(x => { likes[x.pid] = (likes[x.pid] || 0) + 1; if (me && x.uid === me.id) mine.add(x.pid); });
  cm.forEach(c => { const sc = String(c.scope || ''); if (sc.startsWith('p:')) { const k = sc.slice(2); cmt[k] = (cmt[k] || 0) + 1; } });
  stCache = { t: Date.now(), u, v: { likes, mine, cmt, profs: pf } }; return stCache.v;
}
const imgOkP = p => /^data:image\/(jpeg|png|webp|gif);base64,[A-Za-z0-9+/=]+$/.test(p.bgImg || '') && p.bgImg.length < 900000;
const ago = t => {
  if (!t) return '';
  const m = Math.floor((Date.now() - t) / 60000); if (m < 1) return 'vừa xong'; if (m < 60) return m + ' phút trước';
  const h = Math.floor(m / 60); if (h < 24) return h + ' giờ trước'; const d = Math.floor(h / 24); if (d < 30) return d + ' ngày trước';
  const mo = Math.floor(d / 30); return mo < 12 ? mo + ' tháng trước' : Math.floor(mo / 12) + ' năm trước';
};
const PCACHE = {};
function ycard(p, st, byId) {   // thẻ dự án kiểu YouTube: ảnh 16:9, avatar + tên chủ dự án, lượt thích, bình luận, thời gian + menu ⋯
  st = st || { likes: {}, cmt: {}, profs: {} }; PCACHE[p.id] = p;
  const owner = p.ownerUid ? (st.profs[p.ownerUid] || { id: p.ownerUid, name: p.ownerName || p.owner || '?' }) : null;
  const avr = owner ? Avatar.html({ ...owner, id: p.ownerUid }, 'sm', true) : Avatar.admin('sm', true), av = `<a class="yc-avl" href="#/u/${owner ? esc(p.ownerUid) : 'admin'}" aria-label="Trang cá nhân" style="display:flex;flex:none;position:relative">${avr}</a>`, by = owner ? (owner.pageName || owner.name) : (p.owner || 'Pipe Traffic');
  const par = p.kind === 'sub' && p.parentId && byId && byId[p.parentId] ? ' · thuộc ' + esc(byId[p.parentId].name) : '';
  const th = imgOkP(p) ? `<img src="${p.bgImg}" alt="${esc(p.name)}" loading="lazy">` : `<span class="yc-ph">${esc(String(p.name || '?').trim().charAt(0).toUpperCase())}</span>`;
  const n = Math.min(100, Math.max(0, +p.progress || 0));
  return `<div class="yc yc-w" data-pid="${esc(p.id)}"><a class="yc-a" href="#/p/${esc(p.id)}" style="display:block;color:inherit;text-decoration:none"><div class="yc-th">${th}<span class="yc-k">${p.kind === 'sub' ? 'Phụ' : 'Chính'}</span>${p.strike ? '<span class="yc-strike">Bị gỡ</span>' : ''}<span class="yc-pct">${n}%</span><div class="yc-bar"><i style="width:${n}%"></i></div></div></a>
    <div class="yc-meta">${av}<a class="yc-tx" data-autotr href="#/p/${esc(p.id)}" style="color:inherit;text-decoration:none"><b class="yc-t">${esc(p.name)}</b><span class="yc-o"><span data-no-i18n>${esc(by)}</span>${par}</span><span class="yc-s">♥ ${st.likes[p.id] || 0} · 💬 ${st.cmt[p.id] || 0} · ${esc(ago(p.ts))} · ${esc(p.status || '')}</span></a>
    <button type="button" class="yc-more" data-more="${esc(p.id)}" aria-label="Tuỳ chọn bài viết" aria-haspopup="true">⋯</button></div></div>`;
}
/* --- Đánh dấu bài viết (lưu trên thiết bị này, theo từng tài khoản) --- */
const BM = {
  key: () => 'pt_bm_' + (me ? me.id : 'guest'),
  list() { try { return JSON.parse(localStorage.getItem(this.key()) || '[]'); } catch (e) { return []; } },
  has(id) { return this.list().includes(id); },
  toggle(id) { const l = this.list(), on = !l.includes(id), nl = on ? [id, ...l] : l.filter(x => x !== id); try { localStorage.setItem(this.key(), JSON.stringify(nl.slice(0, 200))); } catch (e) { /* bỏ qua */ } return on; }
};
const HIDE = {
  key: () => 'pt_hide_' + (me ? me.id : 'guest'),
  list() { try { return JSON.parse(localStorage.getItem(this.key()) || '[]'); } catch (e) { return []; } },
  has(id) { return this.list().includes(id); },
  add(id) { const l = this.list(); if (!l.includes(id)) { l.unshift(id); try { localStorage.setItem(this.key(), JSON.stringify(l.slice(0, 300))); } catch (e) { /* bỏ qua */ } } }
};
const shareUrl = id => location.href.split('#')[0] + '#/p/' + id;
(function postMenus() {
  const menu = document.createElement('div'); menu.className = 'yc-menu'; menu.hidden = true; menu.id = 'ycMenu'; document.body.appendChild(menu);
  const prev = document.createElement('div'); prev.className = 'yc-prev'; prev.hidden = true; prev.id = 'ycPrev'; document.body.appendChild(prev);
  const close = () => { menu.hidden = true; menu.dataset.id = ''; };
  const place = (el, r, w) => { el.style.left = Math.max(8, Math.min(innerWidth - w - 8, r.left)) + 'px'; el.style.top = Math.max(8, Math.min(innerHeight - el.offsetHeight - 8, r.bottom + 6)) + 'px'; };
  function openMenu(btn) {
    const id = btn.dataset.more, p = PCACHE[id]; if (!p) return;
    if (!menu.hidden && menu.dataset.id === id) { close(); return; }
    const saved = BM.has(id);
    menu.dataset.id = id;
    menu.innerHTML = `<button type="button" data-mi="share"><i class="fa-solid fa-share-nodes"></i> Chia sẻ</button>
      <button type="button" data-mi="shareu"><i class="fa-solid fa-user-group"></i> Chia sẻ với người dùng khác</button>
      <button type="button" data-mi="save"><i class="fa-${saved ? 'solid' : 'regular'} fa-bookmark"></i> ${saved ? 'Bỏ đánh dấu' : 'Đánh dấu'}</button>
      <button type="button" data-mi="copy"><i class="fa-solid fa-link"></i> Sao chép liên kết</button>
      <button type="button" data-mi="hide"><i class="fa-solid fa-eye-slash"></i> Không quan tâm</button>${me && p.ownerUid === me.id ? '<button type="button" data-mi="edit"><i class="fa-solid fa-pen"></i> Chỉnh sửa bài viết</button>' : ''}`;
    menu.hidden = false; place(menu, btn.getBoundingClientRect(), 250);
  }
  document.addEventListener('click', async e => {
    const mb = e.target.closest('.yc-more');
    if (mb) { e.preventDefault(); e.stopPropagation(); prev.hidden = true; openMenu(mb); return; }
    const mi = e.target.closest('#ycMenu [data-mi]');
    if (mi) {
      const id = menu.dataset.id, p = PCACHE[id], k = mi.dataset.mi; close();
      if (k === 'copy') { try { await navigator.clipboard.writeText(shareUrl(id)); toast('Đã sao chép liên kết'); } catch (x) { prompt('Sao chép liên kết:', shareUrl(id)); } }
      else if (k === 'share') { if (navigator.share) { try { await navigator.share({ title: p.name, text: p.name, url: shareUrl(id) }); } catch (x) { /* người dùng huỷ */ } } else { try { await navigator.clipboard.writeText(shareUrl(id)); toast('Đã sao chép liên kết để chia sẻ'); } catch (x) { prompt('Sao chép liên kết:', shareUrl(id)); } } }
      else if (k === 'save') { toast(BM.toggle(id) ? 'Đã đánh dấu bài viết' : 'Đã bỏ đánh dấu'); if (location.hash === '#/saved') route(); }
      else if (k === 'shareu') {
        if (!me) { location.hash = '#/login'; return; }
        Msgx.pickTarget({ title: 'Chia sẻ dự án với bạn bè', preview: p.name, targets: friendTargets(), send: t => DM.shareProject(t.id, shareSnap(p)), done: t => 'Đã chia sẻ dự án tới ' + (t.name || 'bạn bè') });
      }
      else if (k === 'edit') { if (window.Social && Social.editProject) Social.editProject(id); }
      else if (k === 'hide') { HIDE.add(id); document.querySelectorAll('.yc-w').forEach(c => { if (c.dataset.pid === id) c.remove(); }); toast('Đã ẩn bài viết này khỏi danh sách của bạn'); }
      return;
    }
    if (!e.target.closest('#ycMenu')) close();
    if (e.target.closest('#ycMenu a')) close();
  });
  addEventListener('hashchange', () => { close(); prev.hidden = true; });
  addEventListener('scroll', () => { close(); prev.hidden = true; }, { passive: true });

  /* --- Menu ⋯ dưới thumbnail không có nút "Thu hồi / Unsend" (chỉ dùng trong chat) --- */
  let rafU = 0;
  const stripUnsend = () => { rafU = 0; document.querySelectorAll('.yc-menu button, .yc-menu a').forEach(b => { if (/^\s*(↩\s*)?(thu hồi|unsend)/i.test(b.textContent)) b.remove(); }); };
  new MutationObserver(() => { if (!rafU) rafU = requestAnimationFrame(stripUnsend); }).observe(document.body, { childList: true, subtree: true });

  /* --- Rê chuột vào thumbnail: ảnh bìa mờ dần sang "ảnh chụp" trang bên trong dự án (dựng lại giao diện trang dự án thu nhỏ: tổng quan, các tab, cập nhật tuần). Không lấy ảnh trong dự án. --- */
  const updc = { t: 0, v: [] }, hov = new WeakMap();
  const T2 = (a, b) => (window.I18N ? I18N.t(a, b) : a), TV = x => (window.I18N && I18N.lang() === 'en' ? I18N.tr(x) : x);
  const clip = (t, n) => { t = String(t || '').trim(); return esc(t.length > n ? t.slice(0, n) + '…' : t); };
  async function snapFrames(p) {
    if (Date.now() - updc.t > 30000) { updc.v = await Store.list('updates').catch(() => []); updc.t = Date.now(); }
    const ups = updc.v.filter(u => u.projectId === p.id).sort((x, y) => (y.ts || 0) - (x.ts || 0)), n = Math.min(100, Math.max(0, +p.progress || 0));
    const top = `<div class="mn-top"><i></i><b>PIPE TRAFFIC</b><span>${esc(T2('Tất cả dự án', 'All projects'))}</span></div>`;
    const f1 = `<div class="mini">${top}<div class="mn-body"><div class="mn-h"><b>${clip(p.name, 48)}</b><em>${esc(p.kind === 'sub' ? T2('Dự án phụ', 'Sub-project') : T2('Dự án chính', 'Main project'))}</em><em>${esc(TV(p.status || ''))}</em></div>
      <div class="mn-prog"><i style="width:${n}%"></i></div><small>${n}% ${esc(T2('hoàn thành', 'complete'))}</small><p>${p.desc ? clip(p.desc, 170) : '<i>' + esc(T2('Chưa có mô tả.', 'No description yet.')) + '</i>'}</p>
      <div class="mn-tabs">${TABS.map((t, i) => `<span${i === 0 ? ' class="on"' : ''}>${esc(TV(t[1]))}</span>`).join('')}</div></div></div>`;
    const list = ups.slice(0, 3).map(u => `<div class="mn-up"><em>${clip(u.week, 20)}</em><b>${clip(u.title, 44)}</b><p>${clip(u.content, 90)}</p></div>`).join('') || `<p class="mn-none">${esc(T2('Chưa có cập nhật.', 'No updates yet.'))}</p>`;
    const f2 = `<div class="mini">${top}<div class="mn-body"><div class="mn-h"><b>${esc(T2('Cập nhật theo tuần', 'Weekly updates'))}</b></div>${list}</div></div>`;
    return [f1, f2];
  }
  document.addEventListener('mouseover', e => {
    if (!window.matchMedia || !matchMedia('(hover:hover) and (pointer:fine)').matches) return;
    const th = e.target.closest('.yc-w .yc-th'); if (!th || th.contains(e.relatedTarget)) return;
    const p = PCACHE[th.closest('.yc-w').dataset.pid]; if (!p) return;
    const st = { on: true, i: 0, tm: 0, iv: 0 }; hov.set(th, st);
    st.tm = setTimeout(async () => {
      const frames = await snapFrames(p); if (!st.on) return;
      let box = th.querySelector('.yc-shots');
      if (!box) { box = document.createElement('div'); box.className = 'yc-shots'; box.innerHTML = frames.join(''); th.insertBefore(box, th.firstChild); }
      box.style.setProperty('--k', (th.clientWidth || 320) / 640);
      const fr = [...box.children], show = i => { fr.forEach((x, k) => x.classList.toggle('on', k === i)); box.classList.add('on'); };
      st.i = 0; requestAnimationFrame(() => show(0));
      st.iv = setInterval(() => { st.i = (st.i + 1) % fr.length; show(st.i); }, 1700);
    }, 200);
  });
  document.addEventListener('mouseout', e => {
    const th = e.target.closest('.yc-w .yc-th'); if (!th || th.contains(e.relatedTarget)) return;
    const st = hov.get(th); if (!st) return; st.on = false; clearTimeout(st.tm); clearInterval(st.iv);
    const box = th.querySelector('.yc-shots'); if (box) { box.classList.remove('on'); box.querySelectorAll('.on').forEach(x => x.classList.remove('on')); box.remove(); }
  });
})();
async function saved() {
  const [ps, st] = await Promise.all([Store.list('projects'), projStats().catch(() => null)]);
  const S = st || { likes: {}, cmt: {}, profs: {} }, byId = Object.fromEntries(ps.map(p => [p.id, p]));
  const items = BM.list().map(id => byId[id] ? ycard(byId[id], S, byId) : `<div class="yc yc-gone"><div class="yc-th"><span class="yc-ph" style="font-size:1.1rem;text-align:center;padding:0 12px">Bài đăng không còn nữa</span></div><div class="yc-meta"><div class="yc-tx"><b class="yc-t">Bài đăng không còn nữa</b><button type="button" class="yc-rm" data-bm-rm="${esc(id)}">Bỏ đánh dấu</button></div></div></div>`);
  wrap(`<h1>Đã đánh dấu</h1><p class="sub">Các dự án bạn đã đánh dấu bằng nút ⋯ trên bài viết (lưu trên thiết bị này).</p>`
    + (items.length ? `<div class="yt-grid">${items.join('')}</div>` : '<p class="muted">Bạn chưa đánh dấu dự án nào.</p>'));
  document.querySelectorAll('[data-bm-rm]').forEach(b => b.onclick = () => { BM.toggle(b.dataset.bmRm); saved(); });
}
/* Trang chủ Pipe Traffic: TẤT CẢ dự án (của nhóm và của mọi người dùng) như YouTube. Lọc Dự án chính / phụ, tìm kiếm, sắp xếp theo gần nhất / lượt thích / bình luận */
async function home() {
  app.innerHTML = tpl('tpl-cta') + `<section id="projects" class="pt-10 pb-20 bg-white"><div class="pt-app max-w-6xl mx-auto px-4">
  <h2 class="sec">Các dự án</h2>
  <p class="sub" style="margin-bottom:16px">Dự án Pipe Traffic do nhóm sinh viên Trường Đại học Khoa học Tự nhiên (HCMUS) và cộng đồng người dùng cùng phát triển.</p>
  <div class="yh-bar"><div class="home-cta" role="group" aria-label="Loại dự án"><button type="button" class="btn ghost" data-pk="main" aria-pressed="false">Dự án chính</button><button type="button" class="btn ghost" data-pk="sub" aria-pressed="false">Dự án phụ</button></div></div>
  <div class="yh-chips" role="group" aria-label="Sắp xếp"><button type="button" class="yh-chip on" data-sort="new">Gần nhất</button><button type="button" class="yh-chip" data-sort="likes">Nhiều lượt thích</button><button type="button" class="yh-chip" data-sort="cmt">Nhiều bình luận</button></div>
  <div id="projBox" data-autotr><div class="loading">Đang tải dự án…</div></div></div></section>`;
  const box = $('#projBox');
  try {
    const [ps, st] = await Promise.all([Store.list('projects'), projStats().catch(() => null)]);
    if (!document.body.contains(box)) return;   // người dùng đã sang trang khác
    const S = st || { likes: {}, cmt: {}, profs: {} }, byId = Object.fromEntries(ps.map(p => [p.id, p]));
    let kind = '', sort = 'new', q = '';
    const ownerOf = p => p.ownerUid ? ((S.profs[p.ownerUid] || {}).pageName || (S.profs[p.ownerUid] || {}).name || p.ownerName || '') : (p.owner || '');
    const draw = () => {
      const terms = Search.termsOf(q);
      const list = ps.filter(p => !HIDE.has(p.id) && (!kind || (kind === 'sub') === (p.kind === 'sub')) && (!terms.length || terms.every(t => Search.fold([p.name, p.desc, ownerOf(p)].join(' ')).includes(t))));
      list.sort((a, b) => sort === 'likes' ? (S.likes[b.id] || 0) - (S.likes[a.id] || 0) || (b.ts || 0) - (a.ts || 0)
        : sort === 'cmt' ? (S.cmt[b.id] || 0) - (S.cmt[a.id] || 0) || (b.ts || 0) - (a.ts || 0) : (b.ts || 0) - (a.ts || 0));
      box.innerHTML = (Store.mode === 'demo' ? '<div class="banner">Chế độ thử: tài khoản, dự án và tin nhắn chỉ lưu trên trình duyệt này. Điền Firebase trong config.js để dùng chung (xem README).</div>' : '')
        + (list.length ? `<div class="yt-grid">${list.map(p => ycard(p, S, byId)).join('')}</div>` : `<p class="muted">${ps.length ? 'Không có dự án nào phù hợp.' : 'Chưa có dự án nào.'}</p>`);
    };
    const nMain = ps.filter(p => p.kind !== 'sub').length, nSub = ps.length - nMain;
    const bm = document.querySelector('[data-pk="main"]'), bs = document.querySelector('[data-pk="sub"]');
    if (bm) bm.textContent = `Dự án chính (${nMain})`; if (bs) bs.textContent = `Dự án phụ (${nSub})`;
    document.querySelectorAll('[data-pk]').forEach(b => { b.onclick = () => { kind = kind === b.dataset.pk ? '' : b.dataset.pk; document.querySelectorAll('[data-pk]').forEach(x => { const on = x.dataset.pk === kind; x.classList.toggle('ghost', !on); x.setAttribute('aria-pressed', String(on)); }); draw(); }; });
    document.querySelectorAll('[data-sort]').forEach(b => { b.onclick = () => { sort = b.dataset.sort; document.querySelectorAll('[data-sort]').forEach(x => x.classList.toggle('on', x === b)); draw(); }; });
    draw();
  } catch (e) { if (document.body.contains(box)) box.innerHTML = '<p class="err">Chưa tải được dự án: ' + esc(e.message) + '</p>'; }
}
/* Thanh tab của trang dự án: tab nào không đủ chỗ thì gom vào nút ☰ Thêm */
function fitTabs() {
  const box = $('#ptTabs'); if (!box) return;
  box.querySelectorAll('.pt-tab-more, .pt-more-menu').forEach(x => x.remove());
  const btns = [...box.querySelectorAll(':scope > [data-ptab]')]; btns.forEach(b => { b.hidden = false; });
  if (box.scrollWidth <= box.clientWidth + 1) return;
  const more = document.createElement('button'); more.type = 'button'; more.className = 'pt-tab-more'; more.setAttribute('aria-haspopup', 'true'); more.setAttribute('aria-expanded', 'false');
  more.innerHTML = '<i class="fa-solid fa-bars"></i> Thêm'; box.appendChild(more);
  let i = btns.length; while (i > 1 && box.scrollWidth > box.clientWidth + 1) { i--; btns[i].hidden = true; }
  const menu = document.createElement('div'); menu.className = 'pt-more-menu'; menu.hidden = true; menu.setAttribute('role', 'menu');
  menu.innerHTML = btns.slice(i).map(b => `<button type="button" role="menuitem" data-ptab="${b.dataset.ptab}" class="${b.classList.contains('on') ? 'on' : ''}">${b.textContent}</button>`).join('');
  box.appendChild(menu); more.classList.toggle('on', !!menu.querySelector('.on'));
}
addEventListener('resize', () => { clearTimeout(fitTabs.t); fitTabs.t = setTimeout(fitTabs, 120); });
document.addEventListener('click', e => { if (!e.target.closest('#ptTabs')) { const m = document.querySelector('#ptTabs .pt-more-menu'); if (m) m.hidden = true; } });
const TABS = [['overview', 'Tổng quan'], ['specs', 'Hướng dẫn sử dụng'], ['journey', 'Hành trình'], ['team', 'Thành viên & Quy tắc'], ['problems', 'Bài toán & Giải pháp'], ['video', 'Video & Bình luận'], ['faq', 'Đánh giá & FAQ'], ['contact', 'Liên hệ']];
async function project(id) {
  const [ps, ups, st] = await Promise.all([Store.list('projects'), Store.list('updates'), projStats(true).catch(() => null)]);
  const pj0 = ps.find(x => x.id === id);
  const ucAll = pj0 && pj0.ownerUid ? await Store.list('ucontent', { where: ['ownerUid', '==', pj0.ownerUid] }).catch(() => []) : [];
  const p = ps.find(x => x.id === id);
  if (!p) {
    let gone = null; try { gone = (await Store.listRaw('projects')).find(x => x.id === id); } catch (e) { /* bỏ qua */ }
    if (gone && gone.strike) {   // bài bị đánh gậy: ai cũng chỉ thấy "không còn nữa"; riêng chủ bài thấy lý do + nút Khiếu nại
      const mineG = !!me && gone.ownerUid === me.id;
      wrap('<a href="#/" class="plink">&larr; Tất cả dự án</a>' + (mineG
        ? `<div class="so-strike" style="margin-top:14px"><div><b>Bài đăng “${esc(gone.name)}” đã bị đánh gậy và không còn hiển thị công khai.</b><br>Lý do: ${esc(gone.strike.reason || '')}${gone.appeal ? `<br><small>Bạn đã khiếu nại: ${esc(gone.appeal.reason)}</small>` : ''}</div>${gone.appeal ? '<span class="so-appealed">Đã khiếu nại</span>' : '<button type="button" class="btn sm" id="pjAppeal">Khiếu nại</button>'}</div>`
        : '<div class="card strike-note"><b>Bài đăng không còn nữa.</b></div>'));
      const ab = $('#pjAppeal'); if (ab) ab.onclick = async () => { if (await Social.appeal(gone.id)) project(id); };
      return;
    }
    wrap('<p>Không tìm thấy dự án. <a class="plink" href="#/">Quay lại</a></p>'); return;
  }
  const all = ups.filter(u => u.projectId === id).reverse(), S = st || { likes: {}, mine: new Set(), cmt: {}, profs: {} };
  const mineP = !!me && !!p.ownerUid && p.ownerUid === me.id;
  const ow = p.ownerUid ? (S.profs[p.ownerUid] || { id: p.ownerUid, name: p.ownerName || p.owner || '?' }) : null;
  const ownerHtml = ow ? `<a class="plink" data-no-i18n href="#/u/${esc(p.ownerUid)}">${esc(ow.pageName || ow.name)}</a>` : `<a class="plink" data-no-i18n href="#/u/admin">${esc(p.owner || 'Admin')}</a>`;
  let liked = S.mine && S.mine.has(id), nLike = S.likes[id] || 0;
  const likeHtml = () => `<i class="fa-${liked ? 'solid' : 'regular'} fa-heart"></i> <span>${nLike}</span>`;
  const tl = (list, ts) => {
    const h = x => ts && ts.length ? Search.markHtml(String(x ?? ''), ts) : esc(x);
    return list.map(u => `<div class="it"><div class="wk">${h(u.week)}</div><b>${h(u.title)}</b><p>${h(u.content)}</p>${Media.html(Media.list(u))}</div>`).join('') || `<p class="muted">${ts && ts.length ? 'Không có cập nhật nào khớp với từ khoá.' : 'Chưa có cập nhật.'}</p>`;
  };
  const parent = p.kind === 'sub' && p.parentId ? ps.find(x => x.id === p.parentId) : null;
  const toMain = p.kind === 'sub' ? `<div class="row" style="justify-content:flex-start;gap:10px;margin:10px 0 0;flex-wrap:wrap"><a href="#/u/${esc(p.ownerUid || 'admin')}/main" class="btn ghost sm">&uarr; Về dự án chính</a>${parent ? `<a href="#/p/${esc(parent.id)}" class="btn ghost sm" data-no-i18n>Thuộc: ${esc(parent.name)}</a>` : ''}</div>` : '';
  wrap(`<a href="#/" class="plink">&larr; Tất cả dự án</a>${toMain}
  <div class="row" style="margin-top:12px"><h1>${esc(p.name)}</h1>${badge(p.status)} <span class="tag">${p.kind === 'sub' ? 'Dự án phụ' : 'Dự án chính'}</span></div>
  ${p.strike ? `<div class="strike-note"><b>Dự án đang bị gỡ khỏi chế độ công khai (chỉ admin thấy).</b> Lý do: ${esc(p.strike.reason || '')}</div>` : ''}
  ${imgOkP(p) ? `<img class="pcover pcover-hero" src="${p.bgImg}" alt="${esc(p.name)}">` : ''}
  <p class="sub">${esc(p.desc)}<br>Chủ dự án: ${ownerHtml}${mineP ? ' · <a class="plink" href="#" id="pjEdit">Chỉnh sửa bài viết</a>' : ''}</p>
  <div class="row" style="justify-content:flex-start;gap:10px;margin:0 0 12px"><button type="button" class="lk-btn${liked ? ' on' : ''}" id="pjLike" aria-pressed="${liked}" aria-label="Thích dự án">${likeHtml()}</button><small class="muted">💬 ${S.cmt[id] || 0} bình luận</small></div>
  <div class="card"><div class="pipe"><i style="width:${+p.progress || 0}%"></i></div><small class="muted">${+p.progress || 0}% hoàn thành</small></div>
  <div class="pt-tabs" id="ptTabs" role="tablist">${TABS.map(t => `<button type="button" role="tab" data-ptab="${t[0]}">${t[1]}</button>`).join('')}</div>
  <div id="ptPanel"></div>
  <div id="cmtProj" style="margin-top:44px;padding-top:8px;border-top:1px solid var(--line,#e2e8f0)"></div>`);
  const first = app.firstElementChild; if (first) first.setAttribute('data-autotr', '');   // tên / mô tả dự án cũng được tự dịch sang tiếng Anh
  Cmt.mount($('#cmtProj'), 'p:' + id);                                                   // bình luận gọn ở cuối MỌI dự án
  const ed = $('#pjEdit'); if (ed) ed.onclick = e => { e.preventDefault(); Social.editProject(id); };
  $('#pjLike').onclick = async () => {
    if (!me) { location.hash = '#/login'; return; }
    const b = $('#pjLike'); b.disabled = true;
    try {
      if (liked) await Store.del('plikes', id + '_' + me.id); else await Store.put('plikes', { id: id + '_' + me.id, pid: id, uid: me.id });
      liked = !liked; nLike += liked ? 1 : -1; stCache = null;
      b.classList.toggle('on', liked); b.setAttribute('aria-pressed', String(liked)); b.innerHTML = likeHtml();
    } catch (x) { toast('Chưa thích được: ' + (x.message || x.code)); }
    b.disabled = false;
  };
  const bindSearch = () => {
    const q = $('#pjq'); if (!q) return;
    q.oninput = () => {
      const ts = Search.termsOf(q.value), txt = u => Search.fold([u.week, u.title, u.content, ...Media.list(u).map(m => m.name || '')].join(' '));
      const list = ts.length ? all.filter(u => { const f = txt(u); return ts.every(t => f.includes(t)); }) : all;
      $('#pjtl').innerHTML = tl(list, ts); $('#pjn').textContent = ts.length ? `${list.length}/${all.length} cập nhật khớp` : `${all.length} cập nhật`;
    };
  };
  const overview = () => `<div class="row" style="margin:8px 0 0"><h2>Cập nhật theo tuần</h2></div>
    <div class="psearch" role="search"><i class="fa-solid fa-magnifying-glass"></i><input id="pjq" type="search" placeholder="Tìm trong dự án này (tuần, tiêu đề, nội dung)…" autocomplete="off" maxlength="100" aria-label="Tìm trong dự án"></div>
    <small class="muted" id="pjn" style="display:block;margin:0 0 8px 6px">${all.length} cập nhật</small>
    <div class="tl" id="pjtl" data-autotr>${tl(all)}</div>`;
  let curTab = '';
  const teamTab = async (k, panel) => {   // dự án do admin đăng: nội dung admin nhập ở Nội dung / Video & Liên hệ (theo dự án nếu có, không thì dùng chung)
    panel.setAttribute('data-autotr', '');
    if (k === 'specs' || k === 'problems') { panel.innerHTML = tpl('tpl-' + k) || '<div class="card"><p class="muted">Chưa có nội dung.</p></div>'; return; }
    if (k === 'video') {
      panel.innerHTML = '<section id="video" class="bg-white w-full" style="padding:24px 0 12px">' + Content.video(null) + '</section><div id="cmtVideoP" style="padding:18px 0 24px"></div>';
      await fillContent('video', id); if (curTab === 'video' && $('#cmtVideoP')) Cmt.mount($('#cmtVideoP'), 'p:' + id); return;
    }
    if (k === 'contact') {
      panel.innerHTML = '<div class="card so-contact"><p class="muted">Đang tải…</p></div>';
      let d = null; try { d = await Promise.race([siteDoc('contact'), new Promise(ok => setTimeout(() => ok(null), 2500))]); } catch (e) { /* dùng mẫu */ }
      if (curTab === 'contact') panel.innerHTML = `<div class="card so-contact">${Content.contact(d)}</div>`; return;
    }
    panel.innerHTML = tpl('tpl-' + k) || '<div class="card"><p class="muted">Chưa có nội dung.</p></div>';   // journey | team | faq
    await fillContent(k, id);
  };
  const showTab = async k => {
    curTab = k; const panel = $('#ptPanel'); if (!panel) return;
    document.querySelectorAll('[data-ptab]').forEach(b => { const on = b.dataset.ptab === k; b.classList.toggle('on', on); b.setAttribute('aria-selected', String(on)); });
    const mb = document.querySelector('.pt-tab-more'); if (mb) mb.classList.toggle('on', !!document.querySelector('.pt-more-menu .on'));
    const cm = $('#cmtProj'); if (cm) cm.hidden = k === 'video';          // tab Video đã có khung bình luận riêng
    if (k === 'overview') { panel.removeAttribute('data-autotr'); panel.innerHTML = overview(); bindSearch(); return; }
    if (!p.ownerUid) { await teamTab(k, panel); return; }
    const secs = Content.sort(ucAll.filter(x => x.projectId === id));
    const L = s => secs.filter(x => x.sec === s), D1 = s => secs.find(x => x.id === id + '_' + s) || null;
    const rich = s => esc(s).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>');
    const paras = arr => (arr || []).map(l => `<p>${rich(l)}</p>`).join('');
    const empty = '<div class="card"><p class="muted">Chưa có nội dung.</p></div>';
    panel.setAttribute('data-autotr', '');
    if (k === 'video') {
      const v = D1('video');
      panel.innerHTML = (v ? `<section class="so-video rounded-3xl overflow-hidden">${Content.video(v)}</section>` : empty) + '<div id="cmtVideoP" style="padding:18px 0 24px"></div>';
      Cmt.mount($('#cmtVideoP'), 'p:' + id); return;
    }
    let h = '';
    if (k === 'specs') {
      const d = D1('specs'), steps = d && Array.isArray(d.steps) ? d.steps.filter(s => s && (s.t || s.d)) : [];
      h = !d ? empty : `<div class="card ug-card"><h2>${esc(d.title || '')}</h2>${steps.length ? `<ol class="ug-steps">${steps.map((s, i) => `<li><span class="ug-n">${i + 1}</span><div class="ug-b">${s.t ? `<b>${rich(s.t)}</b>` : ''}${paras(String(s.d || '').split(/\n+/).filter(Boolean))}</div></li>`).join('')}</ol>` : ''}${paras(d.body)}</div>`;
    }
    else if (k === 'journey') { const l = L('journey'); h = l.length ? `<section class="rounded-3xl bg-slate-900 text-white py-10 px-4"><div class="max-w-6xl mx-auto relative timeline-line">${Content.journey(l)}</div></section>` : empty; }
    else if (k === 'team') {
      const t = L('team'), r = L('rules');
      h = (t.length ? `<div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">${Content.team(t)}</div>` : '')
        + (r.length ? `<div class="card" style="margin-top:18px"><h2>Nguyên tắc</h2>${r.map(x => `<p><b>${esc(x.title)}</b>${x.text ? '<br>' + rich(x.text) : ''}</p>`).join('')}</div>` : '') || empty;
    }
    else if (k === 'problems') { const d = D1('problems'), items = d && Array.isArray(d.items) ? d.items.filter(x => x && (x.t || x.d || x.img)) : []; const im = a => (Array.isArray(a) && a.length) ? Media.html(a.filter(x => /^data:image\//.test(x) || /^https?:\/\//.test(x)).slice(0, 3).map(x => ({ t: 'img', src: x, name: '' }))) : '';
      const itemHtml = items.length ? `<div class="pb-grid">${items.map(x => `<div class="pb-card">${x.img && (/^data:image\//.test(x.img) || /^https?:\/\//.test(x.img)) ? `<img src="${esc(x.img)}" alt="${esc(x.t || '')}" loading="lazy">` : ''}${x.t ? `<h3>${rich(x.t)}</h3>` : ''}${paras(String(x.d || '').split(/\n+/).filter(Boolean))}</div>`).join('')}</div>` : '';
      h = d ? `<div class="card"><h2>${esc(d.title || '')}</h2>${itemHtml}${(d.problem && d.problem.length) || (d.problemImgs || []).length ? '<h3>Bài toán</h3>' + paras(d.problem) + im(d.problemImgs) : ''}${(d.solution && d.solution.length) || (d.solutionImgs || []).length ? '<h3>Giải pháp</h3>' + paras(d.solution) + im(d.solutionImgs) : ''}</div>` : empty; }
    else if (k === 'faq') {
      const rv = L('reviews'), fq = L('faq');
      h = (rv.length ? `<div class="grid grid-cols-1 md:grid-cols-2 gap-6">${Content.reviews(rv)}</div>` : '') + (fq.length ? `<div class="space-y-4" style="margin-top:18px">${Content.faq(fq)}</div>` : '') || empty;
    }
    else if (k === 'contact') { const c = D1('contact'); h = c ? `<div class="card so-contact">${Content.contact(c)}</div>` : empty; }
    panel.innerHTML = h;
  };
  $('#ptTabs').onclick = e => {
    const mm = $('#ptTabs .pt-more-menu');
    if (e.target.closest('.pt-tab-more')) { if (mm) { mm.hidden = !mm.hidden; $('#ptTabs .pt-tab-more').setAttribute('aria-expanded', String(!mm.hidden)); } return; }
    const b = e.target.closest('[data-ptab]'); if (b) { showTab(b.dataset.ptab); if (mm) mm.hidden = true; }
  };
  showTab('overview'); fitTabs(); setTimeout(fitTabs, 250);
}

/* --- Đăng nhập: Google (bắt buộc) -> mật khẩu (Firebase Auth) -> tên / giới tính khi tạo mới --- */
async function login(mode) {
  if (me) { location.hash = '#/'; return; }
  wrap(`<div class="card narrow"><h2>${mode === 'register' ? 'Đăng ký' : 'Đăng nhập'}</h2><p class="muted">Bước 1: đăng nhập Google (bắt buộc).</p>
  <button class="btn g" id="g">Tiếp tục với Google</button><div id="step"></div><div class="err" id="err"></div></div>`);
  $('#g').onclick = async () => {
    $('#err').textContent = '';
    try { const g = await Store.google(); step(g, await Store.profile(g.uid)); }
    catch (e) { $('#err').textContent = 'Đăng nhập Google chưa thành công: ' + (e.message || e.code); }
  };
}
function step(g, p) {
  $('#g').style.display = 'none';
  const setPw = p && !g.hasPassword;   // đã có hồ sơ nhưng chưa gắn mật khẩu
  $('#step').innerHTML = `<p><b>${esc(g.email)}</b></p>` + (p && !setPw
    ? `<form id="f"><label>Mật khẩu</label><input type="password" name="pw" required autofocus><button class="btn">Đăng nhập</button></form>
       <p style="margin-top:12px"><a href="#" id="forgot" class="plink">Quên mật khẩu?</a></p>`
    : `<p class="muted">${setPw ? 'Hãy đặt mật khẩu cho tài khoản.' : 'Tài khoản mới. Bước 2: điền thông tin.'}</p><form id="f">
       ${setPw ? '' : `<label>Tên hiển thị</label><input name="name" required maxlength="40">
       <label>Giới tính</label><select name="gender"><option>Nam</option><option>Nữ</option><option>Khác</option></select>`}
       <label>Mật khẩu (từ 6 ký tự)</label><input type="password" name="pw" minlength="6" required autocomplete="new-password"><label>Nhập lại mật khẩu</label><input type="password" name="pw2" minlength="6" required autocomplete="new-password"><button class="btn">${setPw ? 'Lưu mật khẩu' : 'Tạo tài khoản'}</button></form>`);
  const fg = $('#forgot');
  if (fg) fg.onclick = async e => {
    e.preventDefault();
    try { await Store.resetPw(g.email); toast('Đã gửi email đặt lại mật khẩu tới ' + g.email); }
    catch (x) { $('#err').textContent = 'Không gửi được email: ' + (x.message || x.code); }
  };
  $('#f').onsubmit = async e => {
    e.preventDefault(); $('#err').textContent = ''; const f = new FormData(e.target);
    try {
      let u = p;
      if ((!p || setPw) && f.get('pw') !== f.get('pw2')) { $('#err').textContent = 'Hai mật khẩu chưa giống nhau. Hãy nhập lại.'; return; }
      if (p) { if (!await Store.checkPw(g, f.get('pw'), p)) { $('#err').textContent = 'Sai mật khẩu.'; return; } }
      else u = await Store.register(g, f.get('name').trim(), f.get('gender'), f.get('pw'));
      Store.setMe(u); me = Store.me(); toast('Xin chào ' + me.name); Social.ensureProfile(me);
      if (!p) { location.hash = '#/privacy'; return; }            // tài khoản mới: phải đồng ý cam kết quyền riêng tư
      location.hash = '#/'; setTimeout(() => openChat('admin'), 200);
    } catch (x) { $('#err').textContent = x.message || x.code; }
  };
}

/* --- Trang cam kết quyền riêng tư: hiện ngay sau khi đăng ký, phải đồng ý mới dùng tiếp --- */
async function privacy() {
  if (!me) { location.hash = '#/login'; return; }
  if (me.agreed !== false) { location.hash = '#/'; return; }
  const pts = [['fa-user-shield', 'Thông tin thu thập', 'Tên hiển thị, giới tính và email Google.'],
    ['fa-bullseye', 'Mục đích sử dụng', 'Chỉ để quản lý tài khoản và hỗ trợ bạn trong phạm vi dự án Pipe Traffic.'],
    ['fa-handshake-slash', 'Không chia sẻ', 'Không bán hay chuyển cho bên thứ ba khi chưa có sự đồng ý của bạn.'],
    ['fa-pen-to-square', 'Quyền của bạn', 'Xem, sửa ở trang Hồ sơ hoặc yêu cầu xoá bất cứ lúc nào qua tin nhắn cho admin.']];
  wrap(`<div class="card narrow pv">
    <div class="pv-head"><span class="pv-ico"><i class="fa-solid fa-shield-halved"></i></span>
      <div><h2>Cam kết quyền riêng tư</h2><p class="muted">Vui lòng đọc và đồng ý trước khi sử dụng tài khoản.</p></div></div>
    <ul class="pv-list">${pts.map(([i, t, d]) => `<li><i class="fa-solid ${i}"></i><div><b>${t}</b><span>${d}</span></div></li>`).join('')}</ul>
    <label class="pv-agree"><input type="checkbox" id="agree"><span>Tôi đã đọc và đồng ý với cam kết quyền riêng tư.</span></label>
    <button class="btn pv-ok" id="ok" disabled>Đồng ý và tiếp tục</button>
    <button type="button" class="pv-no" id="no">Không đồng ý, huỷ đăng ký</button>
    <div class="err" id="err"></div></div>`);
  $('#agree').onchange = e => { $('#ok').disabled = !e.target.checked; };
  $('#ok').onclick = async () => {
    try { await Store.agreePrivacy(me.id); me.agreed = true; Store.setMe({ ...me, privacyAgreed: true }, true); me = Store.me(); toast('Cảm ơn bạn đã đồng ý'); location.hash = '#/'; setTimeout(() => openChat('admin'), 200); }
    catch (x) { $('#err').textContent = x.message || x.code; }
  };
  $('#no').onclick = async () => {
    if (!confirm('Tài khoản vừa tạo sẽ bị xoá và bạn được đăng xuất. Tiếp tục?')) return;
    try { await Store.del('users', me.id); } catch (x) { /* bỏ qua, vẫn đăng xuất */ }
    try { await Store.del('profiles', me.id); } catch (x) { /* bỏ qua */ }
    Store.setMe(null); me = null; renderAuth(); toast('Đã huỷ đăng ký'); location.hash = '#/';
  };
}

/* --- Khung chat chung (popup): bấm nút Chat cạnh menu để mở / đóng. Hai tab: Admin (tin nhắn thật, cần đăng nhập) và AI ---
   Gắn AI: trong config.js hoặc một file <script> riêng, khai báo
   window.PT_AI = { ask: async (cauHoi, lichSu) => 'câu trả lời' };  (lichSu = [{role:'user'|'ai', text}]) */
let chatAt = null, chatBusy = false, reactOff = null;
const aiHist = []; let chatBound = false, chatTab = 'admin', msgs = [], unread = 0, msgOff = null, msgFor = null;
const bub = (cls, label, text, media, x) => `<div class="pp-row ${cls}">${cls === 'me' ? Avatar.html(me || { name: 'Bạn' }, 'sm') : cls === 'ai' ? Avatar.ai('sm') : Avatar.admin('sm')}<div class="pp-msg ${cls}"><small>${label}</small>${Msgx.body(text, media, x && x.recalled)}${x && x.id ? Msgx.foot(x.id, x.list || Msgx.get(x.id), x.uid, x.mine, x.recalled) : ''}</div></div>`;
Msgx.ctx = {
  uid: () => me && me.id, th: () => me && me.id, find: id => msgs.find(m => m.id === id), redraw: () => drawChat(),
  targets: async () => (await friendTargets()).map(t => ({ ...t, send: m => (window.DM && DM.forward ? DM.forward(t.id, m) : fwdFallback(t.id, m)) })),
  ai: {   // chat với AI: cảm xúc / thu hồi chỉ áp dụng trên máy này
    react(i, k) { const m = aiHist[i]; if (m) { m.r = m.r === k ? '' : k; drawChat(); } }
  }
};
async function friendTargets() {   // bạn bè (đã chấp nhận) của người đang đăng nhập: [{id, name, av}]
  if (!me) return [];
  const [a, b, pf] = await Promise.all([Store.list('friends', { where: ['from', '==', me.id] }), Store.list('friends', { where: ['to', '==', me.id] }), window.Social ? Social.profiles().catch(() => ({})) : {}]);
  const ids = [...a, ...b].filter(x => x.status === 'accepted').map(x => x.from === me.id ? x.to : x.from);
  return [...new Set(ids)].map(id => { const u = pf[id] || { id, name: 'Người dùng' }; return { id, name: u.pageName || u.name || 'Người dùng', av: Avatar.html({ ...u, id }, 'sm', true) }; });
}
// Thẻ dự án hiển thị trong tin nhắn được chia sẻ (cùng giao diện thẻ ở trang chủ)
window.ycardMini = p => ycard({ ...p, ...(PCACHE[p.id] || {}) });
const shareSnap = p => ({ id: p.id, name: p.name, kind: p.kind === 'sub' ? 'sub' : 'main', status: p.status || '', progress: +p.progress || 0, ownerUid: p.ownerUid || '', ownerName: p.ownerName || '', owner: p.owner || '', parentId: p.parentId || '', ts: p.ts || 0, ...(imgOkP(p) && p.bgImg.length < 150000 ? { bgImg: p.bgImg } : {}) });
// Chưa có API gửi DM: mở khung chat với người đó và chép nội dung vào clipboard để dán gửi
async function fwdFallback(id, m) {
  const t = (window.Attach && Attach.isPh(m.text)) ? '' : String(m.text || '');
  try { if (t && navigator.clipboard) await navigator.clipboard.writeText(t); } catch (x) { /* bỏ qua */ }
  if (window.DM && DM.openWith) { openChat && openChat('dm'); DM.openWith(id); }
  toast('Đã mở chat, hãy dán (Ctrl+V) để gửi tin chuyển tiếp');
}
const aiOn = () => !!(window.PT_AI && typeof window.PT_AI.ask === 'function');
const chatOpen = () => { const p = $('#chatPop'); return !!p && !p.hidden; };

/* --- Thông báo từ website (Notification API của trình duyệt) ---
   Bật bằng nút "Bật thông báo" trong menu ☰. Nhận thông báo khi: (1) admin trả lời tin nhắn, (2) có cập nhật tiến độ mới của dự án.
   Chỉ hoạt động khi trang đang mở (kể cả ở tab nền). Lựa chọn lưu ở khoá pt_notify. */
const Notify = (() => {
  const can = () => 'Notification' in window;
  const get = k => { try { return localStorage.getItem(k); } catch (x) { return null; } };
  const set = (k, v) => { try { localStorage.setItem(k, v); } catch (x) { /* bỏ qua */ } };
  const on = () => can() && Notification.permission === 'granted' && get('pt_notify') === 'on';
  let offUpd = null, updInit = false;
  function show(title, body, go) {
    if (!on()) return;
    try {
      const n = new Notification(title, { body: String(body || '').slice(0, 140), icon: 'logo.jpg', tag: 'pt-' + go });
      n.onclick = () => { window.focus(); n.close(); if (go === 'chat') openChat('admin'); else if (go) location.hash = go; };
    } catch (x) { /* một số trình duyệt di động chỉ cho thông báo qua service worker */ }
  }
  function paint() {
    const isOn = on(), txt = !can() ? 'Trình duyệt chưa hỗ trợ thông báo' : isOn ? 'Tắt thông báo' : (Notification.permission === 'denied' ? 'Thông báo đang bị chặn' : 'Bật thông báo');
    document.querySelectorAll('[data-notify]').forEach(btn => {
      const i = btn.querySelector('i'), row = btn.classList.contains('nt-row');
      if (i) i.className = (isOn ? 'fa-solid fa-bell' : 'fa-regular fa-bell-slash') + (row ? (isOn ? ' text-sky-500' : ' text-slate-400') + ' mr-2' : '');
      btn.title = txt; btn.setAttribute('aria-label', txt); btn.classList.toggle('nt-on', isOn);
      const s = btn.querySelector('.nt-t'); if (s) s.textContent = txt;
    });
  }
  // theo dõi cập nhật tiến độ mới (updates): lần đầu chỉ ghi mốc, không báo dồn
  function watchUpdates() {
    if (offUpd) { offUpd(); offUpd = null; }
    updInit = false;
    if (!on()) return;
    offUpd = Store.listen('updates', null, list => {
      const last = +get('pt_nt_upd') || 0, top = list.reduce((m, u) => Math.max(m, u.ts || 0), 0);
      if (updInit) list.filter(u => (u.ts || 0) > last).slice(-3).forEach(u => show('Cập nhật mới · ' + (u.week || 'Pipe Traffic'), u.title || u.content, '#/'));
      updInit = true; if (top > last) set('pt_nt_upd', top);
    }, () => {});
  }
  async function toggle() {
    if (!can()) return toast('Trình duyệt này chưa hỗ trợ thông báo.');
    if (on()) { set('pt_notify', 'off'); watchUpdates(); paint(); return toast('Đã tắt thông báo.'); }
    if (Notification.permission === 'denied') return toast('Thông báo đang bị chặn: bấm biểu tượng ổ khoá cạnh địa chỉ trang, cho phép "Thông báo" rồi thử lại.');
    let perm = Notification.permission;
    if (perm !== 'granted') { try { perm = await Notification.requestPermission(); } catch (x) { perm = 'denied'; } }
    if (perm !== 'granted') { paint(); return toast('Bạn chưa cho phép thông báo.'); }
    set('pt_notify', 'on'); set('pt_nt_upd', Date.now()); watchUpdates(); paint();
    toast('Đã bật thông báo.'); show('Pipe Traffic', 'Thông báo đã được bật. Bạn sẽ nhận tin khi admin trả lời hoặc có cập nhật mới.', '');
  }
  window.paintNotify = paint;
  return { show, paint, toggle, watchUpdates, on };
})();
document.addEventListener('click', e => { if (e.target.closest('[data-notify]')) { e.preventDefault(); Notify.toggle(); } });
/* --- Hỏi bật thông báo: KHÔNG hỏi ở lần vào đầu tiên, chỉ hỏi từ lần thứ 2, và đợi thanh cookie tắt rồi mới hiện --- */
function askNotify() {
  let visits = 0; try { visits = (+localStorage.getItem('pt_visits') || 0) + 1; localStorage.setItem('pt_visits', visits); } catch (x) { /* bỏ qua */ }
  const bar = $('#notify-bar'); if (!bar || !('Notification' in window)) return;
  let snooze = null, off = null; try { snooze = sessionStorage.getItem('pt_nt_snooze'); off = localStorage.getItem('pt_notify'); } catch (x) { /* vẫn hỏi */ }
  if (Notification.permission === 'granted') { if (off !== 'off' && !Notify.on()) { try { localStorage.setItem('pt_notify', 'on'); localStorage.setItem('pt_nt_upd', Date.now()); } catch (x) {} Notify.watchUpdates(); Notify.paint(); } return; }
  if (Notification.permission === 'denied' || snooze || visits < 2) return;
  const show = () => { const c = $('#cookie-bar'); if (c && !c.hidden) return setTimeout(show, 1000); if (!Notify.on()) bar.hidden = false; };
  setTimeout(show, 2500);
  bar.addEventListener('click', async e => {
    const b = e.target.closest('[data-nt]'); if (!b) return;
    bar.hidden = true;
    if (b.dataset.nt === 'yes') await Notify.toggle(); else { try { sessionStorage.setItem('pt_nt_snooze', '1'); } catch (x) {} }
  });
}

/* --- Thông báo xã hội: có người theo dõi, gửi lời mời kết bạn, chấp nhận lời mời ---
   Hiện thông báo nhỏ trên trang + thông báo trình duyệt khi tab ở nền (nếu đã bật "Bật thông báo"). Thông báo đến lúc offline hiện khi mở lại web.
   Chấm đỏ trên avatar = số lời mời kết bạn đang chờ. */
let socOff = [], socFor = null, socPending = 0;
function ensureSocial() {
  const id = me ? me.id : null;
  if (id === socFor) return;
  socOff.splice(0).forEach(f => f()); socFor = id; socPending = 0; paintBadge();
  if (!id) return;
  const get = k => { try { return localStorage.getItem(k); } catch (x) { return null; } }, set = (k, v) => { try { localStorage.setItem(k, v); } catch (x) { /* bỏ qua */ } };
  const watch = (col, where, kind, pick, text) => {
    const key = 'pt_nt_' + kind + '_' + id; let seen = get(key) === null ? Date.now() : +get(key);   // lần đầu: chỉ ghi mốc, không báo dồn
    set(key, seen);
    socOff.push(Store.listen(col, { where }, async list => {
      if (col === 'friends' && kind === 'req') { socPending = list.filter(x => x.status === 'pending').length; paintBadge(); }
      const fresh = list.filter(x => pick(x) && (x.ats || x.ts || 0) > seen).sort((a, b) => (a.ats || a.ts) - (b.ats || b.ts));
      if (!fresh.length) return;
      seen = Math.max(...fresh.map(x => x.ats || x.ts || 0)); set(key, seen);
      for (const x of fresh.slice(-3)) {
        const who = x.from === id ? x.to : x.from; let name = 'Một người dùng';
        try { const p = await Store.get('profiles', who); if (p && p.name) name = p.name; } catch (e) { /* giữ tên mặc định */ }
        const msg = name + ' ' + text;
        if (document.hidden) Notify.show('Pipe Traffic', msg, '#/u/' + who); else toast(msg);
      }
      if (fresh.length > 3) toast('Và ' + (fresh.length - 3) + ' thông báo khác');
    }, () => {}));
  };
  watch('follows', ['to', '==', id], 'fol', () => true, 'đã bắt đầu theo dõi bạn');
  watch('friends', ['to', '==', id], 'req', x => x.status === 'pending', 'đã gửi lời mời kết bạn');
  watch('friends', ['from', '==', id], 'acc', x => x.status === 'accepted', 'đã chấp nhận lời mời kết bạn của bạn');
}

/* Chấm đỏ trên nút Chat khi admin vừa trả lời; tin nhắn của người đăng nhập cập nhật ngay (thời gian thực) */
const paintBadge = () => {
  const dm = window.DM ? DM.unread() : 0;
  document.querySelectorAll('[data-chat-open]').forEach(a => a.classList.toggle('has-dot', !!me && (unread > 0 || dm > 0)));
  document.querySelectorAll('.navuser').forEach(a => { a.classList.toggle('so-dot', !!me && socPending > 0); if (socPending > 0) a.dataset.n = socPending > 9 ? '9+' : socPending; else delete a.dataset.n; });
};
const markSeen = () => { if (me) localStorage.setItem('pt_seen_' + me.id, Date.now()); unread = 0; paintBadge(); };
function ensureMsgs() {
  const id = me ? me.id : null;
  if (id === msgFor) return;
  if (msgOff) { msgOff(); msgOff = null; }
  if (reactOff) { reactOff(); reactOff = null; }
  Msgx.setReacts([]);
  msgFor = id; msgs = []; unread = 0; paintBadge();
  if (!id) return;
  let first = true;
  msgOff = Store.listen('messages', { where: ['uid', '==', id] }, ms => {
    if (!first) {   // tin admin mới đến lúc khung chat đang đóng hoặc tab đang ở nền thì báo
      const known = new Set(msgs.map(m => m.id)), fresh = ms.filter(m => m.from === 'admin' && !m.recalled && !known.has(m.id));
      if (fresh.length && !(chatOpen() && chatTab === 'admin' && !document.hidden)) { const m = fresh[fresh.length - 1]; Notify.show('Admin Pipe Traffic', m.text, 'chat'); }
    }
    first = false;
    msgs = ms;
    if (chatOpen() && chatTab === 'admin') { markSeen(); drawChat(); }
    else { const seen = +localStorage.getItem('pt_seen_' + id) || 0; unread = ms.filter(m => m.from === 'admin' && m.ts > seen).length; paintBadge(); }
  }, () => {});
  reactOff = Store.listen('reacts', { where: ['th', '==', id] }, rs => { Msgx.setReacts(rs); if (chatOpen()) drawChat(); }, () => {});
}

function drawChat(busy) {
  const log = $('#chatLog'), form = $('#chatForm'); if (!log || !form) return;
  if (chatTab === 'dm') { DM.show(); document.querySelectorAll('[data-ct]').forEach(b => b.classList.toggle('on', b.dataset.ct === 'dm')); return; }   // tab Mọi người: khung riêng (dm.js)
  DM.hide();
  Chat.header(chatTab, msgs);
  document.querySelectorAll('[data-ct]').forEach(b => b.classList.toggle('on', b.dataset.ct === chatTab));
  const inp = form.t, btn = form.querySelector('button[type=submit]'), stick = !log.children.length || log.scrollHeight - log.scrollTop - log.clientHeight < 80;
  if (chatTab === 'ai') {
    const on = aiOn(); inp.disabled = btn.disabled = !on;
    inp.placeholder = on ? 'Hỏi trợ lý về Pipe Traffic…' : 'Trợ lý sẽ được thêm sau';
    log.innerHTML = (Chat.render(aiHist.map((m, i) => ({ id: 'ai:' + i, who: m.role === 'user' ? 'me' : 'ai', mine: m.role === 'user', ts: m.ts, text: m.text, media: m.media, recalled: m.recalled, list: m.r ? [{ uid: 'me', k: m.r }] : [], uid: 'me', av: Avatar.ai('sm') })))
      || `<div class="pp-empty">${on ? 'Xin chào! Mình là trợ lý ảo của Pipe Traffic. Bạn muốn hỏi gì?<div class="pp-chips">' + ((window.PT_AI.suggest || []).map(q => `<button type="button" class="pp-chip" data-q="${esc(q)}">${esc(q)}</button>`).join('')) + '</div>' : 'Trợ lý sẽ được thêm sau.'}</div>`) + (busy ? Chat.typing(Avatar.ai('sm')) : '');
    log.scrollTop = log.scrollHeight; Chat.paint(log); return;
  }
  if (!me) {
    inp.disabled = btn.disabled = true; inp.placeholder = 'Đăng nhập để nhắn tin cho admin';
    log.innerHTML = '<div class="pp-empty">Đăng nhập để nhắn tin cho admin.<br><a class="pp-btn" href="#/login" data-chat-close>Đăng nhập</a></div>'; return;
  }
  inp.disabled = btn.disabled = false; inp.placeholder = 'Nhắn cho quản trị viên…';
  log.innerHTML = Chat.render(msgs.map(m => ({ id: m.id, who: m.from === 'user' ? 'me' : 'them', mine: m.from === 'user', ts: m.ts, text: m.text, media: m.media, recalled: m.recalled, edited: m.edited, lk: m.lk, list: Msgx.get(m.id), uid: me.id, av: Avatar.admin('sm') }))) || '<div class="pp-empty">Chưa có tin nhắn. Hãy gửi tin đầu tiên.</div>';
  if (stick) log.scrollTop = log.scrollHeight;
  Chat.paint(log);
}
function openChat(tab) {
  const p = $('#chatPop'); if (!p) return;
  if (typeof toggleMobileMenu === 'function') toggleMobileMenu(true);   // mở chat thì đóng menu
  if (window.Search) Search.close();
  if (tab) chatTab = tab;
  if (!chatBound) {
    chatBound = true;
    chatAt = Attach.composer({ form: $('#chatForm'), text: $('#chatForm').t, zone: $('#chatPop') });   // 📎 / kéo thả / Ctrl+V
    $('#chatForm').onsubmit = async e => {
      e.preventDefault(); const inp = e.target.t, btn = e.target.querySelector('button[type=submit]'), has = !!(chatAt && chatAt.has()), lk = +e.target._lk || 0, t = inp.value.trim() || (!has && e.submitter && e.submitter.classList.contains('ms-like') ? '👍' : '');
      e.target._lk = 0;
      if ((!t && !has) || inp.disabled || chatBusy) return;
      if (chatTab === 'ai') {
        let media = []; try { media = has ? await chatAt.build({ local: true }) : []; } catch (x) { toast(x.message); return; }   // chat AI: tệp chỉ hiện tại máy này
        if (chatAt) chatAt.clear(); inp.value = ''; const before = aiHist.slice(); aiHist.push({ ts: Date.now(), role: 'user', text: t || Attach.txt(media), media }); drawChat(true);
        try { aiHist.push({ ts: Date.now(), role: 'ai', text: t ? String(await window.PT_AI.ask(t, before)) + (media.length ? '\n\n(Mình chưa xem hay nghe được tệp đính kèm nên chỉ trả lời dựa trên chữ bạn viết.)' : '') : 'Mình đã nhận tệp của bạn nhưng hiện chưa xem được ảnh, video, tệp hay nghe được tin nhắn thoại. Bạn mô tả bằng chữ giúp mình nhé.' }); }
        catch (x) { aiHist.push({ ts: Date.now(), role: 'ai', text: 'Trợ lý chưa trả lời được: ' + (x.message || x) }); }
        drawChat(); inp.focus();
      } else {
        chatBusy = true; btn.disabled = true;
        try {
          const media = has ? await chatAt.build({ uid: me.id, by: 'user', progress: (i, n) => { btn.innerHTML = '<small class="ms-prog">' + i + '/' + n + '</small>'; } }) : [];
          await Store.put('messages', { uid: me.id, userName: me.name, from: 'user', text: t || Attach.txt(media), ...(media.length ? { media } : {}), ...(lk > 1 && t === '👍' && !media.length ? { lk } : {}), projectId: '', projectName: '' });
          inp.value = ''; if (chatAt) chatAt.clear();
        } catch (x) { toast('Gửi chưa được: ' + x.message); }
        chatBusy = false; btn.disabled = false; if (chatAt) chatAt.sync();
      }
    };
  }
  p.hidden = false; if (chatTab === 'admin') markSeen(); drawChat();
  const log = $('#chatLog'); if (log) log.scrollTop = log.scrollHeight;
  if (!$('#chatForm').t.disabled) setTimeout(() => $('#chatForm').t.focus(), 50);
}
const closeChat = () => { const p = $('#chatPop'); if (p) p.hidden = true; };
const toggleChat = () => { const p = $('#chatPop'); if (p) p.hidden ? openChat() : closeChat(); };

/* --- Popup Liên hệ: nội dung sửa trong admin (tab "Video & Liên hệ"), chưa nhập thì dùng nội dung mẫu --- */
async function openContact() {
  const m = $('#contact-modal'), body = $('#contactBody'); if (!m) return;
  m.hidden = false; body.innerHTML = '<p>Đang tải…</p>';
  let d = null;
  try { d = await Promise.race([siteDoc('contact'), new Promise(ok => setTimeout(() => ok(null), 2500))]); } catch (e) {}
  if (!m.hidden) body.innerHTML = Content.contact(d);
}
const closeContact = () => { const m = $('#contact-modal'); if (m) m.hidden = true; };

/* --- Banner giới thiệu (popup): hiện 1 lần mỗi phiên khi vào trang chủ, tắt bằng ×, nút "Xem các dự án", bấm ra ngoài hoặc Esc.
   Nội dung sửa trong index.html, <template id="tpl-hero">. Hiện không còn tự mở khi vào web (xem cuối file); muốn bật lại thì gọi showWelcome(). --- */
function closeWelcome() { const m = $('#welcome-modal'); if (m) m.hidden = true; }
/* Banner nhiều bước: giới thiệu -> tính năng kỹ thuật -> bảng so sánh hạ tầng. Bấm "Tiếp theo" để xem tiếp; bước nào cũng đóng được. */
const WB_STEPS = ['tpl-hero', 'tpl-hero-features', 'tpl-hero-compare'];
let wbI = 0;
function wbDraw() {
  const m = $('#welcome-modal'), body = $('#welcomeBody'); if (!m || !body) return;
  const last = wbI === WB_STEPS.length - 1, vi = (a, b) => (window.I18N ? I18N.t(a, b) : a);
  body.innerHTML = `<div class="wb-step">${tpl(WB_STEPS[wbI])}</div><div class="wb-nav">
    ${wbI ? '<button type="button" class="wb-btn" data-wb-prev>← Quay lại</button>' : '<button type="button" class="wb-btn" data-welcome-close>Bỏ qua</button>'}
    <span class="wb-dots" aria-hidden="true">${WB_STEPS.map((_, i) => `<i${i === wbI ? ' class="on"' : ''}></i>`).join('')}</span>
    ${last ? '<button type="button" class="wb-btn wb-p" data-welcome-close>Xem các dự án</button>' : '<button type="button" class="wb-btn wb-p" data-wb-next>Tiếp theo →</button>'}</div>`;
  const card = m.querySelector('.wb-card'); if (card) card.classList.toggle('wb-wide', wbI > 0);
  const st = body.querySelector('.wb-step'); if (st) st.scrollTop = 0;
}
function openWelcome(i) {   // mở lại banner ở bước i (dùng cho link #/intro/<bước> và kết quả tìm kiếm)
  const m = $('#welcome-modal'); if (!m) return; wbI = Math.max(0, Math.min(WB_STEPS.length - 1, +i || 0)); wbDraw(); m.hidden = false;
}
function showWelcome() {
  const m = $('#welcome-modal'), body = $('#welcomeBody'); if (!m || !body || !tpl('tpl-hero')) return;
  try { if (sessionStorage.getItem('pt_welcome')) return; sessionStorage.setItem('pt_welcome', '1'); } catch (x) { /* không lưu được thì vẫn hiện */ }
  wbI = 0; wbDraw(); m.hidden = false;
}

document.addEventListener('click', e => {
  if (e.target.closest('[data-welcome-close]') || e.target.id === 'welcome-modal') { closeWelcome(); return; }
  if (e.target.closest('[data-wb-next]')) { wbI = Math.min(WB_STEPS.length - 1, wbI + 1); wbDraw(); return; }
  if (e.target.closest('[data-wb-prev]')) { wbI = Math.max(0, wbI - 1); wbDraw(); return; }
  if (e.target.closest('#welcome-modal a, #welcome-modal [data-chat-open]')) closeWelcome();   // bấm link / nút chat trong banner: đóng banner rồi đi tiếp
  const qb = e.target.closest('[data-q]'); if (qb) { const f = $('#chatForm'); if (f && !f.t.disabled) { f.t.value = qb.dataset.q; f.requestSubmit ? f.requestSubmit() : f.dispatchEvent(new Event('submit', { cancelable: true })); } return; }
  const ct = e.target.closest('[data-ct]'); if (ct) { if (chatAt && chatTab !== ct.dataset.ct) chatAt.clear(); chatTab = ct.dataset.ct; if (chatTab === 'admin') markSeen(); drawChat(); return; }
  if (e.target.closest('[data-chat-open]')) { e.preventDefault(); toggleChat(); return; }
  if (e.target.closest('[data-chat-close]')) { closeChat(); return; }
  if (e.target.closest('[data-contact]')) { e.preventDefault(); openContact(); return; }
  if (e.target.closest('[data-contact-close]') || e.target.id === 'contact-modal') closeContact();
});
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') { closeWelcome(); closeContact(); closeChat(); }
  const wm = $('#welcome-modal'); if (wm && !wm.hidden && !/^(INPUT|TEXTAREA|SELECT)$/.test((e.target || {}).tagName || '')) { if (e.key === 'ArrowRight' && wbI < WB_STEPS.length - 1) { wbI++; wbDraw(); } else if (e.key === 'ArrowLeft' && wbI > 0) { wbI--; wbDraw(); } }
});

/* --- Hồ sơ: đổi avatar. Ảnh cắt vuông, thu nhỏ 160px, lưu vào hồ sơ người dùng (users) và hiện cạnh tin nhắn trong chat --- */
async function setAvatar(get) {
  let url, msg = '';
  try { url = await get(); } catch (x) { const e = $('#pfErr'); if (e) e.textContent = x.message; return; }
  me.avatar = url; Store.setMe(me, true); renderAuth(); if (chatOpen()) drawChat();   // hiện ngay trên máy này
  try {
    const pr = await Store.profile(me.id);
    Social.sync({ avatar: url });
    if (pr) await Store.put('users', { ...pr, avatar: url }); else msg = 'Không tìm thấy hồ sơ trên máy chủ.';
  } catch (x) { msg = 'Đã lưu trên máy này nhưng chưa đồng bộ lên máy chủ (' + (x.message || x.code) + '). Admin cần cập nhật Rules để cho phép đổi avatar.'; }
  profile();
  if (msg) $('#pfErr').textContent = msg; else toast(url ? 'Đã cập nhật avatar' : 'Đã xoá avatar');
}
async function profile() {
  if (!me) { location.hash = '#/login'; return; }
  const v = k => esc(me[k] || '');
  const sel = g => (me.gender === g ? ' selected' : '');
  wrap(`<a href="#/u/${me.id}" class="plink">&larr; Trang cá nhân</a>
  <div class="card narrow pf">
    <div id="pfAv">${Avatar.html(me, 'lg')}</div>
    <h1>${esc(me.name)}</h1><p class="muted">${esc(me.email)}</p>
    <input type="file" id="pfFile" accept="image/*" hidden>
    <div class="row" style="justify-content:center;gap:10px"><button class="btn" id="pfPick">${Avatar.ok(me.avatar) ? 'Đổi avatar' : 'Chọn avatar'}</button>${Avatar.ok(me.avatar) ? '<button class="btn ghost" id="pfDel">Xoá ảnh</button>' : ''}</div>
    <p class="muted pf-note">Ảnh được cắt vuông và thu nhỏ tự động, hiện cạnh tin nhắn của bạn trong khung chat.</p>
    <div class="err" id="pfErr"></div>
    <hr class="pf-hr">
    <form id="pfForm" class="pf-form" autocomplete="off">
      <h3>Thông tin cá nhân</h3>
      <div class="pf-grid">
        <div class="full"><label>Tên hiển thị</label><input name="name" required maxlength="40" value="${v('name')}"></div>
        <div class="full"><label>Giới tính</label><select name="gender"><option${sel('Nam')}>Nam</option><option${sel('Nữ')}>Nữ</option><option${sel('Khác')}>Khác</option></select></div>
        <div class="full"><label>Email (đăng nhập Google, không đổi được)</label><input value="${v('email')}" disabled></div>
      </div>
      <button class="btn pf-save" id="pfSave">Lưu thông tin</button>
      <div class="err" id="pfFormErr"></div>
    </form></div>`);
  $('#pfPick').onclick = () => $('#pfFile').click();
  $('#pfFile').onchange = e => { const f = e.target.files[0]; e.target.value = ''; if (f) setAvatar(() => Media.avatar(f, 160, .82)); };
  if ($('#pfDel')) $('#pfDel').onclick = () => setAvatar(async () => '');

  // Điền sẵn thông tin đầy đủ từ máy chủ (bản lưu trên máy này có thể thiếu một số trường)
  const form = $('#pfForm'); let server = null;
  Store.profile(me.id).then(pr => {
    server = pr; if (!pr || !document.body.contains(form)) return;
    ['name', 'gender'].forEach(k => { const el = form.elements[k]; if (el && pr[k] && !el.dataset.touched && !el.value) el.value = pr[k]; });
  }).catch(() => {});
  form.addEventListener('input', e => { e.target.dataset.touched = 1; });
  form.onsubmit = async e => {
    e.preventDefault(); const err = $('#pfFormErr'), btn = $('#pfSave'); err.textContent = '';
    const f = new FormData(form), d = { name: f.get('name').trim(), gender: f.get('gender') };
    if (!d.name) { err.textContent = 'Tên hiển thị không được để trống.'; return; }
    btn.disabled = true; btn.textContent = 'Đang lưu…';
    try {
      const pr = server || await Store.profile(me.id);
      if (!pr) throw new Error('Không tìm thấy hồ sơ trên máy chủ.');
      await Store.put('users', { ...pr, ...d });
      Social.sync({ name: d.name });
      Object.assign(me, d); Store.setMe(me, true); renderAuth(); if (chatOpen()) drawChat();
      toast('Đã cập nhật thông tin'); profile();
    } catch (x) {
      err.textContent = 'Chưa lưu được: ' + (x.message || x.code) + '. Nếu lỗi là "permission", admin cần cập nhật Firestore Rules để cho phép người dùng sửa hồ sơ của mình.';
      btn.disabled = false; btn.textContent = 'Lưu thông tin';
    }
  };
}

/* --- Điều hướng (hash), mỗi mục trên menu là một TRANG RIÊNG nhưng vẫn là một file SPA ---
   #/  ·  #/p/<id>  ·  #/login  ·  #/profile  ·  #/specs  #/journey  #/problems  #/team  #/video  #/faq  #/comments */
const PAGES = ['specs', 'journey', 'problems', 'team', 'video', 'faq'];   // bỏ 'comments' (đã gộp vào video)
const routes = { '': home, saved, p: project, u: (id, sub) => Social.page(id, { wrap, card: ycard, stats: projStats }, sub), login, profile, privacy, search: id => Search.page(id) };
async function route() {
  const [r, id, sub] = location.hash.replace(/^#\/?/, '').split('/');
  if (r === 'about') { location.replace('#/' + (id || '')); return; }       // link cũ #/about/team -> #/team
  if (r === 'intro') { location.replace('#/'); setTimeout(() => openWelcome(id), 150); return; }   // link #/intro/1 -> về trang chủ và mở banner ở bước đó
  if (r === 'chat') { location.replace('#/'); setTimeout(() => openChat(), 100); return; }   // link cũ #/chat -> về trang chủ và mở popup chat
  if (r === 'comments') { location.replace('#/video'); return; }            // link cũ #/comments -> trang Video
  if (me && me.agreed === false && r !== 'privacy') { location.replace('#/privacy'); return; }   // chưa đồng ý cam kết thì chỉ vào được trang này
  if (r !== 'u') Social.restoreMenu();   // rời trang cá nhân thì trả lại menu của Pipe Traffic
  stopLive(); renderAuth(); if (window.paintSettings) window.paintSettings(); ensureMsgs(); ensureSocial(); DM.sync(); paintBadge(); if (me) Presence.start(me.id); else Presence.stop(); toggleMobileMenu(true);
  setActive(PAGES.includes(r) ? r : (r === '' || r === 'p' ? 'projects' : ''));
  window.scrollTo(0, 0);
  try {
    if (PAGES.includes(r)) {
      app.dataset.view = r;
      // trang video = video bên trái + bình luận bên phải (kiểu YouTube)
      app.innerHTML = r === 'video'
        ? `<div class="pt-20"><section id="video" class="bg-white w-full" data-autotr style="padding:40px 0 28px">${Content.video(null)}</section><div id="cmtVideo" class="px-4" style="padding-bottom:72px"></div></div>`
        : `<div class="pt-20"${['journey', 'team', 'faq'].includes(r) ? ' data-autotr' : ''}>${tpl('tpl-' + r)}</div>`;
      const jobs = [fillContent(r)];
      if (r === 'video') jobs.push(Cmt.mount($('#cmtVideo'), 'video'));
      Promise.allSettled(jobs).then(() => Search.applyFind());   // tìm kiếm: tô từ khoá + cuộn tới đoạn được chọn
    } else {
      app.dataset.view = r || 'home';
      if (r === 'p') app.innerHTML = '<div class="pt-app pt-32"><div class="loading">Đang tải…</div></div>';
      await (routes[r || ''] || home)(id, sub);
      Search.applyFind();
    }
  } catch (e) { wrap('<p class="err">Lỗi tải dữ liệu: ' + esc(e.message) + '</p>'); }
}
app.setAttribute('data-autotr', '');   // chữ chưa có trong từ điển (nội dung người dùng / admin đăng) được dịch tự động khi chọn English
app.innerHTML = '<div class="pt-app pt-32"><div class="loading">Đang tải…</div></div>';
const hideSplash = () => { const s = $('#splash'); if (s) { s.classList.add('off'); setTimeout(() => s.remove(), 500); } };
(async () => {
  try {
    await Store.init(); me = Store.me(); applyLinks(); addEventListener('hashchange', route);
    if (me) Store.profile(me.id).then(pr => { if (me && pr && Avatar.ok(pr.avatar) && pr.avatar !== me.avatar) { me.avatar = pr.avatar; Store.setMe(me, true); renderAuth(); if (chatOpen()) drawChat(); } }).catch(() => {});
    addEventListener('pt-badge', () => paintBadge());
    addEventListener('pt-me', () => { me = Store.me(); renderAuth(); if (chatOpen()) drawChat(); });   // trang cá nhân đổi tên / logo
    if (me) Social.ensureProfile(me);
    Notify.paint(); Notify.watchUpdates();
    await Promise.race([route(), new Promise(r => setTimeout(r, 4000))]);   // chờ tối đa 4 giây rồi mở trang
  } catch (e) { wrap('<p class="err">Trang chưa chạy được: ' + esc(e.message) + '. Nhấn Ctrl+Shift+R; nếu vẫn lỗi hãy báo lại dòng này.</p>'); }
  hideSplash(); askNotify();
  if (!/^#\/(login|privacy)/.test(location.hash) && !(me && me.agreed === false)) setTimeout(showWelcome, 350);   // banner chào nhiều bước: hiện 1 lần mỗi phiên khi vào web
})();


/* ===== v19: nút trên thanh dưới (điện thoại), tự nối lại Firebase, ô chọn bo góc ===== */
(function () {
  // Giao diện tối / ngôn ngữ trên thanh dưới điện thoại
  const paintMb = () => {
    const th = window.I18N && I18N.theme && I18N.theme() === 'dark', lg = window.I18N && I18N.lang && I18N.lang();
    document.querySelectorAll('[data-mb-theme] i').forEach(i => { i.className = 'fa-solid ' + (th ? 'fa-sun' : 'fa-moon'); });
    document.querySelectorAll('[data-mb-lang] b').forEach(b => { b.textContent = String(lg || 'vi').toUpperCase(); });
  };
  document.addEventListener('click', e => {
    if (e.target.closest('[data-mb-theme]')) { I18N.setTheme(I18N.theme() === 'dark' ? 'light' : 'dark'); paintMb(); }
    else if (e.target.closest('[data-mb-lang]')) { I18N.set(I18N.lang() === 'en' ? 'vi' : 'en'); paintMb(); }
  });
  addEventListener('pt-lang', paintMb); paintMb();

  // Điện thoại hay mất mạng lúc mới vào: khi có mạng lại / quay lại tab thì tự kết nối lại Firebase, không cần tải lại trang
  let trying = false;
  const reconnect = async () => {
    if (trying || !Store.wantsFirebase || Store.mode === 'firebase') return;
    trying = true;
    try { if (await Store.retry()) { msgFor = undefined; ensureMsgs(); Notify.watchUpdates(); route(); } } catch (x) { /* thử lại lần sau */ }
    trying = false;
  };
  addEventListener('online', reconnect);
  addEventListener('pageshow', e => { if (e.persisted) reconnect(); });
  document.addEventListener('visibilitychange', () => { if (!document.hidden) reconnect(); });
  setTimeout(reconnect, 3000);
})();

/* --- Ô chọn (select) tự vẽ: danh sách thả xuống bo góc, nối liền với ô phía trên --- */
(function () {
  const d = Object.getOwnPropertyDescriptor(HTMLSelectElement.prototype, 'value');
  if (d && d.set) Object.defineProperty(HTMLSelectElement.prototype, 'value', { configurable: true, get() { return d.get.call(this); }, set(v) { d.set.call(this, v); if (this._psSync) this._psSync(); } });
  const closeAll = except => document.querySelectorAll('.ps.open').forEach(w => { if (w !== except) { w.classList.remove('open'); w.querySelector('.ps-list').hidden = true; w.querySelector('.ps-btn').setAttribute('aria-expanded', 'false'); } });
  function mk(sel) {
    if (sel.dataset.ps || sel.multiple || sel.size > 1 || sel.closest('[data-native]')) return;
    sel.dataset.ps = '1';
    const w = document.createElement('div'), b = document.createElement('button'), l = document.createElement('div');
    w.className = 'ps'; b.type = 'button'; b.className = 'ps-btn'; b.setAttribute('aria-haspopup', 'listbox'); b.setAttribute('aria-expanded', 'false');
    l.className = 'ps-list'; l.setAttribute('role', 'listbox'); l.hidden = true;
    sel.parentNode.insertBefore(w, sel); w.append(sel, b, l);
    sel.classList.add('ps-native'); sel.tabIndex = -1; sel.setAttribute('aria-hidden', 'true');
    const label = () => { const o = sel.options[sel.selectedIndex]; b.innerHTML = '<span></span><i class="fa-solid fa-chevron-down" aria-hidden="true"></i>'; b.firstChild.textContent = o ? o.text : ''; b.disabled = sel.disabled; };
    const fill = () => { l.innerHTML = ''; [...sel.options].forEach((o, i) => { const it = document.createElement('button'); it.type = 'button'; it.setAttribute('role', 'option'); it.dataset.i = i; it.textContent = o.text; it.disabled = o.disabled; if (i === sel.selectedIndex) { it.className = 'on'; it.setAttribute('aria-selected', 'true'); } l.appendChild(it); }); };
    const open = () => { closeAll(w); fill(); label(); l.hidden = false; w.classList.add('open'); b.setAttribute('aria-expanded', 'true'); const on = l.querySelector('.on'); if (on && on.scrollIntoView) on.scrollIntoView({ block: 'nearest' }); };
    b.onclick = () => (l.hidden ? open() : closeAll());
    l.onclick = e => { const it = e.target.closest('[data-i]'); if (!it || it.disabled) return; sel.selectedIndex = +it.dataset.i; sel.dispatchEvent(new Event('input', { bubbles: true })); sel.dispatchEvent(new Event('change', { bubbles: true })); label(); closeAll(); b.focus(); };
    w.addEventListener('keydown', e => { if (e.key === 'Escape') { closeAll(); b.focus(); } else if ((e.key === 'ArrowDown' || e.key === 'ArrowUp') && l.hidden) { e.preventDefault(); open(); } });
    sel.addEventListener('change', label); if (sel.form) sel.form.addEventListener('reset', () => setTimeout(label, 0));
    sel._psSync = label; label();
  }
  document.addEventListener('click', e => { if (!e.target.closest('.ps')) closeAll(); });
  let tm = 0; const scan = () => document.querySelectorAll('#app select').forEach(mk);
  new MutationObserver(() => { clearTimeout(tm); tm = setTimeout(scan, 20); }).observe(document.getElementById('app'), { childList: true, subtree: true });
  scan();
})();


/* ===== v23: bấm avatar -> trang cá nhân người khác (chỉ xem), chấm xanh online, avatar admin ===== */
(function () {
  document.addEventListener('click', e => {
    const av = e.target.closest('.av[data-uid]'); if (!av || e.target.closest('a, button, #chatPop, .pf')) return;
    const id = av.dataset.uid; if (!id) return;
    e.preventDefault(); location.hash = '#/u/' + encodeURIComponent(id);
  });
  let t = 0;
  addEventListener('pt-presence', () => { clearTimeout(t); t = setTimeout(() => { if (typeof chatOpen === 'function' && chatOpen()) drawChat(); }, 900); });   // ai online / offline -> vẽ lại chấm xanh trong khung chat
  siteDoc('admin_profile').then(d => { if (d && Avatar.ok(d.avatar)) { Avatar.adminImg = d.avatar; if (chatOpen()) drawChat(); } }).catch(() => {});
})();
