// "Voir la démo" theatre for the My apps section: real phone frame, chapters, custom controls.
// Needs device.js and device.css.
(function () {
  const V = 'assets/work/stocktrip/portfolio-export/video/stocktrip-walkthrough.mp4';
  const P = 'assets/work/stocktrip/display/01-home.jpg';
  // chapter start times measured from the recording
  const CH = [
    [0.5, 'Le voyage en un coup d’œil', 'Dépenses à ce jour par rapport au budget'],
    [11.5, 'Achats', 'Payé et restant dû, par fournisseur'],
    [17.5, 'Le détail d’un achat', 'Lignes de couleurs et de tailles, et paiements'],
    [27.5, 'Budget du voyage', 'Produits et frais, jour par jour'],
    [37, 'Rapports du propriétaire', 'État des paiements et montants dus'],
    [46.5, 'Payer un fournisseur', 'Solder d’abord les montants les plus anciens'],
  ];
  const css = `
  .wt { position:fixed; inset:0; z-index:80; background:#0E0D0C; color:#fff; display:grid; grid-template-columns:minmax(0,1fr) minmax(300px,420px); align-items:center; gap:clamp(24px,5vw,80px); padding:clamp(20px,4vw,64px) clamp(20px,6vw,110px); opacity:0; pointer-events:none; transition:opacity .35s; overflow:auto; }
  .wt::before { content:""; position:absolute; inset:0; background:radial-gradient(50% 60% at 30% 50%, rgba(181,83,42,.35), transparent 70%); pointer-events:none; }
  .wt.open { opacity:1; pointer-events:auto; }
  .wt .ph { position:relative; justify-self:end; height:min(84vh,860px); aspect-ratio:414/915; transform:translateY(24px) scale(.97); transition:transform .6s cubic-bezier(.2,.8,.2,1); }
  .wt.open .ph { transform:none; }
  .wt .ph .view { cursor:pointer; }
  .wt .ph .big { position:absolute; left:50%; top:50%; width:72px; height:72px; margin:-36px 0 0 -36px; border-radius:50%; background:rgba(255,255,255,.9); color:#1D1D1F; display:grid; place-items:center; font-size:24px; z-index:6; transition:opacity .25s, transform .25s; pointer-events:none; box-shadow:0 10px 30px rgba(0,0,0,.3); }
  .wt.playing .ph .big { opacity:0; transform:scale(.8); }
  .wt .pn { position:relative; }
  .wt .pid b { color:#fff; } .wt .pid span { color:#A1A1A6; }
  .wt h3 { font-family:"Inter Tight",system-ui,sans-serif; font-weight:600; font-size:clamp(26px,2.4vw,34px); line-height:1.1; letter-spacing:-.02em; margin:26px 0 8px; }
  .wt .sub { color:#A1A1A6; font-size:14px; }
  .wt ol { list-style:none; margin:26px 0 22px; display:flex; flex-direction:column; gap:4px; }
  .wt li button { all:unset; box-sizing:border-box; cursor:pointer; width:100%; display:grid; grid-template-columns:44px 1fr; gap:4px 12px; padding:12px 14px; border-radius:16px; position:relative; overflow:hidden; transition:background .2s; }
  .wt li button:hover { background:rgba(255,255,255,.05); }
  .wt li button:focus-visible { outline:2px solid #F0A27C; }
  .wt li .t { font-size:12px; color:#8E8E93; font-variant-numeric:tabular-nums; grid-row:span 2; padding-top:2px; }
  .wt li b { font-size:15px; font-weight:600; color:#D1D1D6; }
  .wt li small { font-size:13px; color:#8E8E93; }
  .wt li.on button { background:rgba(255,255,255,.08); }
  .wt li.on b { color:#fff; } .wt li.on .t { color:#F0A27C; }
  .wt li .fill { position:absolute; left:0; bottom:0; height:2px; background:#F0A27C; width:0; }
  .wt .bar { display:flex; align-items:center; gap:14px; }
  .wt .pp { all:unset; cursor:pointer; width:44px; height:44px; border-radius:50%; background:#fff; color:#1D1D1F; display:grid; place-items:center; font-size:15px; flex:none; }
  .wt .track { flex:1; height:4px; border-radius:2px; background:rgba(255,255,255,.15); cursor:pointer; position:relative; }
  .wt .track i { position:absolute; left:0; top:0; bottom:0; background:#fff; border-radius:2px; width:0; }
  .wt .clock { font-size:12px; color:#A1A1A6; font-variant-numeric:tabular-nums; min-width:72px; text-align:right; }
  .wt .x { all:unset; cursor:pointer; position:fixed; top:20px; right:24px; width:44px; height:44px; border-radius:50%; background:rgba(255,255,255,.1); color:#fff; display:grid; place-items:center; font-size:18px; z-index:2; }
  .wt .x:hover { background:rgba(255,255,255,.18); }
  .wt .fine { font-size:12px; color:#6E6E73; margin-top:18px; }
  @media (max-width:860px) { .wt { grid-template-columns:1fr; align-content:start; } .wt .ph { justify-self:center; height:62vh; } .wt ol { display:none } }`;
  document.head.insertAdjacentHTML('beforeend', `<style>${css}</style>`);
  const fmt = s => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;
  const wt = document.createElement('div');
  wt.className = 'wt'; wt.setAttribute('role', 'dialog'); wt.setAttribute('aria-modal', 'true'); wt.setAttribute('aria-label', 'Démo de StockTrip');
  wt.innerHTML = `<button class="x" aria-label="Fermer la démo"><svg viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M3.5 3.5l9 9M12.5 3.5l-9 9"/></svg></button>
    <div class="ph">${Device.html(`<video src="${V}" poster="${P}" muted playsinline preload="metadata"></video>`)}<span class="big"><svg viewBox="0 0 16 16" width="28" height="28" fill="currentColor" aria-hidden="true"><path d="M4.5 2.5v11l9-5.5z"/></svg></span></div>
    <div class="pn">
      <div class="pid"><span class="appico"><i></i></span><div><b>StockTrip</b><span>par Tekodium</span></div></div>
      <h3>Le point de vue du propriétaire<br>sur un voyage d’achat.</h3>
      <div class="sub">Démo de 56 secondes · vraie application, données de démo · sans son</div>
      <ol>${CH.map((c, i) => `<li data-i="${i}"><button><span class="t">${fmt(c[0])}</span><b>${c[1]}</b><small>${c[2]}</small><span class="fill"></span></button></li>`).join('')}</ol>
      <div class="bar"><button class="pp" aria-label="Lecture"><svg viewBox="0 0 16 16" width="14" height="14" fill="currentColor" aria-hidden="true"><path d="M4.5 2.5v11l9-5.5z"/></svg></button><div class="track" aria-label="Seek"><i></i></div><span class="clock">0:00 / 0:56</span></div>
      <p class="fine">Enregistrée depuis la version web de production, au format téléphone. Échap pour fermer · Espace pour mettre en pause.</p>
    </div>`;
  document.body.appendChild(wt);
  const vid = wt.querySelector('video'), pp = wt.querySelector('.pp'), fill = wt.querySelector('.track i'), clock = wt.querySelector('.clock');
  const LI = [...wt.querySelectorAll('li')];
  const sync = () => {
    const t = vid.currentTime, d = vid.duration || 56;
    fill.style.width = (t / d * 100) + '%'; clock.textContent = `${fmt(t)} / ${fmt(d)}`;
    LI.forEach((li, i) => { const a = CH[i][0], b = CH[i + 1] ? CH[i + 1][0] : d; const on = t >= a && t < b;
      li.classList.toggle('on', on); li.querySelector('.fill').style.width = on ? ((t - a) / (b - a) * 100) + '%' : '0'; });
  };
  const setPlaying = p => { wt.classList.toggle('playing', p); pp.innerHTML = p ? '<svg viewBox="0 0 16 16" width="14" height="14" fill="currentColor" aria-hidden="true"><path d="M4 2.5h3v11H4zM9 2.5h3v11H9z"/></svg>' : '<svg viewBox="0 0 16 16" width="14" height="14" fill="currentColor" aria-hidden="true"><path d="M4.5 2.5v11l9-5.5z"/></svg>'; pp.setAttribute('aria-label', p ? 'Pause' : 'Lecture'); };
  const toggle = () => vid.paused ? vid.play() : vid.pause();
  // the status bar follows the colour at the top of the app, as on a real phone
  const sbar = wt.querySelector('.sbar'), cv = document.createElement('canvas'); cv.width = cv.height = 1; const cx = cv.getContext('2d', { willReadFrequently:true });
  const tint = () => { try { cx.drawImage(vid, 0, 0, vid.videoWidth, 8, 0, 0, 1, 1); const [r, g, b] = cx.getImageData(0, 0, 1, 1).data;
    sbar.style.background = `rgb(${r},${g},${b})`; sbar.style.color = (r * .3 + g * .59 + b * .11) > 140 ? '#1D1D1F' : '#fff'; } catch (e) {} };
  vid.addEventListener('timeupdate', () => { sync(); tint(); }); vid.addEventListener('seeked', tint); vid.addEventListener('loadeddata', tint); vid.addEventListener('play', () => setPlaying(true)); vid.addEventListener('pause', () => setPlaying(false));
  vid.addEventListener('ended', () => { vid.currentTime = 0; setPlaying(false); });
  pp.onclick = toggle; wt.querySelector('.view').onclick = toggle;
  wt.querySelector('.track').onclick = e => { const r = e.currentTarget.getBoundingClientRect(); vid.currentTime = (e.clientX - r.left) / r.width * (vid.duration || 56); };
  LI.forEach((li, i) => li.querySelector('button').onclick = () => { vid.currentTime = CH[i][0]; vid.play(); });
  let last;
  window.openWalkthrough = () => { last = document.activeElement; wt.classList.add('open'); document.body.style.overflow = 'hidden'; vid.currentTime = 0; vid.play().catch(() => {}); wt.querySelector('.pp').focus(); };
  const close = () => { wt.classList.remove('open'); document.body.style.overflow = ''; vid.pause(); if (last) last.focus(); };
  wt.querySelector('.x').onclick = close;
  addEventListener('keydown', e => { if (!wt.classList.contains('open')) return; if (e.key === 'Escape') close(); if (e.key === ' ' && e.target.tagName !== 'BUTTON') { e.preventDefault(); toggle(); } });
  document.querySelectorAll('[data-walkthrough]').forEach(b => b.onclick = openWalkthrough);
})();
