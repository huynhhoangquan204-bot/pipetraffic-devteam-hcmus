<!DOCTYPE html>
<html lang="vi">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <meta name="description" content="Pipe Traffic – hệ thống giao thông đường ống từ trường do nhóm sinh viên HCMUS nghiên cứu: theo dõi tiến độ dự án theo tuần, hành trình, thành viên và góp ý.">
    <link rel="preconnect" href="https://www.gstatic.com" crossorigin>
    <link rel="preconnect" href="https://firestore.googleapis.com" crossorigin>
    <link rel="preconnect" href="https://identitytoolkit.googleapis.com" crossorigin>
    <meta name="theme-color" content="#0284c7">
    <link rel="canonical" href="https://huynhhoangquan204-bot.github.io/pipetraffic-devteam-hcmus/">
    <meta property="og:type" content="website">
    <meta property="og:site_name" content="Pipe Traffic – HCMUS">
    <meta property="og:title" content="Pipe Traffic – Hệ thống giao thông đường ống từ trường">
    <meta property="og:description" content="Pipe Traffic – hệ thống giao thông đường ống từ trường do nhóm sinh viên HCMUS nghiên cứu: theo dõi tiến độ dự án theo tuần, hành trình, thành viên và góp ý.">
    <meta property="og:image" content="https://huynhhoangquan204-bot.github.io/pipetraffic-devteam-hcmus/logo.jpg">
    <meta property="og:url" content="https://huynhhoangquan204-bot.github.io/pipetraffic-devteam-hcmus/">
    <meta property="og:locale" content="vi_VN">
    <meta name="twitter:card" content="summary">
    <meta name="twitter:title" content="Pipe Traffic – Hệ thống giao thông đường ống từ trường">
    <meta name="twitter:description" content="Pipe Traffic – hệ thống giao thông đường ống từ trường do nhóm sinh viên HCMUS nghiên cứu: theo dõi tiến độ dự án theo tuần, hành trình, thành viên và góp ý.">
    <meta name="twitter:image" content="https://huynhhoangquan204-bot.github.io/pipetraffic-devteam-hcmus/logo.jpg">
    <title>Pipe Traffic - ĐH Khoa học Tự nhiên (HCMUS)</title>
    <link rel="icon" type="image/jpeg" href="logo.jpg">
    <link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@300;400;500;600;700;800&display=swap" rel="stylesheet">
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">
    <link rel="stylesheet" href="style.css?v=22">
    <script>try{var t=localStorage.getItem('pt_theme')||(matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light');document.documentElement.setAttribute('data-theme',t)}catch(e){}</script>
    <script>
    // Nếu trang không chạy được (thiếu file, lỗi script) thì báo rõ thay vì để trống
    addEventListener('error', function (e) {
        var a = document.getElementById('app'); if (!a || (a.children.length && !a.querySelector('.loading'))) return;
        var sp = document.getElementById('splash'); if (sp) sp.remove(); a.innerHTML = '';
        var t = e.target, msg = (t && t.src) ? 'Không tải được file: ' + t.src.split('/').pop() + ' (kiểm tra file này đã up lên GitHub chưa)' : 'Lỗi: ' + (e.message || 'không rõ') + (e.filename ? ' (' + e.filename.split('/').pop() + ')' : '');
        var p = document.createElement('p'); p.style.cssText = 'padding:140px 20px;text-align:center;color:#b91c1c;font-weight:600'; p.textContent = msg; a.appendChild(p);
    }, true);
    </script>
    <style>
    /* Popup khung chat + popup Liên hệ (không phụ thuộc Tailwind / style.css) */
    .pp-chat{position:fixed;z-index:70;right:16px;bottom:16px;width:380px;max-width:calc(100vw - 16px);height:min(540px,calc(100vh - 120px));display:flex;flex-direction:column;background:#fff;border:1px solid #e2e8f0;border-radius:20px;box-shadow:0 24px 60px rgba(15,23,42,.25);overflow:hidden}
    .pp-chat[hidden],.pp-overlay[hidden]{display:none}
    .pp-head{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:14px 16px;background:linear-gradient(135deg,#0369a1,#0284c7);color:#fff}
    .pp-head b{display:block;font-size:1rem}.pp-head small{opacity:.8;font-size:.75rem}
    .pp-x{width:34px;height:34px;flex-shrink:0;border:0;border-radius:10px;background:rgba(255,255,255,.18);color:#fff;font-size:1.3rem;line-height:1;cursor:pointer}
    .pp-tabs{display:flex;gap:4px;padding:5px;background:#f1f5f9}
    .pp-tabs button{flex:1;padding:9px 0;font:inherit;font-size:.9rem;font-weight:700;color:#64748b;background:none;border:0;border-radius:12px;cursor:pointer}
    .pp-tabs button.on{background:#fff;color:#0284c7;box-shadow:0 1px 3px rgba(15,23,42,.12)}
    .pp-btn{display:inline-block;margin-top:12px;padding:10px 22px;border-radius:99px;background:#0284c7;color:#fff;font-weight:700;text-decoration:none}
    .pp-log{flex:1;overflow:auto;display:flex;flex-direction:column;gap:8px;padding:14px;background:#f8fafc}
    .pp-msg{max-width:82%;padding:9px 14px;border-radius:16px 16px 16px 4px;background:#fff;border:1px solid #e2e8f0;font-size:.92rem;line-height:1.45;color:#1e293b}
    .pp-msg small{display:block;opacity:.65;font-size:.7rem;margin-bottom:2px}
    .pp-msg span{white-space:pre-wrap;word-break:break-word}
    .pp-msg.me{align-self:flex-end;background:#0284c7;border-color:#0284c7;color:#fff;border-radius:16px 16px 4px 16px}
    .pp-msg.ai{background:#ecfeff;border-color:#a5f3fc}
    .pp-row{display:flex;align-items:flex-end;gap:8px;max-width:94%}
    .pp-row.me{align-self:flex-end;flex-direction:row-reverse}
    .pp-row .pp-msg{max-width:none;min-width:0}
    .pp-row .av{width:30px;height:30px;font-size:.8rem}
    .pp-empty{margin:auto;padding:24px;text-align:center;color:#64748b;font-size:.9rem}
    .pp-form{display:flex;gap:8px;padding:10px;border-top:1px solid #e2e8f0;background:#fff}
    .pp-form input{flex:1;min-width:0;font:inherit;font-size:16px;border:1px solid #cbd5e1;border-radius:99px;padding:10px 16px;color:#1e293b;background:#fff}
    .pp-form input:disabled{background:#f1f5f9}
    .pp-form button{font:inherit;font-weight:700;border:0;border-radius:99px;padding:0 18px;background:#0284c7;color:#fff;cursor:pointer}
    .pp-form button:disabled{opacity:.4;cursor:default}
    @media(max-width:640px){.pp-chat{left:8px;right:8px;bottom:8px;width:auto;height:calc(100vh - 100px);height:calc(100dvh - 100px)}}
    .pp-overlay{position:fixed;inset:0;z-index:80;display:flex;align-items:center;justify-content:center;padding:16px;background:rgba(15,23,42,.8);backdrop-filter:blur(4px)}
    .pp-card{position:relative;width:100%;max-width:480px;max-height:calc(100vh - 32px);overflow:auto;background:#fff;border-radius:24px;padding:28px 24px 24px;box-shadow:0 30px 70px rgba(0,0,0,.35);color:#334155}
    .pp-card .pp-x{position:absolute;top:14px;right:14px;background:#f1f5f9;color:#475569}
    .pp-card h3{margin:0 40px 8px 0;font-size:1.35rem;font-weight:800;color:#0f172a}
    .pp-card p{margin:0 0 6px;font-size:.92rem;line-height:1.55;color:#64748b}
    .pp-list{display:flex;flex-direction:column;gap:10px;margin:16px 0 0;padding:0;list-style:none}
    .pp-list li{display:flex;gap:12px;align-items:flex-start;padding:12px 14px;border:1px solid #e2e8f0;border-radius:14px;background:#f8fafc}
    .pp-list i{width:30px;height:30px;flex-shrink:0;display:flex;align-items:center;justify-content:center;border-radius:10px;background:#e0f2fe;color:#0284c7;font-size:.85rem}
    .pp-list small{display:block;font-size:.72rem;font-weight:700;letter-spacing:.04em;text-transform:uppercase;color:#64748b}
    .pp-list a,.pp-list span{font-size:.95rem;font-weight:600;color:#0f172a;word-break:break-word;text-decoration:none}
    .pp-list a{color:#0369a1}.pp-list a:hover{text-decoration:underline}
    .pp-chips{display:flex;flex-wrap:wrap;justify-content:center;gap:8px;margin-top:14px}
    .pp-chip{font:inherit;font-size:.82rem;font-weight:600;padding:8px 12px;border:1px solid #bae6fd;border-radius:99px;background:#f0f9ff;color:#0369a1;cursor:pointer}
    .pp-chip:hover{background:#e0f2fe}
    .pp-note{margin-top:14px;font-size:.82rem;color:#64748b;white-space:pre-wrap}
    /* Banner giới thiệu (popup) */
    .pp-card.wb-card{max-width:440px;padding:0;color:#e2e8f0;background:linear-gradient(145deg,#0b2545 0%,#075985 55%,#4f46e5 100%);border:1px solid rgba(255,255,255,.12)}
    .wb-card .pp-x{z-index:2;background:rgba(255,255,255,.16);color:#fff}
    .wb-card .pp-x:hover{background:rgba(255,255,255,.3)}
    .wb{padding:30px 24px 24px;text-align:center}
    .wb .wb-logo{width:72px;height:72px;border-radius:20px;object-fit:cover;box-shadow:0 0 0 3px rgba(255,255,255,.25)}
    .wb .wb-title{margin:14px 0 8px;font-size:1.45rem;line-height:1.25;font-weight:800;color:#fff}
    .wb .wb-title span{background:linear-gradient(90deg,#38bdf8,#a5b4fc,#f0abfc);-webkit-background-clip:text;background-clip:text;color:transparent}
    .wb .wb-quote{margin:0 0 8px;font-size:.92rem;font-style:italic;font-weight:600;color:#7dd3fc}
    .wb .wb-desc{margin:0 0 18px;font-size:.88rem;line-height:1.55;color:#cbd5e1}
    .wb .wb-actions{display:flex;flex-wrap:wrap;gap:8px;justify-content:center}
    .wb .wb-btn{display:inline-flex;align-items:center;justify-content:center;padding:11px 18px;border:1px solid rgba(255,255,255,.25);border-radius:12px;background:rgba(255,255,255,.1);color:#e2e8f0;font:inherit;font-size:.88rem;font-weight:700;text-decoration:none;cursor:pointer}
    .wb .wb-btn:hover{background:rgba(255,255,255,.2)}
    .wb .wb-btn.wb-p{background:#fff;border-color:#fff;color:#0369a1}
    @media(max-width:480px){.wb .wb-btn{flex:1 1 100%}}
    /* Banner nhiều bước (giới thiệu -> tính năng -> bảng so sánh), có nút Tiếp theo / Quay lại */
    .pp-card.wb-card{transition:max-width .25s ease}
    .pp-card.wb-card.wb-wide{max-width:800px}
    .wb-step{max-height:calc(100vh - 150px);max-height:calc(100dvh - 150px);overflow-y:auto;overflow-x:hidden}
    .wb-step .wb{padding-bottom:6px}
    .wb-sec{padding:28px 24px 6px;text-align:center}
    .wb-sec small{display:block;font-size:.7rem;font-weight:800;letter-spacing:.14em;text-transform:uppercase;color:#7dd3fc}
    .wb-sec h3{margin:6px 0;font-size:1.25rem;line-height:1.3;font-weight:800;color:#fff}
    .wb-sec p{margin:0;font-size:.85rem;line-height:1.5;color:#cbd5e1}
    .wb-fgrid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px;padding:14px 20px 6px}
    .wb-fc{padding:14px;border-radius:16px;background:rgba(255,255,255,.08);border:1px solid rgba(255,255,255,.14)}
    .wb-fi{width:36px;height:36px;margin-bottom:8px;border-radius:12px;display:inline-flex;align-items:center;justify-content:center;background:rgba(255,255,255,.14);color:#7dd3fc}
    .wb-indigo .wb-fi{color:#a5b4fc}.wb-cyan .wb-fi{color:#67e8f9}.wb-emerald .wb-fi{color:#6ee7b7}
    .wb-fc h4{margin:0 0 6px;font-size:.92rem;font-weight:800;color:#fff}
    .wb-fc ul{margin:0;padding:0;list-style:none;display:grid;gap:4px;font-size:.78rem;line-height:1.45;color:#cbd5e1}
    .wb-fc li::before{content:"\2713";margin-right:6px;font-weight:800;color:#4ade80}
    .wb-tw{margin:14px 16px 6px;border:1px solid rgba(255,255,255,.18);border-radius:16px;overflow:hidden;isolation:isolate;-webkit-mask-image:-webkit-radial-gradient(white,black)}
    .wb-ts{overflow-x:auto;border-radius:inherit}
    .wb-tbl{width:100%;min-width:560px;border-collapse:separate;border-spacing:0;text-align:left;font-size:.78rem;line-height:1.45;color:#e2e8f0}
    .wb-tbl th,.wb-tbl td{padding:10px 12px;vertical-align:top;border-top:1px solid rgba(255,255,255,.12)}
    .wb-tbl thead th{border-top:0;background:#0f172a;color:#fff;font-size:.7rem;letter-spacing:.04em;text-transform:uppercase}
    .wb-tbl thead th.wb-pt{background:#0284c7}
    .wb-tbl tbody th{width:26%;font-weight:700;color:#fff}
    .wb-tbl td.wb-pt{background:rgba(14,165,233,.16);color:#e0f2fe;font-weight:600}
    .wb-ok{color:#4ade80;margin-right:4px}.wb-no{color:#f87171;margin-right:4px}.wb-mid{color:#fbbf24;margin-right:4px}
    .wb-nav{display:flex;align-items:center;justify-content:space-between;gap:10px;padding:12px 20px 18px}
    .wb-nav .wb-btn{display:inline-flex;align-items:center;justify-content:center;min-width:110px;padding:10px 16px;border:1px solid rgba(255,255,255,.25);border-radius:12px;background:rgba(255,255,255,.1);color:#fff;font:inherit;font-size:.88rem;font-weight:700;cursor:pointer;text-decoration:none}
    .wb-nav .wb-btn:hover{background:rgba(255,255,255,.2)}
    .wb-nav .wb-btn.wb-p{background:#fff;border-color:#fff;color:#0369a1}
    .wb-dots{display:flex;align-items:center;gap:6px}
    .wb-dots i{width:7px;height:7px;border-radius:99px;background:rgba(255,255,255,.35);transition:.2s}
    .wb-dots i.on{width:20px;background:#fff}
    @media(max-width:560px){.wb-fgrid{grid-template-columns:1fr}.wb-nav .wb-btn{min-width:0;padding:10px 12px}}
        /* ===== BẮT ĐẦU: Nền trắng mặc định ===== */
    body{background-color:#fff}
    #app section[class*="bg-slate-50"],#app section[class*="bg-slate-100"]{background-color:#fff} /* <--- SỬA Ở ĐÂY: các khối xám nhạt thành trắng */

    /* ===== BẮT ĐẦU: Menu trượt bên trái (nằm dưới Navbar, dừng ở mép trên Footer) ===== */
    #mobile-menu.side-drawer{position:fixed;left:0;right:auto;top:80px;bottom:0;width:280px;max-width:85vw;max-height:none;z-index:40;
      background:#fff;border:0;border-right:1px solid #e2e8f0;border-radius:0;box-shadow:4px 0 24px rgba(15,23,42,.08);
      padding:16px 20px;overflow-y:auto;transform:translateX(-100%);visibility:hidden;transition:transform .25s ease,visibility .25s}
    #mobile-menu.side-drawer.open{transform:none;visibility:visible}

    /* ===== BẮT ĐẦU: Banner Cookie ===== */
    .ck-bar{position:fixed;z-index:65;left:16px;bottom:16px;max-width:520px;display:flex;align-items:center;gap:16px;padding:14px 16px;background:#fff;border:1px solid #e2e8f0;border-radius:16px;box-shadow:0 12px 32px rgba(15,23,42,.14);color:#334155;font-size:.85rem;line-height:1.45}
    .ck-bar[hidden]{display:none}
    .ck-bar p{margin:0;flex:1}
    .ck-act{display:flex;gap:8px;flex:none}
    .ck-act button{font:inherit;font-weight:600;font-size:.85rem;padding:8px 16px;border-radius:99px;cursor:pointer}
    .ck-no{background:#fff;color:#475569;border:1px solid #cbd5e1}
    .ck-yes{background:#0284c7;color:#fff;border:1px solid #0284c7}
    @media(max-width:560px){.ck-bar{left:8px;right:8px;bottom:8px;flex-direction:column;align-items:stretch}.ck-act{justify-content:flex-end}}

    /* ===== BẮT ĐẦU: 2 nút CTA ở mục Các dự án ===== */
    .home-cta{display:flex;flex-wrap:wrap;gap:12px;margin:0 0 28px}
    .home-cta .btn{margin-top:0;min-width:190px;text-align:center}
    /* ===== THÊM MỚI: Tiêu đề trang chủ nổi bật ===== */
    .hero-sec{background:radial-gradient(ellipse at 50% 0%,#e0f2fe 0,rgba(224,242,254,0) 70%),#fff}
    .hero-eyebrow{display:inline-block;margin-bottom:14px;padding:6px 14px;border-radius:99px;background:#e0f2fe;color:#0369a1;font-size:.72rem;font-weight:800;letter-spacing:.14em;text-transform:uppercase}
    .hero-title{font-size:clamp(2rem,5.5vw,3.6rem);font-weight:800;line-height:1.12;letter-spacing:-.025em;color:#0f172a;max-width:820px;margin:0 auto}
    .hero-title span{background:linear-gradient(90deg,#0284c7,#6366f1,#d946ef);-webkit-background-clip:text;background-clip:text;color:transparent}
    .hero-bar{width:72px;height:5px;border-radius:99px;margin:22px auto 0;background:linear-gradient(90deg,#0ea5e9,#6366f1,#d946ef)}

    /* ===== THÊM MỚI: Trang Video + Bình luận kiểu YouTube (video trái, bình luận phải) ===== */
    .yt-wrap{display:grid;grid-template-columns:minmax(0,1fr);gap:24px;max-width:1500px;margin:0 auto;padding:24px 16px 60px}
    @media(min-width:1024px){.yt-wrap{grid-template-columns:minmax(0,1fr) 400px;padding:28px 32px 60px;align-items:start}}
    .yt-main #video{padding:0;background:transparent}
    .yt-main #video>div{padding-left:0;padding-right:0}
    .yt-main #video .text-center{text-align:left;margin-left:0}
    .yt-side{display:flex;flex-direction:column;background:#0f172a;color:#fff;border-radius:20px;overflow:hidden}
    @media(min-width:1024px){.yt-side{position:sticky;top:96px;max-height:calc(100vh - 116px)}}
    .yt-comments{display:flex;flex-direction:column;min-height:0;flex:1}
    .yt-ch{display:flex;align-items:center;justify-content:space-between;padding:14px 16px;border-bottom:1px solid #1e293b}
    .yt-ch h3{margin:0;font-size:1rem;font-weight:700;display:flex;align-items:center;gap:8px}
    .yt-ch h3 i{color:#38bdf8}
    .yt-count{font-size:.72rem;font-weight:700;padding:2px 9px;border-radius:99px;background:rgba(14,165,233,.2);color:#7dd3fc}
    .yt-refresh{background:none;border:0;color:#94a3b8;cursor:pointer;font-size:.9rem;padding:6px}
    .yt-refresh:hover{color:#38bdf8}
    .yt-form{display:flex;flex-direction:column;gap:10px;padding:14px 16px;border-bottom:1px solid #1e293b}
    .yt-ident{display:flex;gap:16px;font-size:.8rem;color:#cbd5e1}
    .yt-ident label{display:flex;align-items:center;gap:6px;cursor:pointer}
    .yt-ident input{accent-color:#0ea5e9}
    .yt-two{display:grid;grid-template-columns:1fr 1fr;gap:8px}
    #realNameInputs.hidden{display:none}
    .yt-form input[type=text],.yt-form textarea{width:100%;background:#1e293b;border:1px solid #334155;border-radius:10px;padding:9px 12px;color:#fff;font:inherit;font-size:.85rem}
    .yt-form input::placeholder,.yt-form textarea::placeholder{color:#64748b}
    .yt-form input:focus,.yt-form textarea:focus{outline:0;border-color:#0ea5e9}
    .yt-form textarea{resize:none}
    .yt-stars{display:flex;align-items:center;gap:4px;color:#fbbf24;font-size:1rem}
    .yt-stars span{margin-left:auto;font-size:.75rem;font-weight:700;color:#cbd5e1}
    .yt-foot{display:flex;align-items:center;gap:6px;flex-wrap:wrap}
    .yt-foot .em{background:#1e293b;border:1px solid #334155;border-radius:8px;padding:3px 8px;font-size:.85rem;cursor:pointer;color:#fff}
    .yt-foot .em:hover{border-color:#0ea5e9}
    .yt-foot .cc{margin-left:auto;font-size:.7rem;color:#94a3b8;font-family:ui-monospace,monospace}
    .yt-send{display:inline-flex;align-items:center;gap:8px;border:0;border-radius:99px;padding:8px 18px;background:#0ea5e9;color:#fff;font-weight:700;font-size:.85rem;cursor:pointer}
    .yt-send:hover{background:#38bdf8}
    .yt-list{flex:1;min-height:240px;max-height:560px;overflow-y:auto;padding:14px 16px;display:flex;flex-direction:column;gap:12px}
    @media(min-width:1024px){.yt-list{max-height:none}}

    /* ===== THÊM MỚI: Ảnh minh hoạ trong mục 4.1 - 4.4 ===== */
    .prob-img{width:100%;max-height:300px;object-fit:cover;border-radius:16px;border:1px solid #e2e8f0;margin:4px 0}

    /* ===== THÊM MỚI: Nút X khung chat nằm chính giữa ===== */
    #chatPop .ms-hx{display:inline-flex;align-items:center;justify-content:center;font-size:0}
    #chatPop .ms-hx svg{width:16px;height:16px;display:block}

    /* ===== THÊM MỚI: Nút giao diện tối / ngôn ngữ + giao diện tối ===== */
    .nav-ico{display:inline-flex;align-items:center;justify-content:center;gap:4px;height:40px;min-width:40px;padding:0 10px;border:0;border-radius:10px;background:#f1f5f9;color:#334155;font:inherit;font-size:.8rem;font-weight:700;cursor:pointer}
    .nav-ico:hover{background:#e0f2fe;color:#0284c7}
    .nav-ico.lang b{font-size:.72rem}
    html[data-theme=dark]{color-scheme:dark}
    html[data-theme=dark] body,html[data-theme=dark] #app section[class*="bg-slate-50"],html[data-theme=dark] #app section[class*="bg-slate-100"],html[data-theme=dark] #app section[class*="bg-white"],html[data-theme=dark] .hero-sec{background:#0b1220!important;color:#e2e8f0}
    html[data-theme=dark] .hero-sec{background:radial-gradient(ellipse at 50% 0%,#0c4a6e 0,rgba(12,74,110,0) 70%),#0b1220!important}
    html[data-theme=dark] nav.glass-card,html[data-theme=dark] .glass-card{background:rgba(15,23,42,.92)!important;border-color:#1e293b!important}
    html[data-theme=dark] #mobile-menu.side-drawer,html[data-theme=dark] .pp-chat,html[data-theme=dark] .pp-card,html[data-theme=dark] .ck-bar,html[data-theme=dark] .pp-form,html[data-theme=dark] .pp-form input,html[data-theme=dark] #member-modal>div{background:#111c31;color:#e2e8f0;border-color:#26364f}
    html[data-theme=dark] .pp-log,html[data-theme=dark] .pp-tabs{background:#0b1220}
    html[data-theme=dark] .pp-msg,html[data-theme=dark] .pp-list li{background:#16233b;border-color:#26364f;color:#e2e8f0}
    html[data-theme=dark] .pp-msg.me{background:#0284c7;color:#fff}
    html[data-theme=dark] .pp-card h3,html[data-theme=dark] .pp-list a,html[data-theme=dark] .pp-list span{color:#f1f5f9}
    html[data-theme=dark] .pp-card p,html[data-theme=dark] .pp-note,html[data-theme=dark] .pp-empty{color:#94a3b8}
    html[data-theme=dark] .nav-ico,html[data-theme=dark] .sr-btn,html[data-theme=dark] .pp-card .pp-x,html[data-theme=dark] #mobile-menu-btn{background:#1e293b!important;color:#e2e8f0!important}
    html[data-theme=dark] .ck-no{background:#1e293b;color:#e2e8f0;border-color:#334155}
    html[data-theme=dark] [class*="text-slate-900"],html[data-theme=dark] [class*="text-slate-800"],html[data-theme=dark] .hero-title{color:#f1f5f9!important}
    html[data-theme=dark] [class*="text-slate-700"],html[data-theme=dark] [class*="text-slate-600"]{color:#cbd5e1!important}
    html[data-theme=dark] [class*="text-slate-500"]{color:#94a3b8!important}
    html[data-theme=dark] [class*="bg-white"]:not(.wb-card):not(.pp-chat):not(.pp-card),html[data-theme=dark] [class*="bg-slate-50"],html[data-theme=dark] [class*="bg-slate-100"]{background-color:#111c31!important}
    html[data-theme=dark] [class*="border-slate-"],html[data-theme=dark] .sr-nav,html[data-theme=dark] table,html[data-theme=dark] th,html[data-theme=dark] td{border-color:#26364f!important}
    html[data-theme=dark] input,html[data-theme=dark] textarea,html[data-theme=dark] select{background:#0b1220;color:#e2e8f0;border-color:#334155}
    html[data-theme=dark] .sr-nav input{background:transparent}
    html[data-theme=dark] .hero-eyebrow{background:#0c4a6e;color:#bae6fd}
    html[data-theme=dark] .prob-img{border-color:#26364f}
    </style>
</head>
    <body class="font-sans text-slate-800 bg-white antialiased w-full min-h-screen overflow-x-hidden flex flex-col"> <!-- <--- SỬA Ở ĐÂY: bg-slate-50 -> bg-white -->

    <!-- MÀN HÌNH CHỜ: hiện ngay khi mở web, tự ẩn khi trang đã sẵn sàng -->
    <div id="splash" role="status" aria-label="Đang tải"><img src="logo.jpg" onerror="this.onerror=null;this.src='https://i.postimg.cc/tgyk09xn/logo2.jpg'" alt=""><b>PIPE TRAFFIC</b><div class="ring"></div></div>


    <!-- BẮT ĐẦU: Thanh điều hướng (Navbar) -->
    <nav class="fixed top-0 left-0 right-0 z-50 glass-card border-b border-slate-200/80 shadow-sm w-full">
        <div class="w-full px-4 sm:px-8 lg:px-12">
            <div class="flex justify-between h-20 items-center w-full">
                <!-- Nút ☰ + Logo: nằm bên trái -->  <!-- <--- SỬA Ở ĐÂY -->
                <div class="flex items-center gap-3 shrink-0">
                    <button id="mobile-menu-btn" onclick="toggleMobileMenu()" aria-label="Mở menu" aria-controls="mobile-menu" class="text-slate-700 hover:text-slate-900 focus:outline-none p-2 rounded-lg bg-slate-100">
                        <i id="mobile-menu-icon" class="fa-solid fa-bars text-xl"></i>
                    </button>
                    <a href="#/" class="sr-logo flex items-center gap-3 group shrink-0">
                        <img src="logo.jpg" onerror="this.onerror=null;this.src='https://i.postimg.cc/tgyk09xn/logo2.jpg'" alt="Logo" class="w-11 h-11 rounded-2xl object-cover shadow-md group-hover:scale-105 transition-transform">
                        <div>
                            <span class="text-xl font-extrabold tracking-tight text-slate-900 block leading-none">PIPE TRAFFIC</span>
                            <span class="text-[10px] font-bold text-sky-600 tracking-wider uppercase">Dự Án Nghiên Cứu HCMUS</span>
                        </div>
                    </a>
                </div>
                <form class="sr-nav" data-srform role="search">
                    <input id="srNavInput" type="search" name="q" placeholder="Tìm người dùng hoặc dự án…" autocomplete="off" enterkeyhint="search" maxlength="100" aria-label="Tìm kiếm">
                    <kbd>/</kbd>
                    <button type="submit" class="sr-go-btn" aria-label="Tìm kiếm"><i class="fa-solid fa-magnifying-glass"></i></button>
                </form>
                <div id="authSlot" class="hidden"></div>
                <div class="sr-right flex items-center gap-2">
                    <div id="authTop" class="auth-top"></div>
                    <button type="button" data-chat-open aria-label="Mở khung chat" class="nav-chat w-10 h-10 flex items-center justify-center rounded-lg bg-sky-600 text-white shadow-md shadow-sky-600/30"><i class="fa-solid fa-comment-dots"></i><span class="nav-chat-t">Chat</span></button>
                    <!-- (đã chuyển nút ☰ sang bên trái) -->  <!-- <--- SỬA Ở ĐÂY -->
                </div>
            </div>
        </div>
    </nav>
    <!-- KẾT THÚC: Navbar -->

    <!-- BẮT ĐẦU: Menu trượt bên trái (đặt NGOÀI <nav> để bám đúng vị trí) -->  <!-- <--- THÊM MỚI -->
    <aside id="mobile-menu" class="side-drawer space-y-3" aria-hidden="true">
        <a href="#/" onclick="toggleMobileMenu(true)" class="block py-2 text-slate-700 hover:text-sky-600 font-medium border-b border-slate-100"><i class="fa-solid fa-folder-open text-sky-500 mr-2"></i> Dự Án</a>
        <button type="button" data-contact onclick="toggleMobileMenu(true)" class="block w-full text-left py-2 text-slate-700 hover:text-sky-600 font-medium border-b border-slate-100"><i class="fa-solid fa-address-book text-sky-500 mr-2"></i> Liên Hệ</button>
        <div class="mn-h">Bạn</div>
        <a href="#/saved" onclick="toggleMobileMenu(true)" class="block py-2 text-slate-700 hover:text-sky-600 font-medium border-b border-slate-100"><i class="fa-solid fa-bookmark text-sky-500 mr-2"></i> Trang đánh dấu</a>
        <div id="menuSettings"></div>
        <div id="authSlotM"></div>
    </aside>
    <!-- KẾT THÚC: Menu trượt bên trái -->

    <main id="app" class="flex-1"></main>

    <!-- FOOTER -->
    <footer class="shrink-0 bg-slate-950 text-slate-400 py-12 border-t border-slate-800 w-full">
        <div class="w-full px-4 sm:px-8 lg:px-16">
            <div class="flex flex-col md:flex-row justify-between items-center gap-6">
                <div class="flex items-center gap-3">
                    <div class="w-10 h-10 rounded-xl bg-sky-600 flex items-center justify-center text-white text-base font-extrabold overflow-hidden">
                        <img src="logo.jpg" onerror="this.onerror=null;this.src='https://i.postimg.cc/tgyk09xn/logo2.jpg'" alt="logo-PT-HCMUS" class="w-full h-full object-cover">
                    </div>
                    <div>
                        <span class="font-extrabold text-white text-base block leading-none">Pipe Traffic - HCMUS</span>
                        <span class="text-[10px] text-slate-500">Trường Đại học Khoa học Tự nhiên TP.HCM</span>
                    </div>
                </div>
                <p class="text-xs text-slate-500 text-center">
                    &copy; 2026 Pipe Traffic Team. Tất cả quyền được bảo lưu. &middot; <a href="#" data-contact class="hover:text-sky-400 underline whitespace-nowrap">Liên hệ</a> &middot; <a href="admin.html" class="hover:text-sky-400 underline whitespace-nowrap">Quản trị</a>
                </p>
                <div class="flex gap-4 text-slate-400">
                    <a id="lnkGh" hidden aria-label="GitHub" class="hover:text-sky-400"><i class="fa-brands fa-github text-lg"></i></a>
                    <a id="lnkFb" hidden aria-label="Facebook" class="hover:text-sky-400"><i class="fa-brands fa-facebook text-lg"></i></a>
                    <a id="lnkYt" hidden aria-label="YouTube" class="hover:text-sky-400"><i class="fa-brands fa-youtube text-lg"></i></a>
                </div>
            </div>
        </div>
    </footer>

    
    <!-- THANH DƯỚI (chỉ điện thoại): Chat · Thông báo · Tài khoản · Giao diện · Ngôn ngữ — thay cho footer -->
    <nav id="mobbar" class="mobbar" aria-label="Thanh công cụ">
        <button type="button" data-chat-open class="mb-i" aria-label="Mở khung chat"><i class="fa-solid fa-comment-dots"></i><span>Chat</span></button>
        <button type="button" id="mbNotify" data-notify class="mb-i" aria-label="Thông báo"><i class="fa-regular fa-bell-slash"></i><span>Thông báo</span></button>
        <a id="mbAuth" class="mb-i" href="#/login" aria-label="Tài khoản"><i class="fa-solid fa-user"></i><span>Đăng nhập</span></a>
        <button type="button" data-mb-theme class="mb-i" aria-label="Giao diện sáng / tối"><i class="fa-solid fa-moon"></i><span>Giao diện</span></button>
        <button type="button" data-mb-lang class="mb-i" aria-label="Ngôn ngữ"><b>VI</b><span>Ngôn ngữ</span></button>
    </nav>

    <!-- MEMBER DETAILS MODAL -->
    <div id="member-modal" class="fixed inset-0 z-50 hidden bg-slate-900/85 backdrop-blur-sm flex items-center justify-center p-4">
        <div class="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl space-y-4">
            <div class="flex justify-between items-center pb-3 border-b border-slate-100">
                <div>
                    <h3 id="modal-name" class="font-extrabold text-lg text-slate-900">Thành Viên</h3>
                    <p id="modal-role" class="text-xs font-bold text-sky-600 mt-0.5">Vai trò</p>
                </div>
                <button onclick="closeMemberModal()" class="text-slate-400 hover:text-slate-600 p-2">
                    <i class="fa-solid fa-xmark text-xl"></i>
                </button>
            </div>
            <p id="modal-desc" class="text-slate-600 text-sm leading-relaxed"></p>
            <div class="pt-2 text-right">
                <button onclick="closeMemberModal()" class="px-5 py-2.5 rounded-xl bg-slate-900 text-white font-bold text-xs shadow-md">Đóng</button>
            </div>
        </div>
    </div>

    <!-- KHUNG CHAT CHUNG (popup): mở bằng nút Chat cạnh menu -->
    <div id="chatPop" class="pp-chat" hidden role="dialog" aria-label="Khung chat">
        <div class="ms-head"><div class="ms-hav" id="chatHav"></div><div class="ms-htx"><b id="chatName">Admin Pipe Traffic</b><small id="chatSub"></small></div><button type="button" class="ms-hx" data-chat-close aria-label="Đóng khung chat"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" fill="none"/></svg></button></div>
        <div class="pp-tabs"><button type="button" data-ct="admin">Admin</button><button type="button" data-ct="ai">Trợ lý</button><button type="button" data-ct="dm">Mọi người</button></div>
        <div class="pp-log ms-log" id="chatLog"></div>
        <form class="pp-form" id="chatForm"><input name="t" maxlength="1000" autocomplete="off" placeholder="Nhập tin nhắn…"><button type="submit">Gửi</button></form>
    </div>

    <!-- BANNER GIỚI THIỆU (popup, hiện 1 lần mỗi phiên): nội dung sửa ở <template id="tpl-hero"> -->
    <div id="welcome-modal" class="pp-overlay" hidden>
        <div class="pp-card wb-card" role="dialog" aria-label="Giới thiệu Pipe Traffic">
            <button type="button" class="pp-x" data-welcome-close aria-label="Đóng">&times;</button>
            <div id="welcomeBody"></div>
        </div>
    </div>

    <!-- POPUP LIÊN HỆ: nội dung sửa trong admin → tab "Video & Liên hệ" -->
    <div id="contact-modal" class="pp-overlay" hidden>
        <div class="pp-card" role="dialog" aria-label="Liên hệ">
            <button type="button" class="pp-x" data-contact-close aria-label="Đóng">&times;</button>
            <div id="contactBody"></div>
        </div>
    </div>
    <!-- BẮT ĐẦU: Banner Cookie -->  <!-- <--- THÊM MỚI -->
    <div id="cookie-bar" class="ck-bar" role="dialog" aria-label="Thông báo cookie" hidden>
        <p>Website dùng bộ nhớ trình duyệt (cookie) để ghi nhớ đăng nhập và cải thiện trải nghiệm.</p>
        <div class="ck-act">
            <button type="button" class="ck-no" data-cookie="declined">Từ chối</button>
            <button type="button" class="ck-yes" data-cookie="accepted">Chấp nhận</button>
        </div>
    </div>
    <!-- KẾT THÚC: Banner Cookie -->

    <div id="toast" class="toast" role="status"></div>

    <!-- NỘI DUNG GỐC: sửa chữ/ảnh/link ở các khối <template> bên dưới -->
    <template id="tpl-hero">
    <div class="wb">
        <img class="wb-logo" src="logo.jpg" alt="Logo Pipe Traffic" onerror="this.onerror=null;this.src='https://i.postimg.cc/tgyk09xn/logo2.jpg'">
        <h2 class="wb-title">Pipe Traffic – Giao thông <span>đường ống từ trường</span></h2>
        <p class="wb-quote">"Kết nối không giới hạn – Giải pháp giao thông xanh và thông minh cho tương lai."</p>
        <p class="wb-desc">Dự án nghiên cứu của sinh viên HCMUS về hệ thống di chuyển và vận chuyển bằng đường ống từ tính, giúp giảm ùn tắc và chi phí hạ tầng đô thị.</p>
</div>
    </template>

        <template id="tpl-hero-features">
    <div class="wb-sec"><small>Đặc Điểm Kỹ Thuật</small><h3>Tính Năng & Tiện Ích Nổi Bật</h3><p>Sự đổi mới toàn diện trong phương thức di chuyển đô thị thế hệ mới.</p></div>
    <div class="wb-fgrid">
<div class="wb-fc wb-sky"><span class="wb-fi"><i class="fa-solid fa-magnet"></i></span><h4>Đệm Từ Trường Maglev</h4><ul><li>Lực đẩy từ tính không ma sát</li><li>Di chuyển cực nhanh và êm ái</li><li>Tối ưu tuổi thọ thiết bị</li></ul></div>
<div class="wb-fc wb-indigo"><span class="wb-fi"><i class="fa-solid fa-house-laptop"></i></span><h4>Kết Nối Tận Hộ Gia Đình</h4><ul><li>Lắp đặt linh hoạt tận cửa nhà</li><li>Kết nối trực tiếp tòa nhà cao tầng</li><li>Loại bỏ thời gian chờ đợi trạm bến</li></ul></div>
<div class="wb-fc wb-cyan"><span class="wb-fi"><i class="fa-solid fa-microchip"></i></span><h4>AI Điều Hướng Khẩn Cấp</h4><ul><li>Tự đo khoảng cách an toàn thời gian thực</li><li>Giải phóng làn cho xe cấp cứu, cứu hỏa</li><li>Điều phối luồng cabin liên tục không tắc</li></ul></div>
<div class="wb-fc wb-emerald"><span class="wb-fi"><i class="fa-solid fa-leaf"></i></span><h4>Môi Trường & Đô Thị Xanh</h4><ul><li>Không phát thải khí Carbon</li><li>Giảm thiểu tối đa tiếng ồn đô thị</li><li>Tiết kiệm diện tích giải phóng mặt bằng</li></ul></div>
    </div>
    </template>

    <template id="tpl-hero-compare">
    <div class="wb-sec"><small>Đánh Giá Hạ Tầng</small><h3>Bảng So Sánh Pipe Traffic & Dự Án Metro Truyền Thống</h3><p>Phân tích chi tiết ưu thế vượt trội của hệ thống đường ống từ trường trong đô thị nén.</p></div>
    <div class="wb-tw"><div class="wb-ts"><table class="wb-tbl"><thead><tr><th>Tiêu Chí Đánh Giá</th><th class="wb-pt">Pipe Traffic (Đề Xuất Dự Án)</th><th>Dự Án Metro Đô Thị Truyền Thống</th></tr></thead>
<tbody>
<tr><th scope="row">Khả năng kết nối tận nhà</th><td class="wb-pt"><i class="fa-solid fa-check wb-ok"></i> Trực tiếp tại cổng hộ gia đình / tòa nhà</td><td><i class="fa-solid fa-xmark wb-no"></i> Chỉ đi qua các ga lớn trung tâm cố định</td></tr>
<tr><th scope="row">Diện tích & Không gian chiếm dụng</th><td class="wb-pt"><i class="fa-solid fa-check wb-ok"></i> Nhỏ gọn, lắp đường ống treo/ngầm đa tầng</td><td><i class="fa-solid fa-xmark wb-no"></i> Cực lớn, đòi hỏi hành lang an toàn đường sắt riêng</td></tr>
<tr><th scope="row">Chi phí đền bù mặt bằng</th><td class="wb-pt"><i class="fa-solid fa-check wb-ok"></i> Tiết kiệm tối đa nhờ thiết kế mô-đun hóa</td><td><i class="fa-solid fa-xmark wb-no"></i> Chi phí giải tỏa đền bù vô cùng đắt đỏ</td></tr>
<tr><th scope="row">Tính linh hoạt & AI Khẩn cấp</th><td class="wb-pt"><i class="fa-solid fa-check wb-ok"></i> AI tự động chuyển làn & ưu tiên cứu hộ</td><td><i class="fa-solid fa-minus wb-mid"></i> Tuyến cố định, khó giải phóng làn tức thì</td></tr>
<tr><th scope="row">Tốc độ điều phối & Vận hành</th><td class="wb-pt"><i class="fa-solid fa-check wb-ok"></i> Vận hành liên tục, không ma sát, cực êm</td><td><i class="fa-solid fa-check wb-ok"></i> Chạy theo giờ cố định, tần suất hạn chế</td></tr>
</tbody></table></div></div>
    </template>

    <template id="tpl-specs">
<section class="py-20 bg-white w-full">
        <div class="w-full px-4 sm:px-8 lg:px-16">
            <div class="text-center max-w-4xl mx-auto mb-16">
                <h2 class="text-xs font-bold uppercase tracking-widest text-sky-600 mb-2">Quy Trình Hoạt Động</h2>
                <p class="text-3xl sm:text-4xl font-extrabold text-slate-900">Hướng Dẫn Sử Dụng Pipe Traffic Trong 3 Bước</p>
            </div>

            <div class="grid grid-cols-1 md:grid-cols-3 gap-10 w-full">
                <div class="text-center p-8 rounded-3xl bg-slate-50 border border-slate-100 shadow-sm relative z-10 hover:border-sky-300 transition-all">
                    <div class="w-20 h-20 mx-auto rounded-3xl bg-sky-600 text-white font-extrabold text-3xl flex items-center justify-center shadow-lg shadow-sky-600/30 mb-8">
                        1
                    </div>
                    <h3 class="text-2xl font-bold text-slate-900 mb-4">Đặt Chuyến & Chọn Điểm Đến</h3>
                    <p class="text-slate-600 text-base leading-relaxed">Người dùng chọn hành trình trên Ứng dụng Pipe Traffic. Cabin trượt từ trường tự động di chuyển đến trạm đường ống tại nhà bạn.</p>
                </div>

                <div class="text-center p-8 rounded-3xl bg-slate-50 border border-slate-100 shadow-sm relative z-10 hover:border-indigo-300 transition-all">
                    <div class="w-20 h-20 mx-auto rounded-3xl bg-indigo-600 text-white font-extrabold text-3xl flex items-center justify-center shadow-lg shadow-indigo-600/30 mb-8">
                        2
                    </div>
                    <h3 class="text-2xl font-bold text-slate-900 mb-4">Vào Cabin & Khởi Hành</h3>
                    <p class="text-slate-600 text-base leading-relaxed">Bước vào cabin trượt tại cổng kết nối. Động cơ từ tính tăng tốc êm ái vào mạng lưới ống trượt đa tầng kết nối các khu vực.</p>
                </div>

                <div class="text-center p-8 rounded-3xl bg-slate-50 border border-slate-100 shadow-sm relative z-10 hover:border-emerald-300 transition-all">
                    <div class="w-20 h-20 mx-auto rounded-3xl bg-emerald-600 text-white font-extrabold text-3xl flex items-center justify-center shadow-lg shadow-emerald-600/30 mb-8">
                        3
                    </div>
                    <h3 class="text-2xl font-bold text-slate-900 mb-4">Tự Động Đến Nơi An Toàn</h3>
                    <p class="text-slate-600 text-base leading-relaxed">AI liên tục tính toán khoảng cách an toàn, đưa cabin cập bến chính xác tại điểm đến target mà không lo kẹt xe.</p>
                </div>
            </div>
        </div>
    </section>
    </template>

    <template id="tpl-journey">
<section id="journey" class="py-20 bg-slate-900 text-white relative w-full">
        <div class="w-full px-4 sm:px-8 lg:px-16">
            <div class="text-center max-w-4xl mx-auto mb-16">
                <h2 class="text-xs font-bold uppercase tracking-widest text-sky-400 mb-2">Nhật Ký Thực Hiện</h2>
                <p class="text-3xl sm:text-4xl font-extrabold">Nhật Ký Hành Trình (Journey Timeline)</p>
                <p class="text-slate-400 mt-2">Tiến trình triển khai dự án theo từng tuần của nhóm nghiên cứu Pipe Traffic HCMUS</p>
            </div>

            <div id="journeyList" class="max-w-6xl mx-auto relative timeline-line">
                <div class="mb-12 relative z-10 flex flex-col md:flex-row items-center">
                    <div class="flex items-center justify-start md:justify-end w-full md:w-1/2 md:pr-12 mb-4 md:mb-0">
                        <div class="bg-slate-800/90 p-8 rounded-3xl border border-slate-700 shadow-xl w-full text-left backdrop-blur-md">
                            <div class="inline-block px-3.5 py-1 rounded-full bg-sky-500/20 text-sky-300 text-xs font-bold mb-3">
                                Tuần 1
                            </div>
                            <h3 class="text-2xl font-bold text-white mb-3">Khởi Tạo & Định Hình Dự Án</h3>
                            <ul class="text-sm text-slate-300 space-y-2.5">
                                <li class="flex items-start gap-2.5"><i class="fa-solid fa-check text-sky-400 mt-1"></i> Họp nhóm phân công vai trò, thành lập <strong>Hợp đồng nhóm</strong>.</li>
                                <li class="flex items-start gap-2.5"><i class="fa-solid fa-check text-sky-400 mt-1"></i> Thống nhất quy tắc làm việc và kênh giao tiếp chung.</li>
                                <li class="flex items-start gap-2.5"><i class="fa-solid fa-check text-sky-400 mt-1"></i> <strong>Nguyễn Giàu</strong> đảm nhận thiết kế Logo nhóm.</li>
                                <li class="flex items-start gap-2.5"><i class="fa-solid fa-check text-sky-400 mt-1"></i> Brainstorming ý tưởng giải pháp giao thông đường ống từ trường.</li>
                            </ul>
                        </div>
                    </div>
                    <div class="w-14 h-14 rounded-full bg-sky-500 text-white font-extrabold text-base flex items-center justify-center border-4 border-slate-900 shrink-0 shadow-lg shadow-sky-500/50 my-2 md:my-0">
                        T1
                    </div>
                    <div class="w-full md:w-1/2 md:pl-12"></div>
                </div>

                <div class="mb-12 relative z-10 flex flex-col md:flex-row items-center">
                    <div class="w-full md:w-1/2 md:pr-12"></div>
                    <div class="w-14 h-14 rounded-full bg-indigo-500 text-white font-extrabold text-base flex items-center justify-center border-4 border-slate-900 shrink-0 shadow-lg shadow-indigo-500/50 my-2 md:my-0">
                        T2
                    </div>
                    <div class="flex items-center justify-start w-full md:w-1/2 md:pl-12 mt-4 md:mt-0">
                        <div class="bg-slate-800/90 p-8 rounded-3xl border border-slate-700 shadow-xl w-full text-left backdrop-blur-md">
                            <div class="inline-block px-3.5 py-1 rounded-full bg-indigo-500/20 text-indigo-300 text-xs font-bold mb-3">
                                Tuần 2
                            </div>
                            <h3 class="text-2xl font-bold text-white mb-3">Nghiên Cứu & Thiết Kế Giải Pháp</h3>
                            <ul class="text-sm text-slate-300 space-y-2.5">
                                <li class="flex items-start gap-2.5"><i class="fa-solid fa-check text-indigo-400 mt-1"></i> Phân tích bài toán giao thông urban/không gian hẹp đô thị.</li>
                                <li class="flex items-start gap-2.5"><i class="fa-solid fa-check text-indigo-400 mt-1"></i> Hoàn thiện cấu trúc nội dung 4 phần: <strong>Abstract, Solution, Methods, Conclusions</strong>.</li>
                                <li class="flex items-start gap-2.5"><i class="fa-solid fa-check text-indigo-400 mt-1"></i> Phác thảo sơ đồ đường ống nhiều tầng và tích hợp AI điều hướng.</li>
                                <li class="flex items-start gap-2.5"><i class="fa-solid fa-check text-indigo-400 mt-1"></i> Thu thập tư liệu và lên kịch bản kịch tính dựng Video giới thiệu.</li>
                            </ul>
                        </div>
                    </div>
                </div>

                <div class="relative z-10 flex flex-col md:flex-row items-center">
                    <div class="flex items-center justify-start md:justify-end w-full md:w-1/2 md:pr-12 mb-4 md:mb-0">
                        <div class="bg-slate-800/90 p-8 rounded-3xl border border-slate-700 shadow-xl w-full text-left backdrop-blur-md">
                            <div class="inline-block px-3.5 py-1 rounded-full bg-emerald-500/20 text-emerald-300 text-xs font-bold mb-3">
                                Tuần 3
                            </div>
                            <h3 class="text-2xl font-bold text-white mb-3">Xây Dựng Website & Dựng Video</h3>
                            <ul class="text-sm text-slate-300 space-y-2.5">
                                <li class="flex items-start gap-2.5"><i class="fa-solid fa-check text-emerald-400 mt-1"></i> Tạo và hoàn thiện cấu trúc Website nhóm mã nguồn chuẩn trên nền tảng Web.</li>
                                <li class="flex items-start gap-2.5"><i class="fa-solid fa-check text-emerald-400 mt-1"></i> Dựng và edit hoàn chỉnh Video demo / giới thiệu dự án.</li>
                                <li class="flex items-start gap-2.5"><i class="fa-solid fa-check text-emerald-400 mt-1"></i> Kiểm thử tính năng, rà soát toàn bộ nội dung và chuẩn bị báo cáo hoàn thành.</li>
                            </ul>
                        </div>
                    </div>
                    <div class="w-14 h-14 rounded-full bg-emerald-500 text-white font-extrabold text-base flex items-center justify-center border-4 border-slate-900 shrink-0 shadow-lg shadow-emerald-500/50 my-2 md:my-0">
                        T3
                    </div>
                    <div class="w-full md:w-1/2 md:pl-12"></div>
                </div>
            </div>
        </div>
    </section>
    </template>

    <template id="tpl-problems">
<section id="problems" class="py-20 bg-slate-50 w-full">
        <div class="w-full px-4 sm:px-8 lg:px-16">
            <div class="text-center max-w-4xl mx-auto mb-12">
                <h2 class="text-xs font-bold uppercase tracking-widest text-sky-600 mb-2">Nội Dung Chuyên Môn</h2>
                <p class="text-3xl sm:text-4xl font-extrabold text-slate-900">Bài Toán & Giải Pháp (Problems)</p>
            </div>

            <div class="flex flex-wrap justify-center gap-3 mb-10 w-full">
                <button onclick="switchTab('abstract')" id="tab-btn-abstract" class="tab-btn px-8 py-3.5 rounded-2xl font-bold text-sm transition-all bg-sky-600 text-white shadow-lg shadow-sky-600/30">4.1 Abstract</button>
                <button onclick="switchTab('solution')" id="tab-btn-solution" class="tab-btn px-8 py-3.5 rounded-2xl font-bold text-sm transition-all bg-white text-slate-600 hover:text-sky-600 border border-slate-200">4.2 Solution</button>
                <button onclick="switchTab('methods')" id="tab-btn-methods" class="tab-btn px-8 py-3.5 rounded-2xl font-bold text-sm transition-all bg-white text-slate-600 hover:text-sky-600 border border-slate-200">4.3 Methods</button>
                <button onclick="switchTab('conclusions')" id="tab-btn-conclusions" class="tab-btn px-8 py-3.5 rounded-2xl font-bold text-sm transition-all bg-white text-slate-600 hover:text-sky-600 border border-slate-200">4.4 Conclusions</button>
            </div>

            <div class="w-full bg-white border border-slate-200 rounded-3xl p-8 sm:p-12 shadow-sm min-h-[300px]">
                <div id="tab-abstract" class="tab-content space-y-6">
                    <div class="flex items-center gap-3 text-sky-600 text-xl font-extrabold border-b border-slate-100 pb-4">
                        <i class="fa-solid fa-file-contract"></i> 4.1 Tóm Tắt Đề Tài (Abstract)
                        <img class="prob-img" src="https://tl.cdnchinhphu.vn/thumb_w/640/344445545208135680/2025/10/22/kh18-17368227506021819235685-27-0-443-665-crop-17368227538791951693190-1761100786782774834379.jpg" alt="Ùn tắc giao thông đô thị" loading="lazy" referrerpolicy="no-referrer"> <!-- <--- THÊM MỚI -->
                    </div>
                    <p class="text-slate-700 text-lg leading-relaxed">
                        Hiện nay, các đô thị lớn phải đối mặt với tình trạng tắc nghẽn giao thông nghiêm trọng và quỹ đất hạ tầng vô cùng hạn hẹp. <strong class="text-slate-900">Pipe Traffic</strong> là đề xuất về một hệ thống phương tiện giao thông chạy bằng <strong class="text-sky-600">từ trường (magnetic levitation/propulsion)</strong> được lắp đặt trực tiếp tại các hộ gia đình và tòa nhà.
                    </p>
                    <p class="text-slate-600 text-base leading-relaxed">
                        Hệ thống giúp di chuyển nhanh chóng, an toàn, không phát thải và tối ưu hóa diện tích không gian đô thị nén.
                    </p>
                </div>

                <div id="tab-solution" class="tab-content hidden space-y-6">
                    <div class="flex items-center gap-3 text-indigo-600 text-xl font-extrabold border-b border-slate-100 pb-4">
                        <i class="fa-solid fa-lightbulb"></i> 4.2 Giải Pháp Đột Phá (Solution)
                        <img class="prob-img" src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTkGyMbgU01HLqeLc8JRWQBZSd58RckbHaA4jBJwkO4GO5N39ezLiKOSw0&amp;s=10" alt="Giải pháp giao thông" loading="lazy" referrerpolicy="no-referrer"> <!-- <--- THÊM MỚI -->
                    </div>
                    <ul class="space-y-4 text-slate-700 text-base">
                        <li class="flex items-start gap-4">
                            <i class="fa-solid fa-circle-check text-sky-500 text-xl mt-1"></i>
                            <span><strong class="text-slate-900">Cấu trúc ống trượt đa tầng:</strong> Đường ống trượt chạy bằng lực từ tính được chia thành nhiều tầng riêng biệt, kết nối linh hoạt từ nhà này sang nhà khác hoặc từ hộ gia đình đến các trục chính đô thị.</span>
                        </li>
                        <li class="flex items-start gap-4">
                            <i class="fa-solid fa-circle-check text-sky-500 text-xl mt-1"></i>
                            <span><strong class="text-slate-900">Tối ưu không gian hẹp & Chi phí:</strong> Không tốn diện tích giải phóng mặt bằng hay chi phí xây dựng đường ray/đường nhựa truyền thống đắt đỏ.</span>
                        </li>
                        <li class="flex items-start gap-4">
                            <i class="fa-solid fa-circle-check text-sky-500 text-xl mt-1"></i>
                            <span><strong class="text-slate-900">Tích hợp Trí tuệ nhân tạo (AI):</strong> Tự động tính toán khoảng cách an toàn, điều phối luồng xe chạy liên tục. Đồng thời tự động ưu tiên làn đường và giải phóng lộ trình trong trường hợp khẩn cấp (cấp cứu, cứu hỏa, lực lượng chức năng).</span>
                        </li>
                    </ul>
                </div>

                <div id="tab-methods" class="tab-content hidden space-y-6">
                    <div class="flex items-center gap-3 text-emerald-600 text-xl font-extrabold border-b border-slate-100 pb-4">
                        <i class="fa-solid fa-gears"></i> 4.3 Phương Pháp Triển Khai (Methods)
                        <img class="prob-img" src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQZLN4aJUzL_2e8C8SOT_rY0l9oXtQZ8YBAOmBFXw98Fcw2q99pjHWSornq&amp;s=10" alt="Phương pháp triển khai" loading="lazy" referrerpolicy="no-referrer"> <!-- <--- THÊM MỚI -->
                    </div>
                    <ul class="space-y-4 text-slate-700 text-base">
                        <li class="flex items-start gap-4">
                            <i class="fa-solid fa-shield-halved text-emerald-500 text-xl mt-1"></i>
                            <span><strong class="text-slate-900">Quy hoạch & Xây dựng:</strong> Tiến hành đào và thi công hệ thống đường ống ngầm/trên cao dưới sự giám sát và cấp phép của <strong>Bộ Xây dựng</strong> và các cơ quan quản lý giao thông.</span>
                        </li>
                        <li class="flex items-start gap-4">
                            <i class="fa-solid fa-piggy-bank text-emerald-500 text-xl mt-1"></i>
                            <span><strong class="text-slate-900">Tiết kiệm chi phí:</strong> Sử dụng vật liệu mô-đun hóa hiện đại, sản xuất hàng loạt giúp giảm giá thành lắp đặt.</span>
                        </li>
                        <li class="flex items-start gap-4">
                            <i class="fa-solid fa-triangle-exclamation text-emerald-500 text-xl mt-1"></i>
                            <span><strong class="text-slate-900">An toàn & Luật định:</strong> Tuân thủ chặt chẽ các nguyên tắc và quy chuẩn an toàn giao thông hiện hành, tích hợp hệ thống hãm từ tính khẩn cấp và cảm biến đa điểm.</span>
                        </li>
                    </ul>
                </div>

                <div id="tab-conclusions" class="tab-content hidden space-y-6">
                    <div class="flex items-center gap-3 text-cyan-600 text-xl font-extrabold border-b border-slate-100 pb-4">
                        <i class="fa-solid fa-flag-checkered"></i> 4.4 Kết Luận (Conclusions)
                        <img class="prob-img" src="https://img.magnific.com/hinh-chup-mien-phi/cac-toa-nha-trung-tam-thanh-pho-los-angeles-vao-ban-dem_649448-298.jpg?semt=ais_hybrid&amp;w=740&amp;q=80" alt="Đô thị về đêm" loading="lazy" referrerpolicy="no-referrer"> <!-- <--- THÊM MỚI -->
                    </div>
                    <p class="text-slate-700 text-lg leading-relaxed">
                        Dự án <strong class="text-slate-900">Pipe Traffic</strong> đem đến một góc nhìn đột phá cho tương lai hạ tầng giao thông đô thị.
                    </p>
                    <p class="text-slate-600 text-base leading-relaxed">
                        Việc ứng dụng công nghệ từ trường kết hợp cùng AI quản lý luồng chạy không chỉ giải quyết triệt để bài toán kẹt xe và diện tích đô thị hẹp, mà còn tạo ra phương thức di chuyển xanh, bền vững và tiết kiệm tối đa chi phí xây dựng cho xã hội.
                    </p>
                </div>
            </div>
        </div>
    </section>
    </template>

    <template id="tpl-team">
<section id="team" class="py-20 bg-white w-full">
        <div class="w-full px-4 sm:px-8 lg:px-16">
            <div class="text-center max-w-4xl mx-auto mb-16">
                <h2 class="text-xs font-bold uppercase tracking-widest text-sky-600 mb-2">Đội Ngũ Phát Triển</h2>
                <p class="text-3xl font-extrabold text-slate-900">Thành Viên Nhóm & Hợp Đồng Quy Tắc</p>
                <p class="text-slate-600 mt-2">Đại học Khoa học Tự nhiên - ĐHQG TP.HCM (HCMUS)</p>
            </div>

            <div id="teamGrid" class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6 mb-16 w-full">
                <div class="bg-slate-50 rounded-2xl p-6 border border-slate-200 text-center hover:shadow-xl transition-all group flex flex-col justify-between">
                    <div>
                        <img src="https://i.postimg.cc/qqd6Sfps/Anh-Giau.jpg" alt="Nguyễn Giàu" class="w-20 h-20 mx-auto rounded-full object-cover mb-4 shadow-md group-hover:scale-105 transition-transform border-2 border-sky-400">
                        <h3 class="font-bold text-slate-900 text-base">Nguyễn Giàu</h3>
                        <p class="text-xs font-semibold text-sky-600 mt-1">Design Lead & Graphic</p>
                        <p class="text-[11px] text-slate-500 mt-2 line-clamp-2">Thiết kế Logo nhóm, làm mind map, thuyết trình mind map.</p>
                    </div>
                    <button onclick="openMemberModal('Nguyễn Giàu', 'Design Lead & Graphic Specialist', 'Thiết kế Logo nhóm, nhận diện thương hiệu, chịu trách nhiệm thiết kế giao diện đồ họa cho dự án Pipe Traffic.')" class="mt-4 text-xs font-bold text-sky-600 hover:underline flex items-center justify-center gap-1 mx-auto">
                        Chi tiết <i class="fa-solid fa-arrow-right text-[10px]"></i>
                    </button>
                </div>

                <div class="bg-slate-50 rounded-2xl p-6 border border-slate-200 text-center hover:shadow-xl transition-all group flex flex-col justify-between">
                    <div>
                        <img src="https://i.postimg.cc/x1sHCF3s/Hoang-Quan.jpg" alt="Huỳnh Hoàng Quân" class="w-20 h-20 mx-auto rounded-full object-cover mb-4 shadow-md group-hover:scale-105 transition-transform border-2 border-indigo-400">
                        <h3 class="font-bold text-slate-900 text-base">Huỳnh Hoàng Quân</h3>
                        <p class="text-xs font-semibold text-indigo-600 mt-1">Technical & Web Dev</p>
                        <p class="text-[11px] text-slate-500 mt-2 line-clamp-2">Cấu hình & dựng cấu trúc Website, làm mind map.</p>
                    </div>
                    <button onclick="openMemberModal('Huỳnh Hoàng Quân', 'Technical & Web Developer', 'Cấu hình và dựng cấu trúc Website nhóm, tích hợp các nội dung công nghệ và tương tác.')" class="mt-4 text-xs font-bold text-indigo-600 hover:underline flex items-center justify-center gap-1 mx-auto">
                        Chi tiết <i class="fa-solid fa-arrow-right text-[10px]"></i>
                    </button>
                </div>

                <div class="bg-slate-50 rounded-2xl p-6 border border-slate-200 text-center hover:shadow-xl transition-all group flex flex-col justify-between">
                    <div>
                        <img src="https://i.postimg.cc/h4x9rsKh/Khanh.jpg" alt="Gia Khánh" class="w-20 h-20 mx-auto rounded-full object-cover mb-4 shadow-md group-hover:scale-105 transition-transform border-2 border-cyan-400">
                        <h3 class="font-bold text-slate-900 text-base">Gia Khánh</h3>
                        <p class="text-xs font-semibold text-cyan-600 mt-1">Research & Content</p>
                        <p class="text-[11px] text-slate-500 mt-2 line-clamp-2">Chủ ý tưởng Pipe Traffic, làm mind map, phát triển dự án.</p>
                    </div>
                    <button onclick="openMemberModal('Gia Khánh', 'Research & Content Specialist', 'Thu thập tài liệu chuyên môn, biên soạn nội dung 4 phần: Abstract, Solution, Methods và Conclusions.')" class="mt-4 text-xs font-bold text-cyan-600 hover:underline flex items-center justify-center gap-1 mx-auto">
                        Chi tiết <i class="fa-solid fa-arrow-right text-[10px]"></i>
                    </button>
                </div>

                <div class="bg-slate-50 rounded-2xl p-6 border border-slate-200 text-center hover:shadow-xl transition-all group flex flex-col justify-between">
                    <div>
                        <img src="https://i.postimg.cc/x8rLQJ32/Thuy-Lam.jpg" alt="Thùy Lâm" class="w-20 h-20 mx-auto rounded-full object-cover mb-4 shadow-md group-hover:scale-105 transition-transform border-2 border-rose-400">
                        <h3 class="font-bold text-slate-900 text-base">Thùy Lâm</h3>
                        <p class="text-xs font-semibold text-rose-600 mt-1">Media & Video Producer</p>
                        <p class="text-[11px] text-slate-500 mt-2 line-clamp-2">Biên bản họp, dựng video demo và hậu kỳ truyền thông, mind map.</p>
                    </div>
                    <button onclick="openMemberModal('Thùy Lâm', 'Media & Video Producer', 'Lên kịch bản chi tiết phân cảnh, dựng video demo và thực hiện công tác hậu kỳ nội dung truyền thông dự án.')" class="mt-4 text-xs font-bold text-rose-600 hover:underline flex items-center justify-center gap-1 mx-auto">
                        Chi tiết <i class="fa-solid fa-arrow-right text-[10px]"></i>
                    </button>
                </div>

                <div class="bg-slate-50 rounded-2xl p-6 border border-slate-200 text-center hover:shadow-xl transition-all group flex flex-col justify-between">
                    <div>
                        <img src="https://i.postimg.cc/TPCbKNqv/Trong-Phuc.png" alt="Trọng Phúc" class="w-20 h-20 mx-auto rounded-full object-cover mb-4 shadow-md group-hover:scale-105 transition-transform border-2 border-emerald-400">
                        <h3 class="font-bold text-slate-900 text-base">Trọng Phúc</h3>
                        <p class="text-xs font-semibold text-emerald-600 mt-1">Project Manager</p>
                        <p class="text-[11px] text-slate-500 mt-2 line-clamp-2">Điều phối tiến độ, Hợp đồng nhóm, Quy tắc & tổng hợp tài liệu.</p>
                    </div>
                    <button onclick="openMemberModal('Trọng Phúc', 'Project Manager & Documentation', 'Điều phối tiến độ công việc, xây dựng Hợp đồng thành lập nhóm, Quy tắc giao tiếp và tổng hợp toàn bộ tài liệu dự án.')" class="mt-4 text-xs font-bold text-emerald-600 hover:underline flex items-center justify-center gap-1 mx-auto">
                        Chi tiết <i class="fa-solid fa-arrow-right text-[10px]"></i>
                    </button>
                </div>
            </div>

            <div class="bg-slate-900 text-white rounded-3xl p-8 sm:p-12 shadow-2xl space-y-8 w-full">
                <div class="border-b border-slate-800 pb-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div>
                        <h3 class="text-2xl font-extrabold text-white">3.2 Hợp Đồng Thành Lập, Quy Tắc & Kế Hoạch Giao Tiếp Nhóm</h3>
                        <p class="text-slate-400 text-sm mt-1">Cam kết làm việc chuyên nghiệp của sinh viên Trường Đại học Khoa học Tự nhiên.</p>
                    </div>
                    <span class="px-4 py-2 rounded-xl bg-sky-500/20 text-sky-400 border border-sky-500/30 text-xs font-bold self-start md:self-auto">HCMUS Pipe Traffic Charter</span>
                </div>

                <div class="grid grid-cols-1 lg:grid-cols-3 gap-8 w-full">
                    <div class="bg-slate-800/80 p-6 rounded-2xl border border-slate-700/80 space-y-3">
                        <div class="flex items-center gap-2 text-sky-400 font-bold text-sm uppercase tracking-wider">
                            <i class="fa-solid fa-file-contract text-base"></i> A. Hợp Đồng Thành Lập Nhóm
                        </div>
                        <ul class="text-xs text-slate-300 space-y-2">
                            <li><strong>Tên dự án:</strong> Pipe Traffic - HCMUS</li>
                            <li><strong>Mục tiêu chung:</strong> Hoàn thành xuất sắc bài tập nhóm, xây dựng nguyên mẫu ý tưởng dự án thực tế, đúng thời hạn 100%.</li>
                            <li class="pt-1"><strong>Cam kết thành viên:</strong></li>
                            <li class="pl-2 flex items-start gap-1.5"><i class="fa-solid fa-circle text-[6px] text-sky-400 mt-1.5"></i> Tham gia đầy đủ các buổi họp online & offline.</li>
                            <li class="pl-2 flex items-start gap-1.5"><i class="fa-solid fa-circle text-[6px] text-sky-400 mt-1.5"></i> Tôn trọng ý kiến đóng góp, thảo luận tinh thần xây dựng.</li>
                            <li class="pl-2 flex items-start gap-1.5"><i class="fa-solid fa-circle text-[6px] text-sky-400 mt-1.5"></i> Đảm bảo chất lượng công việc đúng cam kết deadline.</li>
                        </ul>
                    </div>

                    <div class="bg-slate-800/80 p-6 rounded-2xl border border-slate-700/80 space-y-3">
                        <div class="flex items-center gap-2 text-indigo-400 font-bold text-sm uppercase tracking-wider">
                            <i class="fa-solid fa-gavel text-base"></i> B. Quy Tắc Làm Việc Nhóm
                        </div>
                        <ol class="text-xs text-slate-300 space-y-2 list-decimal pl-4">
                            <li><strong>Đúng hạn (Punctuality):</strong> Nộp sản phẩm trước deadline ít nhất 6 tiếng để kiểm tra chéo.</li>
                            <li><strong>Minh bạch (Transparency):</strong> Khó khăn phát sinh phải thông báo ngay lên kênh chung trong vòng 12 tiếng.</li>
                            <li><strong>Đóng góp tích cực:</strong> Mỗi thành viên bắt buộc đưa ra ít nhất 1 ý kiến đóng góp trong mỗi buổi họp.</li>
                            <li><strong>Thẩm quyền quyết định:</strong> Đa số bỏ phiếu; trường hợp hòa, Project Manager ra quyết định cuối cùng.</li>
                        </ol>
                    </div>

                    <div class="bg-slate-800/80 p-6 rounded-2xl border border-slate-700/80 space-y-3">
                        <div class="flex items-center gap-2 text-emerald-400 font-bold text-sm uppercase tracking-wider">
                            <i class="fa-solid fa-comments text-base"></i> C. Kế Hoạch Giao Tiếp
                        </div>
                        <ul class="text-xs text-slate-300 space-y-2">
                            <li><strong>Kênh trao đổi chính:</strong> Zalo / Discord Group (Nhắn tin hàng ngày, thông báo gấp).</li>
                            <li><strong>Quản lý tài liệu & Task:</strong> Google Drive (Lưu trữ), Trello / Notion (Theo dõi tiến độ).</li>
                            <li class="pt-1"><strong>Lịch họp định kỳ:</strong></li>
                            <li class="pl-2 flex items-start gap-1.5"><i class="fa-solid fa-clock text-emerald-400 mt-1"></i> <em>Check-in Online:</em> 21:00 Thứ Tư hàng tuần (30 phút).</li>
                            <li class="pl-2 flex items-start gap-1.5"><i class="fa-solid fa-clock text-emerald-400 mt-1"></i> <em>Họp Tổng kết:</em> 14:00 Chủ Nhật hàng tuần.</li>
                        </ul>
                    </div>
                </div>
            </div>
        </div>
    </section>
    </template>

        <template id="tpl-comments">
<section id="comments" class="yt-comments"> <!-- <--- SỬA Ở ĐÂY: viết lại gọn cho cột bên phải -->
    <div class="yt-ch">
        <h3><i class="fa-solid fa-comments"></i> Bình luận <span id="commentBadgeCount" class="yt-count">0</span></h3>
        <button type="button" onclick="loadCommentsFromSheet()" class="yt-refresh" aria-label="Làm mới bình luận" title="Làm mới"><i class="fa-solid fa-rotate"></i></button>
    </div>

    <form id="commentForm" onsubmit="handleCommentSubmit(event)" class="yt-form">
        <div class="yt-ident">
            <label><input type="radio" name="identityMode" value="real" checked onchange="toggleIdentityFields()"> Tên thật</label>
            <label><input type="radio" name="identityMode" value="anonymous" onchange="toggleIdentityFields()"> Ẩn danh</label>
        </div>
        <div id="realNameInputs" class="yt-two">
            <input type="text" id="commenterName" placeholder="Họ & tên *">
            <input type="text" id="commenterRole" placeholder="Vai trò (tuỳ chọn)">
        </div>
        <div class="yt-stars">
            <i class="fa-solid fa-star star-btn" onclick="setRating(1)"></i>
            <i class="fa-solid fa-star star-btn" onclick="setRating(2)"></i>
            <i class="fa-solid fa-star star-btn" onclick="setRating(3)"></i>
            <i class="fa-solid fa-star star-btn" onclick="setRating(4)"></i>
            <i class="fa-solid fa-star star-btn" onclick="setRating(5)"></i>
            <span id="ratingValueText">5/5 Sao</span>
        </div>
        <textarea id="commentText" rows="3" maxlength="500" oninput="updateCharCount()" placeholder="Viết bình luận hoặc góp ý cho Pipe Traffic..."></textarea>
        <div class="yt-foot">
            <button type="button" class="em" onclick="addEmoji('🚀')">🚀</button>
            <button type="button" class="em" onclick="addEmoji('💡')">💡</button>
            <button type="button" class="em" onclick="addEmoji('👏')">👏</button>
            <button type="button" class="em" onclick="addEmoji('❓')">❓</button>
            <span id="charCount" class="cc">0/500</span>
            
        </div>
    </form>

    <div id="commentsContainer" class="yt-list custom-scrollbar"><!-- bình luận hiện ở đây (JS tự điền) --></div>
</section>
    </template>

    <template id="tpl-faq">
<section id="faq" class="py-20 bg-white w-full">
        <div class="w-full px-4 sm:px-8 lg:px-16">
            <div class="text-center max-w-4xl mx-auto mb-16">
                <h2 class="text-xs font-bold uppercase tracking-widest text-sky-600 mb-2">Đánh Giá & Giải Đáp</h2>
                <p class="text-3xl font-extrabold text-slate-900">Review Chuyên Gia & Câu Hỏi Thường Gặp</p>
            </div>

            <div id="reviewList" class="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16 w-full">
                <div class="p-8 rounded-3xl bg-slate-50 border border-slate-200">
                    <div class="flex text-amber-400 gap-1 text-base mb-4">
                        <i class="fa-solid fa-star"></i><i class="fa-solid fa-star"></i><i class="fa-solid fa-star"></i><i class="fa-solid fa-star"></i><i class="fa-solid fa-star"></i>
                    </div>
                    <p class="text-slate-700 text-sm sm:text-base leading-relaxed mb-6">"Ý tưởng lắp đặt đường ống trượt từ trường tận hộ gia đình mang tính tiên phong rất cao cho không gian hẹp đô thị."</p>
                    <div class="font-bold text-slate-900 text-base">TS. Nguyễn Gia Khánh</div>
                    <p class="text-xs text-slate-500">Chuyên gia Quy hoạch Hạ tầng</p>
                </div>

                <div class="p-8 rounded-3xl bg-slate-50 border border-slate-200">
                    <div class="flex text-amber-400 gap-1 text-base mb-4">
                        <i class="fa-solid fa-star"></i><i class="fa-solid fa-star"></i><i class="fa-solid fa-star"></i><i class="fa-solid fa-star"></i><i class="fa-solid fa-star"></i>
                    </div>
                    <p class="text-slate-700 text-sm sm:text-base leading-relaxed mb-6">"Việc kết hợp AI điều hướng khẩn cấp giúp loại bỏ hoàn toàn hiện tượng ùn tắc và đảm bảo an toàn tuyệt đối."</p>
                    <div class="font-bold text-slate-900 text-base">Trọng Phúc</div>
                    <p class="text-xs text-slate-500">Kỹ sư Giao thông Đô thị</p>
                </div>

                <div class="p-8 rounded-3xl bg-slate-50 border border-slate-200">
                    <div class="flex text-amber-400 gap-1 text-base mb-4">
                        <i class="fa-solid fa-star"></i><i class="fa-solid fa-star"></i><i class="fa-solid fa-star"></i><i class="fa-solid fa-star"></i><i class="fa-solid fa-star"></i>
                    </div>
                    <p class="text-slate-700 text-sm sm:text-base leading-relaxed mb-6">"Tiết kiệm chi phí đền bù giải phóng mặt bằng so với dự án Metro truyền thống là điểm cộng lớn nhất."</p>
                    <div class="font-bold text-slate-900 text-base">Lê Hoàng Nam</div>
                    <p class="text-xs text-slate-500">Đại diện Quỹ Đầu Tư Công Nghệ</p>
                </div>
            </div>

            <div id="faqList" class="w-full max-w-5xl mx-auto space-y-4">
                <div class="bg-slate-50 rounded-2xl border border-slate-200 p-6">
                    <h3 class="font-bold text-slate-900 text-lg mb-2">1. Hệ thống đường ống trượt từ trường hoạt động như thế nào tại nhà?</h3>
                    <p class="text-slate-600 text-sm sm:text-base leading-relaxed">Đường ống trượt từ tính được lắp đặt mô-đun hóa nối trực tiếp tới cổng hộ gia đình hoặc tầng kỹ thuật tòa nhà. Cabin di chuyển nhờ lực đẩy đệm từ không ma sát.</p>
                </div>
                <div class="bg-slate-50 rounded-2xl border border-slate-200 p-6">
                    <h3 class="font-bold text-slate-900 text-lg mb-2">2. Thuật toán AI xử lý tình huống khẩn cấp ra sao?</h3>
                    <p class="text-slate-600 text-sm sm:text-base leading-relaxed">AI liên tục đo khoảng cách an toàn thời gian thực giữa các cabin. Khi có tín hiệu ưu tiên (cấp cứu, cứu hỏa), AI tự động di chuyển các cabin thường sang tầng ống phụ để mở lộ trình trống ngay lập tức.</p>
                </div>
                <div class="bg-slate-50 rounded-2xl border border-slate-200 p-6">
                    <h3 class="font-bold text-slate-900 text-lg mb-2">3. Dự án tuân thủ theo cơ quan quản lý nào?</h3>
                    <p class="text-slate-600 text-sm sm:text-base leading-relaxed">Toàn bộ phương pháp triển khai thi công đường ống ngầm/trên cao đều được thiết kế tuân thủ nghiêm ngặt theo các quy chuẩn an toàn do <strong>Bộ Xây dựng</strong> cấp phép.</p>
                </div>
            </div>
        </div>
    </section>
    </template>

    <template id="tpl-comments">
<section id="comments" class="py-20 bg-slate-900 text-white w-full border-t border-slate-800">
        <div class="w-full px-4 sm:px-8 lg:px-16">
            <div class="text-center max-w-4xl mx-auto mb-14">
                <div class="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-500/20 text-cyan-300 text-xs font-bold uppercase tracking-wider mb-3">
                    <i class="fa-solid fa-comments"></i> Tương Tác Cùng Nhóm Nghiên Cứu
                </div>
                <h2 class="text-3xl sm:text-4xl font-extrabold text-white">Góp Ý & Bình Luận Cho Dự Án Pipe Traffic</h2>
                <p class="text-slate-400 mt-2">Mọi nhận xét của bạn sẽ đóng góp quan trọng cho sự phát triển của giải pháp giao thông đường ống.</p>
            </div>

            <div class="grid grid-cols-1 lg:grid-cols-12 gap-10 w-full items-start">
                <div class="lg:col-span-5 bg-slate-800/90 border border-slate-700/80 rounded-3xl p-6 sm:p-8 shadow-2xl backdrop-blur-xl space-y-6">
                    <div class="flex items-center justify-between border-b border-slate-700 pb-4">
                        <h3 class="text-xl font-bold text-white flex items-center gap-2">
                            <i class="fa-solid fa-pen-to-square text-sky-400"></i> Bảng Đóng Góp Ý Kiến
                        </h3>
                        <span class="text-xs text-slate-400 font-mono">Công khai / Ẩn danh</span>
                    </div>

                    <form id="commentForm" onsubmit="handleCommentSubmit(event)" class="space-y-5">
                        <div>
                            <label class="block text-xs font-bold uppercase text-slate-400 tracking-wider mb-2">Chế độ danh tính</label>
                            <div class="grid grid-cols-2 gap-3">
                                <label class="flex items-center justify-center gap-2 p-3 rounded-xl border border-slate-700 bg-slate-900/60 cursor-pointer hover:border-sky-500 transition-all">
                                    <input type="radio" name="identityMode" value="real" checked onchange="toggleIdentityFields()" class="accent-sky-500">
                                    <span class="text-xs font-bold text-white"><i class="fa-solid fa-user text-sky-400 mr-1"></i> Tên Thật</span>
                                </label>
                                <label class="flex items-center justify-center gap-2 p-3 rounded-xl border border-slate-700 bg-slate-900/60 cursor-pointer hover:border-sky-500 transition-all">
                                    <input type="radio" name="identityMode" value="anonymous" onchange="toggleIdentityFields()" class="accent-sky-500">
                                    <span class="text-xs font-bold text-slate-300"><i class="fa-solid fa-user-ninja text-indigo-400 mr-1"></i> Ẩn Danh</span>
                                </label>
                            </div>
                        </div>

                        <div id="realNameInputs" class="space-y-4">
                            <div>
                                <label class="block text-xs font-semibold text-slate-300 mb-1">Họ & Tên <span class="text-red-400">*</span></label>
                                <input type="text" id="commenterName" placeholder="Nhập tên của bạn..." class="w-full bg-slate-900/80 border border-slate-700 rounded-xl px-4 py-3 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-sky-500 transition-colors">
                            </div>
                            <div>
                                <label class="block text-xs font-semibold text-slate-300 mb-1">Email / Vai trò (Tùy chọn)</label>
                                <input type="text" id="commenterRole" placeholder="Ví dụ: Sinh viên HCMUS, Kỹ sư, Khách..." class="w-full bg-slate-900/80 border border-slate-700 rounded-xl px-4 py-3 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-sky-500 transition-colors">
                            </div>
                        </div>

                        <div>
                            <label class="block text-xs font-bold uppercase text-slate-400 tracking-wider mb-2">Đánh giá mức độ khả thi</label>
                            <div class="flex items-center gap-2 bg-slate-900/80 p-3 rounded-xl border border-slate-700 text-amber-400 text-xl cursor-pointer">
                                <i class="fa-solid fa-star star-btn" onclick="setRating(1)"></i>
                                <i class="fa-solid fa-star star-btn" onclick="setRating(2)"></i>
                                <i class="fa-solid fa-star star-btn" onclick="setRating(3)"></i>
                                <i class="fa-solid fa-star star-btn" onclick="setRating(4)"></i>
                                <i class="fa-solid fa-star star-btn" onclick="setRating(5)"></i>
                                <span id="ratingValueText" class="text-xs font-bold text-slate-300 ml-auto">5/5 Sao</span>
                            </div>
                        </div>

                        <div>
                            <div class="flex justify-between items-center mb-1">
                                <label class="block text-xs font-semibold text-slate-300">Nội dung bình luận <span class="text-red-400">*</span></label>
                                <span id="charCount" class="text-[11px] text-slate-400 font-mono">0/500</span>
                            </div>
                            <textarea id="commentText" rows="4" maxlength="500" oninput="updateCharCount()" placeholder="Nhập nhận xét, câu hỏi hoặc ý kiến đóng góp cho Pipe Traffic..." class="w-full bg-slate-900/80 border border-slate-700 rounded-xl p-4 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-sky-500 transition-colors resize-none"></textarea>
                        </div>

                        <div class="flex flex-wrap gap-2 pt-1">
                            <button type="button" onclick="addEmoji('🚀')" class="px-2.5 py-1 rounded-lg bg-slate-900 border border-slate-700 text-xs hover:border-sky-500">🚀 Đột phá</button>
                            <button type="button" onclick="addEmoji('💡')" class="px-2.5 py-1 rounded-lg bg-slate-900 border border-slate-700 text-xs hover:border-sky-500">💡 Ý tưởng hay</button>
                            <button type="button" onclick="addEmoji('👏')" class="px-2.5 py-1 rounded-lg bg-slate-900 border border-slate-700 text-xs hover:border-sky-500">👏 Ủng hộ</button>
                            <button type="button" onclick="addEmoji('❓')" class="px-2.5 py-1 rounded-lg bg-slate-900 border border-slate-700 text-xs hover:border-sky-500">❓ Thắc mắc</button>
                        </div>

                        
                    </form>
                </div>

                <div class="lg:col-span-7 space-y-6">
                    <div class="flex items-center justify-between border-b border-slate-800 pb-4">
                        <h3 class="text-xl font-bold text-white flex items-center gap-3">
                            <i class="fa-solid fa-comments text-sky-400"></i> Ý Kiến Đóng Góp Từ Cộng Đồng
                            <span id="commentBadgeCount" class="text-xs font-bold px-2.5 py-1 rounded-full bg-sky-500/20 text-sky-300 border border-sky-500/30">0</span>
                        </h3>
                        <button onclick="loadCommentsFromSheet()" class="text-xs text-slate-400 hover:text-sky-400 transition-colors">
                            <i class="fa-solid fa-rotate mr-1"></i> Làm mới dữ liệu
                        </button>
                    </div>

                    <div id="commentsContainer" class="space-y-4 max-h-[750px] overflow-y-auto pr-2 custom-scrollbar">
                        <!-- Items rendered via JS -->
                    </div>
                </div>
            </div>
        </div>
    </section>
    </template>

    <!-- BẮT ĐẦU: Tiêu đề đầu trang chủ (tối giản) -->  <!-- <--- SỬA Ở ĐÂY -->
    <template id="tpl-cta">
<section id="cta" class="hero-sec pt-32 pb-10 w-full"> <!-- <--- SỬA Ở ĐÂY -->
        <div class="w-full px-4 sm:px-8 lg:px-16 text-center">
            <span class="hero-eyebrow">Dự án nghiên cứu · HCMUS</span>
            <h2 class="hero-title">Cùng Tiên Phong <span>Tương Lai Giao Thông Thông Minh</span></h2>
            <div class="hero-bar"></div>
        </div>
    </section>
    </template>
    <!-- KẾT THÚC: Tiêu đề đầu trang chủ -->

    <script src="config.js"></script>
    <script src="i18n.js?v=19"></script>
    <script src="store.js?v=20"></script>
    <script src="script.js?v=22"></script>
    <script src="content.js?v=19"></script>
    <script src="botintents.js?v=19"></script>
    <script src="bot.js?v=19"></script>
    <script src="attach.js?v=20"></script>
    <script src="comments.js?v=19"></script>
    <script src="messenger.js?v=20"></script>
    <script src="search.js?v=20"></script>
    <script src="pweye.js?v=20"></script>
    <script src="social.js?v=22"></script>
    <script src="dm.js?v=20"></script>
    <script src="extras.js?v=20"></script>
    <script src="app.js?v=22"></script>
</body>
</html>
