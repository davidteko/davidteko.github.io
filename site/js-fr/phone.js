// Shared phone component for concept E variants.
// Usage: const p = Phone.mount(holderEl, { theme: 'light' | 'dark', fit: () => heightPx }); p.open('work'); p.close();
(function () {
  const A = 'assets/icons/';
  const ui = n => `<i class="g" style="--src:url(${A}ui/${n}.svg)"></i>`;
  const br = n => `<i class="g" style="--src:url(${A}brand/${n}.svg)"></i>`;

  const ICONS = {
    work:     `<span class="ico" style="background:linear-gradient(180deg,#4DA3FF,#0A66D6);color:#fff">${ui('briefcase')}</span>`,
    apps:     `<span class="ico" style="background:linear-gradient(180deg,#2C2C2E,#000);color:#fff">${ui('squares-four')}</span>`,
    services: `<span class="ico" style="background:linear-gradient(180deg,#5EE2B4,#12A77A);color:#fff">${ui('wrench')}</span>`,
    about:    `<span class="ico" style="background:linear-gradient(180deg,#FFB347,#FF7A1A);color:#fff">${ui('user-circle')}</span>`,
    cv:       `<span class="ico" style="background:#fff;color:#0A66D6">${ui('file-text')}</span>`,
    stack:    `<span class="ico" style="background:linear-gradient(180deg,#2BB3A3,#0F766E);color:#fff">${ui('code')}</span>`,
    reviews:  `<span class="ico" style="background:linear-gradient(180deg,#FFE066,#FFC300);color:#5A3E00">${ui('quotes')}</span>`,
    mail:     `<span class="ico" style="background:linear-gradient(180deg,#5BB6FF,#1478F2);color:#fff">${ui('envelope-simple')}</span>`,
    whatsapp: `<span class="ico" style="background:linear-gradient(180deg,#5FFC7B,#28C840);color:#fff">${br('whatsapp')}</span>`,
    github:   `<span class="ico" style="background:linear-gradient(180deg,#3A3A3C,#111);color:#fff">${br('github')}</span>`,
    linkedin: `<span class="ico" style="background:linear-gradient(180deg,#1C86E8,#0A66C2);color:#fff">${br('linkedin')}</span>`,
  };
  const CLIENT = {
    monaco:  { n:'Monaco Luxe', s:'Caisse et stocks multi-boutiques · 2025–26', ico:`<span class="ico" style="background:linear-gradient(180deg,#1E1E1E,#000);color:#D9B76E;font:700 22px 'Inter Tight',system-ui,sans-serif;letter-spacing:-.02em">ML</span>` },
    shop:    { n:'Boutique en ligne Monaco Luxe', s:'Boutique en ligne · paiement par carte, coursiers, administration · 2026', ico:`<span class="ico" style="background:linear-gradient(180deg,#2A2A2A,#0B0B0B);color:#D9B76E">${ui('storefront')}</span>` },
  };
  const mini = ['background:#000', 'background:#0B0B0B', 'background:linear-gradient(180deg,#D06A3C,#A8481F)'];
  const folderIco = `<span class="ico folder">${mini.map(s => `<span style="${s}"></span>`).join('')}</span>`;

  const cell = (ico, t, s, chev = true) => `<div class="cell">${ico}<div class="tx"><div class="t">${t}</div>${s ? `<div class="s">${s}</div>` : ''}</div>${chev ? '<span class="chev">›</span>' : ''}</div>`;
  const tile = (bg, color, glyph) => `<span class="ico" style="background:${bg};color:${color}">${glyph}</span>`;
  const clientCells = Object.values(CLIENT).map(c => cell(c.ico, c.n, c.s)).join('');

  const SHEETS = {
    work: ['Projets clients', `<div class="hero-card"><div class="k">Projets clients</div><div class="v">Les systèmes sur lesquels tourne une enseigne de mode à quatre boutiques</div></div>
      <div class="sh-h">Monaco Luxe</div><div class="sh-group">${clientCells}</div>`],
    clients: ['Clients', `<div class="sh-group">${clientCells}</div>`],
    apps: ['Mes applications', `<div class="hero-card" style="background:linear-gradient(135deg,#2C2C2E,#000)"><div class="k">Fondateur</div><div class="v">StockTrip, ma propre application, en développement</div></div>
      <div class="sh-group">${cell(`<span class="ico" style="background:#1A1715 url(${A}brand/stocktrip-icon.svg) center/cover"></span>`, 'StockTrip', 'Par Tekodium · les propriétaires voient chaque achat pendant que l’acheteur est encore à l’étranger · Android d’abord')}</div>
      <div style="display:flex;gap:8px;margin:2px 0 14px">${['01-home', '03-purchase-detail', '05-owner-reports'].map(f => `<img src="${A.replace('icons/', '')}work/stocktrip/portfolio-export/screenshots/${f}.png" alt="Écran de StockTrip" style="flex:1;min-width:0;border-radius:14px;box-shadow:0 1px 3px rgba(0,0,0,.12)">`).join('')}</div>
      <div class="sh-h">Publication</div><div class="sh-group">${cell(tile('#fff', '#0F9D58', br('googleplay')), 'Google Play', 'Android d’abord. Pas encore publiée.', false)}</div>`],
    services: ['Services', `<div class="sh-group">
      ${cell(tile('linear-gradient(180deg,#4DA3FF,#0A66D6)', '#fff', ui('rocket-launch')), 'Applications mobiles', 'Flutter · iOS et Android')}
      ${cell(tile('linear-gradient(180deg,#5EE2B4,#12A77A)', '#fff', ui('storefront')), 'Logiciels de gestion', 'Caisse · stocks · paiements · rapports')}
      ${cell(tile('linear-gradient(180deg,#2BB3A3,#0F766E)', '#fff', ui('code')), 'Applications web et API', 'Next.js · Node.js · ASP.NET')}
      ${cell(tile('linear-gradient(180deg,#FFB347,#FF7A1A)', '#fff', ui('chart-line-up')), 'Fonctions d’IA', 'Intégrations OpenAI · Gemini')}</div>
      <a class="sh-btn" href="#contact">Lancer un projet</a>`],
    about: ['À propos', `<div class="sh-p" style="font-size:17px;color:inherit">Je suis David, ingénieur logiciel à Lomé, au Togo. J’ai créé la caisse et la boutique en ligne de Monaco Luxe, et je développe StockTrip.</div>
      <div class="sh-group">${cell(tile('linear-gradient(180deg,#FFB347,#FF7A1A)', '#fff', ui('user-circle')), 'Basé à Lomé, Togo', 'GMT+0 · travaille avec l’Europe, l’Afrique et les États-Unis', false)}
      ${cell(tile('linear-gradient(180deg,#4DA3FF,#0A66D6)', '#fff', ui('file-text')), 'Licence en technologies de l’information', 'Richfield · diplôme en informatique, puis licence · 2022–2025', false)}
      ${cell(tile('linear-gradient(180deg,#2BB3A3,#0F766E)', '#fff', ui('users-three')), 'Chef d’une équipe de 4 développeurs', 'Application de service de réparation pour un client', false)}</div>`],
    cv: ['CV', `<div class="hero-card"><div class="k">Ingénieur logiciel · fondateur d’application</div><div class="v">David Teko-Agbo</div></div><a class="sh-btn" href="https://www.linkedin.com/in/david-dickson-dovi-teko-agbo/" target="_blank" rel="noopener">CV complet sur LinkedIn</a><a class="sh-btn alt" href="mailto:davidteko15@gmail.com">Demandez-moi le PDF par e-mail</a>`],
    stack: ['Outils', `<div class="sh-h">Mes outils au quotidien</div><div class="sh-group"><div class="chips">
      <span class="chip"><span style="color:#027DFD;display:flex">${br('flutter')}</span>Flutter</span>
      <span class="chip"><span style="color:#7B5CFF;display:flex">${br('dotnet')}</span>.NET / C#</span>
      <span class="chip"><span style="color:#FF9100;display:flex">${br('firebase')}</span>Firebase</span>
      <span class="chip">${br('nextdotjs')}<span>Next.js</span></span>
      <span class="chip">${br('openai')}<span>OpenAI API</span></span>
      <span class="chip">TypeScript</span><span class="chip">Node.js</span><span class="chip">React</span><span class="chip">SQL · MySQL</span><span class="chip">Python</span></div></div>`],
    reviews: ['Référence', `<div class="sh-group"><div class="sh-quote">« Un contributeur précieux… sa soif d’apprendre et sa capacité à soutenir son entourage en disent long sur son potentiel. »</div>
      <div class="sh-p" style="padding-top:4px">Roscoe Kerby · Fondateur, Roscode Tech</div></div>`],
    mail: ['E-mail', `<div class="sh-p">Postes à distance, projets clients ou idées d’application.</div><a class="sh-btn" href="mailto:davidteko15@gmail.com">Écrire à David</a><a class="sh-btn" style="background:#34C759" href="tel:+22892230203">Appeler le +228 92 23 02 03</a>`],
    whatsapp: ['WhatsApp', `<div class="sh-p">Vous préférez discuter ? Écrivez-moi directement au +27 63 163 4734.</div><a class="sh-btn" style="background:#25D366" href="https://wa.me/27631634734" target="_blank" rel="noopener">Ouvrir WhatsApp</a>`],
    github: ['GitHub', `<div class="sh-p">Code, expériences et projets open source.</div><a class="sh-btn" style="background:#111" href="https://github.com/davidteko" target="_blank" rel="noopener">Ouvrir GitHub</a>`],
    linkedin: ['LinkedIn', `<div class="sh-p">Parcours, recommandations et actualités.</div><a class="sh-btn" style="background:#0A66C2" href="https://www.linkedin.com/in/david-dickson-dovi-teko-agbo/" target="_blank" rel="noopener">Ouvrir LinkedIn</a>`],
  };

  const status = `<div class="ph-status"><span class="clk">9:41</span><span class="r">
    <svg viewBox="0 0 18 12"><rect x="0" y="8" width="3" height="4" rx="1"/><rect x="5" y="5.5" width="3" height="6.5" rx="1"/><rect x="10" y="3" width="3" height="9" rx="1"/><rect x="15" y="0" width="3" height="12" rx="1"/></svg>
    <svg viewBox="0 0 16 12"><path d="M8 2.2c2.3 0 4.4.9 6 2.4l1.2-1.3A10.4 10.4 0 0 0 8 .4 10.4 10.4 0 0 0 .8 3.3L2 4.6a8.6 8.6 0 0 1 6-2.4Zm0 3.6c1.3 0 2.5.5 3.4 1.4l1.3-1.3A6.6 6.6 0 0 0 8 4a6.6 6.6 0 0 0-4.7 1.9l1.3 1.3c.9-.9 2.1-1.4 3.4-1.4Zm0 3.6c-.5 0-1 .2-1.3.6L8 11.4l1.3-1.4c-.3-.4-.8-.6-1.3-.6Z"/></svg>
    <svg viewBox="0 0 27 12" style="height:12px"><rect x=".5" y=".5" width="22" height="11" rx="3.2" fill="none" stroke="currentColor" opacity=".4"/><rect x="2" y="2" width="16" height="8" rx="2"/><path d="M24 4v4c.8-.3 1.3-1 1.3-2s-.5-1.7-1.3-2Z" opacity=".5"/></svg></span></div>`;

  const app = (id, name, ico, badge) => `<button class="ph-app" data-open="${id}" aria-label="${name}"><span class="ico-wrap">${ico}${badge ? `<span class="badge">${badge}</span>` : ''}</span>${name ? `<span class="nm">${name}</span>` : ''}</button>`;

  function html(theme) {
    return `<div class="ph ${theme}"><div class="ph-frame"><div class="ph-screen">
      <div class="ph-wall"></div><div class="ph-island"></div>${status}
      <div class="ph-home">
        <div class="ph-widgets">
          <div class="ph-w"><span class="lab">Monaco Luxe</span><span class="big">4</span><span class="cap">boutiques sur une caisse que j’ai créée</span></div>
          <div class="ph-w"><span class="lab">Hackathon</span><span class="big">2<small>e</small></span><span class="cap">hackathon national 2024 · médecin IA</span></div>
          <div class="ph-w wide"><span class="ico-s" style="background:#1A1715 url(${A}brand/stocktrip-icon.svg) center/cover"></span><div><div class="t1">En cours</div><div class="t2">StockTrip, ma propre application</div></div></div>
        </div>
        <div class="ph-grid">
          ${app('work', 'Réalisations', ICONS.work)}${app('apps', 'Mes applications', ICONS.apps)}${app('clients', 'Clients', folderIco)}${app('services', 'Services', ICONS.services)}
          ${app('about', 'À propos', ICONS.about)}${app('cv', 'CV', ICONS.cv)}${app('stack', 'Outils', ICONS.stack)}${app('reviews', 'Référence', ICONS.reviews)}
        </div>
        <div class="ph-dots"><span>Rechercher</span></div>
        <div class="ph-dock">${app('mail', '', ICONS.mail)}${app('whatsapp', '', ICONS.whatsapp)}${app('github', '', ICONS.github)}${app('linkedin', '', ICONS.linkedin)}</div>
      </div>
      <div class="ph-sheet"><div class="sh-nav"><button class="sh-back">‹ Accueil</button></div><div class="sh-body"></div></div>
      <div class="ph-homebar"></div>
    </div></div></div>`;
  }

  window.Phone = {
    mount(holder, opts = {}) {
      holder.classList.add('ph-holder');
      holder.innerHTML = html(opts.theme || 'light');
      const ph = holder.querySelector('.ph'), sheet = ph.querySelector('.ph-sheet'), body = ph.querySelector('.sh-body');
      const fit = () => { const h = opts.fit ? opts.fit() : 700, k = h / 844; ph.style.transform = `scale(${k})`; holder.style.width = 390 * k + 'px'; holder.style.height = h + 'px'; };
      fit(); addEventListener('resize', fit);
      const clk = ph.querySelector('.clk');
      const tick = () => clk.textContent = new Date().toLocaleTimeString('en-GB', { timeZone: 'Africa/Lome', hour: '2-digit', minute: '2-digit' });
      tick(); setInterval(tick, 10000);
      function open(id, fromEl) {
        const s = SHEETS[id]; if (!s) return;
        body.innerHTML = `<div class="sh-title">${s[0]}</div>${s[1]}`; sheet.scrollTop = 0;
        const src = fromEl || ph.querySelector(`[data-open="${id}"] .ico`);
        if (src) { const r = src.getBoundingClientRect(), p = ph.querySelector('.ph-screen').getBoundingClientRect(), k = p.width / 366;
          sheet.style.transformOrigin = `${(r.left - p.left + r.width / 2) / k}px ${(r.top - p.top + r.height / 2) / k}px`; }
        ph.classList.add('sheet-open'); opts.onChange && opts.onChange(id);
      }
      function close() { ph.classList.remove('sheet-open'); opts.onChange && opts.onChange(null); }
      ph.addEventListener('click', e => { const b = e.target.closest('[data-open]'); if (b) open(b.dataset.open, b.querySelector('.ico')); if (e.target.closest('.sh-back')) close(); });
      return { open, close, el: ph };
    }
  };
})();
