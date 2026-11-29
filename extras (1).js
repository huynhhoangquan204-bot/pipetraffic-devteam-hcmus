/* ===== Tiện ích giao diện =====
   1) Máy tính: rê chuột vào nút ☰ thì menu tự mở, rời đi thì tự đóng; bấm ☰ để "ghim" menu.
   2) Khung "Kịch bản phân cảnh" của video: giới hạn chiều cao (cuộn bên trong), có nút Mở rộng / Thu hẹp và Tắt / Hiện.
      Tự gắn vào mọi khung .yt-vs hiện ra (trang Video, trang riêng của người dùng), không phụ thuộc content.js. Lựa chọn nhớ ở khoá pt_vs. */
(function () {
  'use strict';
  const $ = s => document.querySelector(s);

  /* ---------- 1. Menu ☰ mở khi rê chuột ---------- */
  function hoverMenu() {
    const btn = $('#mobile-menu-btn'), menu = $('#mobile-menu');
    if (!btn || !menu || btn.dataset.hover || !window.matchMedia('(hover:hover) and (pointer:fine)').matches) return;
    btn.dataset.hover = '1';
    let pinned = false, timer = 0, openedAt = 0;
    const isOpen = () => menu.classList.contains('open');
    const open = () => { clearTimeout(timer); if (!isOpen() && typeof window.toggleMobileMenu === 'function') { window.toggleMobileMenu(false); openedAt = Date.now(); } };
    const later = () => { clearTimeout(timer); timer = setTimeout(() => { if (!pinned && isOpen()) window.toggleMobileMenu(true); }, 300); };
    btn.addEventListener('mouseenter', open); btn.addEventListener('mouseleave', later);
    menu.addEventListener('mouseenter', () => clearTimeout(timer)); menu.addEventListener('mouseleave', later);
    // Bấm ngay sau khi rê chuột (menu vừa tự mở) => ghim, không đóng lại; bấm khi đã ghim => đóng
    btn.addEventListener('click', e => {
      if (isOpen() && !pinned) { pinned = true; e.stopImmediatePropagation(); e.preventDefault(); }
      else if (isOpen() && pinned) pinned = false;
      else pinned = true;
    }, true);
    new MutationObserver(() => { if (!isOpen()) pinned = false; }).observe(menu, { attributes: true, attributeFilter: ['class'] });
  }

  /* ---------- 2. Khung kịch bản video ---------- */
  const css = document.createElement('style');
  css.textContent = `
.vs-head{display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap}
.vs-head>*:first-child{margin:0!important}
.vs-ctl{display:flex;gap:8px}
.vs-ctl button{border:1px solid #cbd5e1;background:#fff;color:#0369a1;border-radius:99px;font:inherit;font-size:.8rem;font-weight:700;padding:6px 14px;cursor:pointer}
.vs-ctl button:hover{background:#f0f9ff;border-color:#7dd3fc}
.vs-body{max-height:240px;overflow-y:auto;margin-top:16px;padding-right:6px;scrollbar-width:thin;transition:max-height .25s ease}
[data-vs][data-big="1"] .vs-body{max-height:72vh}
[data-vs][data-hidden="1"] .vs-body{display:none}
[data-vs][data-hidden="1"]{padding-top:14px!important;padding-bottom:14px!important}
[data-vs][data-hidden="1"] [data-vs-act="size"]{display:none}
html[data-theme=dark] .vs-ctl button{background:#1e293b;color:#7dd3fc;border-color:#334155}
@media(prefers-reduced-motion:reduce){.vs-body{transition:none}}`;
  document.head.appendChild(css);

  const state = () => { try { return JSON.parse(localStorage.getItem('pt_vs')) || {}; } catch (x) { return {}; } };
  const save = box => { try { localStorage.setItem('pt_vs', JSON.stringify({ hidden: box.dataset.hidden === '1', big: box.dataset.big === '1' })); } catch (x) { /* bỏ qua */ } };
  const labels = box => {
    const big = box.dataset.big === '1', hid = box.dataset.hidden === '1';
    const sz = box.querySelector('[data-vs-act="size"]'), hd = box.querySelector('[data-vs-act="hide"]');
    if (sz) { sz.textContent = big ? 'Thu hẹp' : 'Mở rộng'; sz.setAttribute('aria-expanded', String(big)); }
    if (hd) { hd.textContent = hid ? 'Hiện kịch bản' : 'Tắt kịch bản'; hd.setAttribute('aria-expanded', String(!hid)); }
  };
  function enhance(box) {
    if (box.dataset.vs !== undefined) return;
    const kids = [...box.children]; if (!kids.length) return;
    const head = document.createElement('div'), body = document.createElement('div'), ctl = document.createElement('div');
    const title = kids.find(k => /^H[1-6]$/.test(k.tagName)) || kids[0];
    head.className = 'vs-head'; body.className = 'vs-body'; ctl.className = 'vs-ctl';
    ctl.innerHTML = '<button type="button" data-vs-act="size"></button><button type="button" data-vs-act="hide"></button>';
    box.insertBefore(head, title); head.appendChild(title); head.appendChild(ctl);
    kids.filter(k => k !== title).forEach(k => body.appendChild(k)); box.appendChild(body);
    const s = state(); box.dataset.vs = ''; box.dataset.hidden = s.hidden ? '1' : '0'; box.dataset.big = s.big ? '1' : '0'; labels(box);
  }
  const scan = root => (root.querySelectorAll ? root : document).querySelectorAll('.yt-vs').forEach(enhance);
  document.addEventListener('click', e => {
    const b = e.target.closest('[data-vs-act]'); if (!b) return;
    const box = b.closest('[data-vs]'); if (!box) return;
    if (b.dataset.vsAct === 'size') box.dataset.big = box.dataset.big === '1' ? '0' : '1';
    else box.dataset.hidden = box.dataset.hidden === '1' ? '0' : '1';
    labels(box); save(box);
  });

  function start() {
    hoverMenu(); scan(document);
    new MutationObserver(ms => { for (const m of ms) for (const n of m.addedNodes) if (n.nodeType === 1) { if (n.classList && n.classList.contains('yt-vs')) enhance(n); else scan(n); } })
      .observe(document.body, { childList: true, subtree: true });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
