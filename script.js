/* ===== Tương tác của trang gốc (menu, tab, popup thành viên) =====
   Bọc trong IIFE để KHÔNG khai báo const/let toàn cục → không bao giờ lỗi
   "Identifier '$' has already been declared". Các hàm tiện ích vẫn dùng được
   ở app.js nhờ gán vào window (chỉ gán nếu chưa có). */
(function () {
  const $ = s => document.querySelector(s);
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const toast = m => { const t = $('#toast'); if (!t) return; t.textContent = m; t.classList.add('on'); clearTimeout(toast.t); toast.t = setTimeout(() => t.classList.remove('on'), Math.max(2400, m.length * 70)); };

  // Chia sẻ cho app.js (không ghi đè nếu đã tồn tại)
  // Lưu ý: <div id="toast"> khiến window.toast là một phần tử HTML, nên phải kiểm tra typeof === 'function'
  if (typeof window.$ !== 'function') window.$ = $;
  if (typeof window.esc !== 'function') window.esc = esc;
  if (typeof window.toast !== 'function') window.toast = toast;

  /* --- Menu trượt bên trái --- */
  // Bấm ☰ để mở/đóng. toggleMobileMenu(true) = đóng, toggleMobileMenu(false) = mở.   // <--- SỬA Ở ĐÂY
  function toggleMobileMenu(force) {
    const m = $('#mobile-menu'), i = $('#mobile-menu-icon');
    if (!m || !i) return;
    const open = typeof force === 'boolean' ? !force : !m.classList.contains('open');
    m.classList.toggle('open', open);
    m.setAttribute('aria-hidden', String(!open));
    i.className = open ? 'fa-solid fa-xmark text-xl' : 'fa-solid fa-bars text-xl';
    if (open) { fitSideMenu(); if (typeof closeChat === 'function') closeChat(); if (window.Search) Search.close(); }   // mở menu thì đóng chat + gợi ý tìm kiếm
  }

  // Menu luôn bám đáy thanh trên và kéo dài hết chiều cao cửa sổ (kể cả khi cửa sổ bị kéo dẹt)
  function fitSideMenu() {
    const m = $('#mobile-menu'); if (!m) return;
    const nv = document.querySelector('nav.glass-card');
    m.style.top = (nv ? Math.max(0, nv.getBoundingClientRect().bottom) : 80) + 'px';
    m.style.bottom = '0px';
  }
  window.addEventListener('scroll', fitSideMenu, { passive: true });
  window.addEventListener('resize', fitSideMenu);
  document.addEventListener('keydown', e => { if (e.key === 'Escape') toggleMobileMenu(true); });   // Esc đóng menu
  document.addEventListener('click', e => {                                                         // bấm ra ngoài thì đóng menu
    const m = $('#mobile-menu');
    if (m && m.classList.contains('open') && !e.target.closest('#mobile-menu, #mobile-menu-btn')) toggleMobileMenu(true);
  });

  /* --- Cài đặt trong menu ☰: ngôn ngữ, giao diện, thông báo (dùng lại các nút gốc của i18n.js / app.js) --- */
  function paintSettings() {
    const box = $('#menuSettings'); if (!box) return;
    const en = window.I18N && I18N.lang() === 'en', dark = document.documentElement.getAttribute('data-theme') === 'dark';
    const row = 'class="block w-full text-left py-2 text-slate-700 hover:text-sky-600 font-medium border-b border-slate-100"';
    box.innerHTML = `<div class="mn-h">Cài đặt</div>
      <button type="button" data-set="lang" ${row}><i class="fa-solid fa-globe text-sky-500 mr-2"></i> Ngôn ngữ: ${en ? 'English' : 'Tiếng Việt'}</button>
      <button type="button" data-set="theme" ${row}><i class="fa-solid ${dark ? 'fa-sun' : 'fa-moon'} text-sky-500 mr-2"></i> Giao diện: ${dark ? 'Tối' : 'Sáng'}</button>
      <button type="button" data-notify class="nt-row block w-full text-left py-2 text-slate-700 hover:text-sky-600 font-medium border-b border-slate-100"><i class="fa-regular fa-bell-slash text-slate-400 mr-2"></i><span class="nt-t">Bật thông báo</span></button>`;
    if (typeof window.paintNotify === 'function') window.paintNotify();
  }
  document.addEventListener('click', e => {
    const b = e.target.closest('[data-set]'); if (!b) return;
    const id = b.dataset.set === 'lang' ? 'langBtn' : 'themeBtn', btn = document.getElementById(id);
    if (btn) btn.click();
    setTimeout(paintSettings, 60);
  });
  window.addEventListener('pt-lang', () => setTimeout(paintSettings, 30));
  document.addEventListener('DOMContentLoaded', () => { paintSettings(); setTimeout(paintSettings, 600); });

  /* --- Tab 4.1 – 4.4 (mục Problems) --- */
  function switchTab(name) {
    const on = ['bg-sky-600', 'text-white', 'shadow-lg', 'shadow-sky-600/30'];
    const off = ['bg-white', 'text-slate-600', 'hover:text-sky-600', 'border', 'border-slate-200'];
    ['abstract', 'solution', 'methods', 'conclusions'].forEach(k => {
      const b = $('#tab-btn-' + k), c = $('#tab-' + k), a = k === name;
      if (!b || !c) return;
      c.classList.toggle('hidden', !a);
      b.classList.remove(...(a ? off : on)); b.classList.add(...(a ? on : off));
    });
  }

  /* --- Popup thành viên --- */
  function openMemberModal(name, role, desc) {
    $('#modal-name').textContent = name; $('#modal-role').textContent = role; $('#modal-desc').textContent = desc;
    $('#member-modal').classList.remove('hidden');
  }
  function closeMemberModal() { const m = $('#member-modal'); if (m) m.classList.add('hidden'); }
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeMemberModal(); });
  document.addEventListener('click', e => { if (e.target.id === 'member-modal') closeMemberModal(); });

  /* --- Bình luận chung: lưu ở Firestore, admin duyệt rồi mới hiện --- */
  let rating = 5, commentList = [];
  const AVATAR = ['bg-sky-500', 'bg-indigo-500', 'bg-cyan-500', 'bg-emerald-500', 'bg-amber-500'];
  const EMAIL = /[\w.+-]+@[\w-]+(\.[\w-]+)+/g;                       // luôn ẩn email trên trang công khai
  const hideEmail = s => String(s ?? '').replace(EMAIL, '•••');
  const debugOn = () => sessionStorage.getItem('pt_admin') === '1' || /[?&]debug\b/.test(location.search); // chi tiết kỹ thuật chỉ hiện cho admin

  function setRating(n) {
    rating = n;
    document.querySelectorAll('.star-btn').forEach((s, i) => { s.style.opacity = i < n ? 1 : .25; });
    const t = $('#ratingValueText'); if (t) t.textContent = n + '/5 Sao';
  }
  function toggleIdentityFields() {
    const anon = document.querySelector('input[name="identityMode"]:checked').value === 'anonymous';
    $('#realNameInputs').classList.toggle('hidden', anon);
  }
  function updateCharCount() { $('#charCount').textContent = $('#commentText').value.length + '/500'; }
  function addEmoji(e) {
    const t = $('#commentText'); if (t.value.length + e.length > 500) return;
    t.value += (t.value && !t.value.endsWith(' ') ? ' ' : '') + e + ' '; updateCharCount(); t.focus();
  }

  // Enter = gửi, Shift+Enter = xuống dòng
  document.addEventListener('keydown', e => {
    if (e.target.id !== 'commentText' || e.key !== 'Enter' || e.shiftKey || e.isComposing) return;
    e.preventDefault(); const f = e.target.closest('form'); if (f) f.requestSubmit ? f.requestSubmit() : handleCommentSubmit(e);
  });

  function renderComments() {
    const box = $('#commentsContainer'); if (!box) return;
    const list = [...commentList].reverse();
    $('#commentBadgeCount').textContent = list.length;
    const info = debugOn() ? `<div class="text-[11px] text-slate-500 text-right">Chế độ admin · ${Store.mode === 'firebase' ? 'Firestore' : 'chế độ thử (chỉ lưu trong trình duyệt này)'} · ${list.length} bình luận đã duyệt</div>` : '';
    box.innerHTML = info + (list.map(m => {
      const star = Math.min(5, Math.max(0, +m.rating || 0)), role = /@/.test(m.role || '') ? '' : (m.role || ''), text = hideEmail(m.text);
      const when = new Date(m.ts).toLocaleString('vi-VN', { dateStyle: 'short', timeStyle: 'short' });
      const name = hideEmail(m.name || 'Ẩn danh'), col = AVATAR[[...name].reduce((a, c) => a + c.charCodeAt(0), 0) % AVATAR.length];
      return `<div class="bg-slate-800/90 border border-slate-700/80 rounded-2xl p-5"><div class="flex items-start gap-3">
        <div class="w-10 h-10 rounded-full ${col} text-white font-extrabold flex items-center justify-center shrink-0">${esc(name.trim().charAt(0).toUpperCase() || '?')}</div>
        <div class="min-w-0 flex-1"><div class="flex flex-wrap items-center gap-x-2 gap-y-1"><b class="text-white text-sm">${esc(name)}</b>
        ${role ? `<span class="text-[11px] text-sky-300 bg-sky-500/10 px-2 py-0.5 rounded-full">${esc(role)}</span>` : ''}
        <span class="text-[11px] text-slate-500 sm:ml-auto">${esc(when)}</span></div>
        ${star ? `<div class="text-amber-400 text-xs my-1">${'★'.repeat(star)}${'☆'.repeat(5 - star)}</div>` : ''}
        <p class="text-slate-300 text-sm mt-1 whitespace-pre-wrap break-words">${esc(text)}</p></div></div></div>`;
    }).join('') || '<p class="text-slate-500 text-sm text-center py-8">Chưa có bình luận nào được hiển thị. Hãy là người đầu tiên!</p>');
  }

  // Tên hàm giữ nguyên vì nút "Làm mới" trong index.html đang gọi nó
  async function loadCommentsFromSheet() {
    const box = $('#commentsContainer'); if (!box) return;
    if (!commentList.length) box.innerHTML = '<p class="text-slate-500 text-sm text-center py-8">Đang tải bình luận…</p>';
    try { commentList = await Store.list('comments', { where: ['approved', '==', true] }); }
    catch (e) {
      box.innerHTML = `<div class="text-center py-8"><p class="text-red-300 text-sm">Chưa tải được bình luận lúc này.</p>
        ${debugOn() ? `<p class="text-xs text-slate-400 mt-1">${esc(e.message)}</p>` : ''}
        <button type="button" onclick="loadCommentsFromSheet()" class="mt-3 text-sm text-sky-300 underline">Thử lại</button></div>`;
      return;
    }
    renderComments();
  }

  async function handleCommentSubmit(ev) {
    ev.preventDefault();
    const anon = document.querySelector('input[name="identityMode"]:checked').value === 'anonymous';
    const name = (anon ? 'Ẩn danh' : $('#commenterName').value.trim()).slice(0, 80);
    const role = (anon ? '' : $('#commenterRole').value.trim()).slice(0, 80);
    const text = $('#commentText').value.trim();
    if (!name) return toast('Vui lòng nhập họ tên hoặc chọn Ẩn danh');
    if (text.length < 2) return toast('Hãy nhập nội dung bình luận');
    if (Date.now() - (+localStorage.getItem('pt_last_comment') || 0) < 15000) return toast('Bạn gửi hơi nhanh, đợi vài giây nhé');
    const ta = $('#commentText'); if (ta) ta.disabled = true;
    try {
      // approved:false => chỉ hiện trên web sau khi admin duyệt (Rules cũng bắt buộc điều này)
      await Store.put('comments', { name, role, rating, text: text.slice(0, 700), ts: Date.now(), approved: false });
      localStorage.setItem('pt_last_comment', Date.now());
      $('#commentText').value = ''; updateCharCount();
      toast('Đã gửi! Bình luận sẽ hiện sau khi quản trị viên duyệt.');
    } catch (e) { toast('Gửi chưa được. ' + (debugOn() ? e.message : 'Vui lòng thử lại sau ít phút.')); }
    if (ta) { ta.disabled = false; ta.focus(); }
  }

  /* --- Banner Cookie: nhớ lựa chọn trong localStorage (khoá pt_cookie) --- */   // <--- THÊM MỚI
  (function initCookie() {
    const bar = $('#cookie-bar'); if (!bar) return;
    let saved = null; try { saved = localStorage.getItem('pt_cookie'); } catch (x) { /* không đọc được thì vẫn hiện banner */ }
    if (saved) return;                                       // đã chọn rồi: không hiện lại
    setTimeout(() => { bar.hidden = false; }, 800);          // đợi màn hình chờ tắt rồi mới hiện
    bar.addEventListener('click', e => {
      const b = e.target.closest('[data-cookie]'); if (!b) return;
      try { localStorage.setItem('pt_cookie', b.dataset.cookie); } catch (x) { /* bỏ qua */ }
      bar.hidden = true;
    });
  })();


  /* --- Khung "Kịch bản phân cảnh" của video: giới hạn chiều cao, người dùng bật/tắt và mở rộng/thu hẹp (nhớ lựa chọn ở khoá pt_vs) --- */
  (function initScriptBox() {
    const css = document.createElement('style');
    css.textContent = `
.vs-box .vs-head{display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap}
.vs-box .vs-head h4{margin:0!important}
.vs-ctl{display:flex;gap:8px}
.vs-ctl button{border:1px solid #cbd5e1;background:#fff;color:#0369a1;border-radius:99px;font:inherit;font-size:.8rem;font-weight:700;padding:6px 14px;cursor:pointer}
.vs-ctl button:hover{background:#f0f9ff;border-color:#7dd3fc}
.vs-box .vs-body{max-height:240px;overflow-y:auto;margin-top:16px;padding-right:6px;scrollbar-width:thin;transition:max-height .25s ease}
.vs-box[data-big="1"] .vs-body{max-height:72vh}
.vs-box[data-hidden="1"] .vs-body{display:none}
.vs-box[data-hidden="1"]{padding-top:14px!important;padding-bottom:14px!important}
.vs-box[data-hidden="1"] [data-vs-act="size"]{display:none}
@media(prefers-reduced-motion:reduce){.vs-box .vs-body{transition:none}}`;
    document.head.appendChild(css);
    const save = box => { try { localStorage.setItem('pt_vs', JSON.stringify({ hidden: box.dataset.hidden === '1', big: box.dataset.big === '1' })); } catch (x) { /* bỏ qua */ } };
    // Tên video dùng làm nhãn nút mở/đóng kịch bản: ưu tiên data-vs-title, không có thì lấy tiêu đề gần nhất bên ngoài khung kịch bản
    const vTitle = box => {
      if (box.dataset.vsTitle) return box.dataset.vsTitle;
      let n = box;
      for (let i = 0; i < 6 && n && n.parentElement; i++) {
        n = n.parentElement;
        const h = [...n.querySelectorAll('h1,h2,h3,h4')].find(x => !x.closest('.vs-box,[data-vs]') && x.textContent.trim());
        if (h) return h.textContent.trim().slice(0, 80);
      }
      return '';
    };
    const paintBox = box => {
      const hid = box.dataset.hidden === '1', hd = box.querySelector('[data-vs-act="hide"]'), t = vTitle(box);
      if (hd) { const txt = t || (hid ? 'Hiện kịch bản' : 'Tắt kịch bản'); if (hd.textContent !== txt) hd.textContent = txt; hd.setAttribute('aria-expanded', String(!hid)); }   // chỉ ghi khi đổi, tránh vòng lặp MutationObserver
    };
    const paintAll = () => document.querySelectorAll('.vs-box,[data-vs]').forEach(b => { if (!b._vs) { b._vs = 1; if (!b.hasAttribute('data-vs')) b.setAttribute('data-vs', ''); } paintBox(b); });
    let rafV = 0; new MutationObserver(() => { if (!rafV) rafV = requestAnimationFrame(() => { rafV = 0; paintAll(); }); }).observe(document.body, { childList: true, subtree: true });
    document.addEventListener('DOMContentLoaded', paintAll);
    document.addEventListener('click', e => {
      const b = e.target.closest('[data-vs-act]'); if (!b) return;
      const box = b.closest('[data-vs],.vs-box'); if (!box) return;
      e.preventDefault(); e.stopPropagation();   // tránh <details>/<summary> hoặc liên kết bao ngoài chặn việc mở
      if (b.dataset.vsAct === 'size') box.dataset.big = box.dataset.big === '1' ? '0' : '1';
      else box.dataset.hidden = box.dataset.hidden === '1' ? '0' : '1';
      const big = box.dataset.big === '1', hid = box.dataset.hidden === '1';
      const sz = box.querySelector('[data-vs-act="size"]'), hd = box.querySelector('[data-vs-act="hide"]');
      if (sz) { sz.textContent = big ? 'Thu hẹp' : 'Mở rộng'; sz.setAttribute('aria-expanded', String(big)); }
      paintBox(box);
      save(box);
    });
  })();

  // Các hàm được gọi từ onclick="..." trong HTML phải nằm trên window
  Object.assign(window, { paintSettings, toggleMobileMenu, switchTab, openMemberModal, closeMemberModal, setRating, toggleIdentityFields, updateCharCount, addEmoji, handleCommentSubmit, loadCommentsFromSheet });
})();
