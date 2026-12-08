// Built by tools/build_site.py
/* ---- home ---- */
(() => {
  const SEC = document.getElementById('home');
  const $id = i => SEC.querySelector('#' + i);

    const btns = [...SEC.querySelectorAll('[data-go]')];
    const p = Phone.mount($id('phone'), { theme:'light', fit:() => Math.min(760, innerHeight - 120, (innerWidth < 1020 ? 680 : 9999)),
      onChange:id => btns.forEach(b => b.classList.toggle('on', b.dataset.go === id)) });
    btns.forEach(b => b.onclick = () => p.open(b.dataset.go));
  
})();

/* ---- apps ---- */
(() => {
  const SEC = document.getElementById('apps');
  const $id = i => SEC.querySelector('#' + i);
Device.mount(SEC);
})();

/* ---- apps ---- */
(() => {
  const SEC = document.getElementById('apps');
  const $id = i => SEC.querySelector('#' + i);

    // live local clocks for the two cities
    const clocks = SEC.querySelectorAll('.clock');
    const hm = tz => new Date().toLocaleTimeString('en-GB', { hour:'numeric', minute:'2-digit', timeZone:tz });
    const tick = () => { clocks.forEach(c => c.textContent = hm(c.dataset.tz) + ' heure locale');
      SEC.querySelector('#buyer').closest('.screen').querySelector('.tm').textContent = hm('Europe/Istanbul');
      SEC.querySelector('#owner').closest('.screen').querySelector('.tm').textContent = hm('Africa/Johannesburg'); };
    tick(); setInterval(tick, 20000);

    // the loop: buyer records something -> packet flies -> owner's phone updates
    const EV = [
      ['Achat · Merter Sneakers', 'Kojo a ajouté 24 paires, 4 tailles, avec photos'],
      ['Paiement · Laleli Moda', 'Kojo a payé un fournisseur ; le solde dû est à jour'],
      ['Achat · Nur Çanta', 'Kojo a ajouté 2 modèles de sacs en 3 couleurs'],
    ];
    const B = [...SEC.querySelectorAll('#buyer img')], O = [...SEC.querySelectorAll('#owner img')];
    const show = (set, k) => set.forEach((im, i) => im.style.opacity = i === k ? 1 : 0);
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    let n = 0;
    function step() {
      const e = EV[n % EV.length];
      show(B, n % 2 ? 1 : 0);
      const tap = $id('tap'), pkt = $id('pkt'), toast = $id('toast');
      setTimeout(() => { tap.classList.remove('go'); void tap.offsetWidth; tap.classList.add('go'); }, 700);
      setTimeout(() => { pkt.classList.remove('go'); void pkt.offsetWidth; pkt.classList.add('go'); }, 1100);
      setTimeout(() => { $id('t2').textContent = e[0] + ': ' + e[1]; toast.classList.add('on'); show(O, 1 + (n % 2)); }, 2400);
      setTimeout(() => { toast.classList.remove('on'); show(B, 0); show(O, 0); }, 5200);
      n++;
    }
    const link = SEC.querySelector('.link'), pk = $id('pkt');
    const fit = () => { const w = link.clientWidth, h = link.clientHeight; pk.style.offsetPath = `path('M 0 ${h*.68} C ${w*.25} ${h*.09}, ${w*.75} ${h*.09}, ${w} ${h*.68}')`; };
    fit(); addEventListener('resize', fit);
    if (!reduce) { step(); setInterval(step, 6200); }
  
})();

/* ---- work ---- */
(() => {
  const SEC = document.getElementById('work');
  const $id = i => SEC.querySelector('#' + i);

    const BG = { monaco:'linear-gradient(160deg,#F4EBDD,#E6D6BA)', 'monaco-shop':'linear-gradient(160deg,#F7E9E9,#EBD3D3)' };
    const tabs = $id('tabs'), stage = $id('stage');
    tabs.innerHTML = WORK.map(w => `<button class="tab" data-id="${w.id}"><div class="top">${w.icon}<div><div class="cl">${w.client}</div><div class="ti">${w.title}</div></div></div>
      <div class="body"><div><p>${w.problem}</p><span class="more" data-case="${w.id}">Lire l’étude de cas <svg viewBox="0 0 16 16" width="12" height="12" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="vertical-align:-1px"><path d="M3 8h10M9 4l4 4-4 4"/></svg></span></div></div><div class="bar"><i></i></div></button>`).join('');
    stage.insertAdjacentHTML('beforeend', WORK.map(w => `<div class="lay" data-id="${w.id}">${device(w)}</div>`).join(''));
    const T = [...tabs.children], L = [...stage.querySelectorAll('.lay')];
    let i = 0, t0 = 0, playing = !matchMedia('(prefers-reduced-motion: reduce)').matches; const DUR = 6000;
    function show(n) { i = (n + WORK.length) % WORK.length; const w = WORK[i];
      T.forEach((t, k) => { t.classList.toggle('on', k === i); t.querySelector('.bar i').style.width = '0'; }); L.forEach((l, k) => l.classList.toggle('on', k === i));
      stage.style.background = BG[w.id]; $id('lab').innerHTML = `${w.live ? '<span style="background:#E1F5EE;color:#085041">Site en ligne</span>' : w.real ? '<span style="background:#E1F5EE;color:#085041">Vraies captures</span>' : ''}<span>${w.sector}</span><span>${w.year}</span>${w.stack.slice(0, 2).map(s => `<span>${s}</span>`).join('')}`; t0 = performance.now(); }
    T.forEach((t, k) => t.onclick = e => { if (e.target.closest('[data-case]')) return openCase(t.dataset.id); show(k); });
    $id('nx').onclick = () => show(i + 1);
    const pp = $id('pp'); pp.onclick = () => { playing = !playing; pp.innerHTML = playing ? '<svg viewBox="0 0 16 16" width="14" height="14" fill="currentColor" aria-hidden="true"><path d="M4 2.5h3v11H4zM9 2.5h3v11H9z"/></svg>' : '<svg viewBox="0 0 16 16" width="14" height="14" fill="currentColor" aria-hidden="true"><path d="M4.5 2.5v11l9-5.5z"/></svg>'; pp.setAttribute('aria-label', playing ? 'Pause' : 'Lecture'); t0 = performance.now() - (parseFloat(T[i].querySelector('.bar i').style.width) || 0) / 100 * DUR; };
    L.forEach(l => l.onclick = () => openCase(l.dataset.id));
    (function loop(now) { if (playing) { const p = Math.min(1, (now - t0) / DUR); T[i].querySelector('.bar i').style.width = p * 100 + '%'; if (p >= 1) show(i + 1); } requestAnimationFrame(loop); })(performance.now());
    show(0); pp.innerHTML = playing ? '<svg viewBox="0 0 16 16" width="14" height="14" fill="currentColor" aria-hidden="true"><path d="M4 2.5h3v11H4zM9 2.5h3v11H9z"/></svg>' : '<svg viewBox="0 0 16 16" width="14" height="14" fill="currentColor" aria-hidden="true"><path d="M4.5 2.5v11l9-5.5z"/></svg>'; pp.setAttribute('aria-label', playing ? 'Pause' : 'Lecture');
  
})();

/* ---- services ---- */
(() => {
  const SEC = document.getElementById('services');
  const $id = i => SEC.querySelector('#' + i);

    const ai = () => `<div class="aiproof"><div class="n">2<small>e</small></div><div><b>Hackathon national annuel du Richfield Institute of Technology, 2024</b><p>Deuxième place avec une application de médecin IA. On décrit ses symptômes et elle suggère des remèdes maison.</p></div></div>`;
    const more = s => `<div class="more"><h4>Ce que je crée</h4><ul class="ul">${s.what.map(w => `<li>${w}</li>`).join('')}</ul></div>`;
    $id('bento').innerHTML = SERVICES.map(s => s.id === 'ai'
      ? `<article class="tile t-ai" style="background:${s.tint}"><div><h3>${s.name}</h3><div class="k">${s.short}</div>
          <div class="s">De l’IA dans votre produit, et c’est vous qui validez ce qu’elle modifie.</div>
          <div class="meta"><span class="proof">${s.proof.label}</span>${s.stack.map(t => `<span class="chip">${t}</span>`).join('')}</div>${more(s)}</div>${ai()}</article>`
      : `<article class="tile t-${s.id}" style="background:${s.tint}"><button class="peek" aria-label="Ce que je crée : ${s.name}">+</button>
          <h3>${s.name}</h3><div class="k">${s.short}</div><div class="s">${s.proof.text}</div>
          <div class="meta"><span class="proof">${s.proof.label}</span><a href="${s.proof.link}" style="font-size:14px;font-weight:600;color:var(--cobalt)">Voir <svg viewBox="0 0 16 16" width="12" height="12" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="vertical-align:-1px"><path d="M3 8h10M9 4l4 4-4 4"/></svg></a></div>
          <div class="vis">${frame(s)}</div>${more(s)}</article>`).join('');
    SEC.querySelectorAll('.peek').forEach(p => p.onclick = () => p.closest('.tile').classList.toggle('open'));
    $id('line').insertAdjacentHTML('beforeend', STEPS.map(s => `<div><b>${s[0]}</b><span>${s[1]}</span></div>`).join(''));
    new IntersectionObserver(([e], o) => { if (e.isIntersecting) { e.target.classList.add('in'); o.disconnect(); } }, { threshold:.5 }).observe($id('proc'));
  
})();

/* ---- skills ---- */
(() => {
  const SEC = document.getElementById('skills');
  const $id = i => SEC.querySelector('#' + i);

    const board = $id('board'), wires = $id('wires'), ev = $id('ev');
    SEC.querySelector('.also').innerHTML = '<span>A aussi travaillé avec :</span>' + ALSO.map(a => `<span class="chip">${a}</span>`).join('');
    $id('groups').innerHTML = Object.keys(GROUPS).map(g => `<div class="grp"><h4 style="color:${GROUPS[g]}"><i style="background:${GROUPS[g]}"></i>${g}</h4><div class="pills">${
      SKILLS.map((s, i) => [s, i]).filter(([s]) => s.g === g).map(([s, i]) => `<button class="sk" data-i="${i}">${s.icon ? `<i class="ic" style="--src:url(${s.icon})"></i>` : ''}${s.k}</button>`).join('')}</div></div>`).join('');
    $id('projects').innerHTML = Object.entries(PROJ).map(([id, p]) => `<button class="pj" data-p="${id}" style="--c:${p.color}"><span class="cnt">${SKILLS.filter(s => s.u.includes(id)).length}</span><b><span class="dot"></span>${p.name}</b><span>${p.kind}</span></button>`).join('')
      + `<div class="pj" data-p="hack" style="--c:#B08D3E;cursor:default"><span class="cnt">1</span><b><span class="dot"></span>Hackathon national</b><span>2e place · application de médecin IA · 2024</span></div>`;
    const sk = [...SEC.querySelectorAll('.sk')], pj = [...SEC.querySelectorAll('.pj')];
    let paths = [];
    function draw() {
      const R = board.getBoundingClientRect(); wires.setAttribute('viewBox', `0 0 ${R.width} ${R.height}`);
      paths = []; let html = '';
      SKILLS.forEach((s, i) => {
        const a = sk[i].getBoundingClientRect(); const ids = s.u.length ? s.u : ['hack'];
        ids.forEach(id => { const b = pj.find(p => p.dataset.p === id).getBoundingClientRect();
          const x1 = a.right - R.left, y1 = a.top + a.height / 2 - R.top, x2 = b.left - R.left, y2 = b.top + b.height / 2 - R.top, mx = (x1 + x2) / 2;
          html += `<path data-s="${i}" data-p="${id}" d="M${x1} ${y1} C${mx} ${y1}, ${mx} ${y2}, ${x2} ${y2}"/>`; });
      });
      wires.innerHTML = html; paths = [...wires.querySelectorAll('path')];
    }
    function clear() { board.classList.remove('focus'); [...sk, ...pj, ...paths].forEach(e => { e.classList.remove('hot'); if (e.tagName === 'path') e.style.stroke = ''; }); }
    function focusSkill(i) { clear(); board.classList.add('focus'); const s = SKILLS[i]; sk[i].classList.add('hot');
      paths.filter(p => +p.dataset.s === i).forEach(p => { p.classList.add('hot'); p.style.stroke = (PROJ[p.dataset.p] || { color:'#B08D3E' }).color; });
      (s.u.length ? s.u : ['hack']).forEach(id => pj.find(p => p.dataset.p === id).classList.add('hot'));
      ev.innerHTML = `<b>${s.k}</b>: ${s.n}`; }
    function focusProj(id) { clear(); board.classList.add('focus'); pj.find(p => p.dataset.p === id).classList.add('hot');
      paths.filter(p => p.dataset.p === id).forEach(p => { p.classList.add('hot'); p.style.stroke = (PROJ[id] || { color:'#B08D3E' }).color; sk[+p.dataset.s].classList.add('hot'); });
      const P = PROJ[id]; ev.innerHTML = P ? `<b>${P.name}</b> : créé avec ${SKILLS.filter(s => s.u.includes(id)).map(s => s.k).join(', ')}.` : '<b>Hackathon national 2024</b> : 2e place avec une application de médecin IA qui suggère des remèdes maison à partir des symptômes décrits.'; }
    sk.forEach((b, i) => { b.onmouseenter = b.onfocus = b.onclick = () => focusSkill(i); });
    pj.forEach(b => { b.onmouseenter = b.onfocus = b.onclick = () => focusProj(b.dataset.p); });
    board.onmouseleave = () => { clear(); ev.textContent = 'Survolez ou touchez une compétence ou un projet.'; };
    draw(); addEventListener('resize', draw); document.fonts && document.fonts.ready.then(draw);
    // gentle intro: light up each project in turn once
    let k = 0; const ids = Object.keys(PROJ); const intro = setInterval(() => { if (board.matches(':hover')) return clearInterval(intro); if (k < ids.length) focusProj(ids[k++]); else { clear(); ev.textContent = 'Survolez ou touchez une compétence ou un projet.'; clearInterval(intro); } }, 1400);
  
})();

/* ---- experience ---- */
(() => {
  const SEC = document.getElementById('experience');
  const $id = i => SEC.querySelector('#' + i);

    const CH = [
      ['2026', 'Fondateur, et trois clients en même temps.', ['tekodium', 'shop', 'pos', 'c21', 'coregym']],
      ['2025', 'Une équipe agile, une recommandation et ma licence.', ['roscode']],
      ['2024', 'Mon diplôme, une équipe de quatre à diriger et un podium de hackathon.', ['fyp', 'darjyo']],
      ['2022', 'Là où tout a commencé.', ['bsc']],
    ];
    const by = Object.fromEntries(EXP.map(x => [x.id, x]));
    const ent = x => `<article class="ent rv" data-t="${x.type}" style="--c:${x.color}">
      <div><div class="ty">${x.type === 'Client' ? 'Projets clients' : x.type}</div><h4>${x.org}${x.now ? '<span class="now">Aujourd’hui</span>' : ''}</h4><div class="role">${x.role}</div></div>
      <div class="when">${x.when}</div><p class="line">${x.line}</p>
      ${x.pts.length ? `<ul>${x.pts.map(p => `<li>${p}</li>`).join('')}</ul>` : ''}
      <div class="foot"><div class="chips">${x.tags.map(t => `<span class="chip">${t}</span>`).join('')}</div>${x.link ? `<a href="${x.link}">Voir le projet <svg viewBox="0 0 16 16" width="12" height="12" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="vertical-align:-1px"><path d="M3 8h10M9 4l4 4-4 4"/></svg></a>` : ''}</div></article>`;
    $id('chapters').innerHTML = CH.map(([y, c, ids]) => `<section class="chap" data-y="${y}" data-c="${c}"><h3 class="mob">${y}</h3>${ids.map(id => ent(by[id])).join('')}</section>`).join('');
    $id('mini').innerHTML = CH.map(([y]) => `<button data-y="${y}"><i></i>${y}</button>`).join('');
    const year = $id('year'), cap = $id('cap');
    let cur = null;
    function setYear(y, c) {
      if (y === cur) return; const down = cur && +y < +cur; cur = y;
      year.style.transform = `translateY(${down ? '-' : ''}100%)`; year.style.opacity = 0;
      setTimeout(() => { year.textContent = y; year.style.transition = 'none'; year.style.transform = `translateY(${down ? '' : '-'}100%)`;
        requestAnimationFrame(() => { year.style.transition = ''; year.style.transform = 'none'; year.style.opacity = 1; }); }, 260);
      cap.innerHTML = `<b>${y}.</b> ${c}`;
      SEC.querySelectorAll('#mini button').forEach(b => b.classList.toggle('on', b.dataset.y === y));
    }
    const chaps = [...SEC.querySelectorAll('.chap')];
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) setYear(e.target.dataset.y, e.target.dataset.c); }), { rootMargin:'-40% 0px -55% 0px' });
    chaps.forEach(c => io.observe(c));
    SEC.querySelectorAll('#mini button').forEach(b => b.onclick = () => SEC.querySelector(`.chap[data-y="${b.dataset.y}"]`).scrollIntoView({ behavior:'smooth', block:'start' }));
    const rv = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); rv.unobserve(e.target); } }), { threshold:.15 });
    SEC.querySelectorAll('.rv').forEach(el => rv.observe(el));
    setYear(CH[0][0], CH[0][1]);
    const F = ['Tout', ...Object.keys(TYPES)];
    $id('filters').innerHTML = F.map((f, i) => `<button class="${i ? '' : 'on'}" data-f="${f}">${i ? `<i style="background:${TYPES[f]}"></i>` : ''}${f === 'Client' ? 'Clients' : f === 'Équipe' ? 'Équipes' : f}</button>`).join('');
    SEC.querySelectorAll('.filters button').forEach(b => b.onclick = () => {
      SEC.querySelectorAll('.filters button').forEach(x => x.classList.toggle('on', x === b));
      SEC.querySelectorAll('.ent').forEach(e => { e.classList.toggle('hide', b.dataset.f !== 'Tout' && e.dataset.t !== b.dataset.f); e.classList.add('in'); });
      chaps.forEach(c => c.classList.toggle('hide', !c.querySelector('.ent:not(.hide)')));
    });
  
})();

/* ---- recognition ---- */
(() => {
  const SEC = document.getElementById('recognition');
  const $id = i => SEC.querySelector('#' + i);

    const by = Object.fromEntries(REC.map(r => [r.id, r]));
    // the real quote, split so the key phrases get highlighted in turn
    $id('letterbody').innerHTML = '<span class="gap">« …</span><mark>Un contributeur précieux</mark><span class="gap">…</span> sa <mark>soif d’apprendre</mark> et sa <mark>capacité à soutenir son entourage</mark> en disent long sur son potentiel. »';
    SEC.querySelector('.req').innerHTML = icon('assets/icons/ui/file-text.svg', 14, '#8E8E93') + 'Lettre complète sur demande';
    const arrow = icon('assets/icons/ui/arrow-up-right.svg', 10, 'currentColor');
    $id('list').innerHTML = ['hack', 'cert', 'bsc'].map(id => { const r = by[id];
      const tile = `<span class="tile">${icon(r.icon, 26, r.color)}</span>`;
      const chk = r.check.href ? `<a href="${r.check.href}" target="_blank" rel="noopener">Visiter ${arrow}</a>` : /to add/.test(r.check.label) ? `<span class="todo">${r.check.label.replace(' to add', '')} (à ajouter)</span>` : 'Sur demande';
      return `<div class="row">${tile}<div><b>${id === 'hack' ? 'Hackathon national de Richfield, 2e place' : r.title}</b><span class="s">${r.kind} · ${r.sub}</span></div><div class="r">${r.year === '…' ? '' : r.year + '<br>'}${chk}</div></div>`; }).join('');
  
})();

/* ---- about ---- */
(() => {
  const SEC = document.getElementById('about');
  const $id = i => SEC.querySelector('#' + i);

    Device.mount(SEC);
    const T = $id('thread'), Q = $id('qs');
    Q.innerHTML = ABOUT.qa.map(([q], i) => `<button class="q" data-i="${i}">${q}<i><svg viewBox="0 0 16 16" width="13" height="13" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8 13V3M4 7l4-4 4 4"/></svg></i></button>`).join('');
    let busy = false;
    const add = (cls, html) => { const b = document.createElement('div'); b.className = 'b ' + cls; b.innerHTML = html; T.appendChild(b); T.scrollTop = T.scrollHeight; return b; };
    function ask(i, quick) {
      if (busy) return; busy = true;
      const [q, a] = ABOUT.qa[i];
      Q.children[i].classList.add('done'); Q.children[i].querySelector('i').innerHTML = '<svg viewBox="0 0 16 16" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 8.5l3.2 3L13 4.5"/></svg>';
      if (!quick && innerWidth <= 860) SEC.querySelector('.pw').scrollIntoView({ behavior:'smooth', block:'center' });
      add('me', q);
      const t = add('en train d’écrire', '<span></span><span></span><span></span>');
      setTimeout(() => { t.remove(); add('him', a); busy = false; }, quick ? 500 : 900 + Math.min(a.length * 8, 1100));
    }
    Q.onclick = e => { const b = e.target.closest('.q'); if (b) ask(+b.dataset.i); };
    // open with the first question already answered once the phone is on screen
    new IntersectionObserver(([e], o) => { if (e.isIntersecting) { ask(0, true); o.disconnect(); } }, { threshold:.4 }).observe(SEC.querySelector('.pw'));
    const tm = () => { const el = SEC.querySelector('.phone .sbar .tm'); if (el) el.textContent = new Date().toLocaleTimeString('en-GB', { timeZone:'Africa/Lome', hour:'2-digit', minute:'2-digit' }); };
    tm(); setInterval(tm, 10000);
  
})();

/* ---- contact ---- */
(() => {
  const SEC = document.getElementById('contact');
  const $id = i => SEC.querySelector('#' + i);

    const U = 'assets/icons/ui/', B = 'assets/icons/brand/';
    const WAYS = [
      ['E-mail', CONTACT.email, 'mailto:' + CONTACT.email, U + 'envelope-simple.svg'],
      ['WhatsApp', '+27 63 163 4734', 'https://wa.me/27631634734', B + 'whatsapp.svg'],
      ['Téléphone', '+228 92 23 02 03', 'tel:+22892230203', U + 'phone.svg'],
      ['LinkedIn', 'David Dickson Dovi Teko-Agbo', 'https://www.linkedin.com/in/david-dickson-dovi-teko-agbo/', B + 'linkedin.svg'],
      ['GitHub', 'github.com/davidteko', 'https://github.com/davidteko', B + 'github.svg'],
    ];
    const go = icon(U + 'arrow-up-right.svg', 14, 'currentColor');
    $id('ways').innerHTML = WAYS.map(([k, v, href, ic]) => `<a href="${href}"${href.startsWith('http') ? ' target="_blank" rel="noopener"' : ''}><span class="ic">${icon(ic, 18, '#1D1D1F')}</span><div><b>${k}</b><span class="v">${v}</span></div><span class="go">${go}</span></a>`).join('');
  
})();

/* ---- site frame ---- */
(() => {
  const nav = document.querySelector('.topnav'), links = [...nav.querySelectorAll('.links a')];
  addEventListener('scroll', () => nav.classList.toggle('scrolled', scrollY > 10), { passive:true });
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) links.forEach(a => a.classList.toggle('on', a.getAttribute('href') === '#' + e.target.id)); }), { rootMargin:'-45% 0px -50% 0px' });
  document.querySelectorAll('main > section[id]').forEach(s => io.observe(s));
  document.getElementById('yr').textContent = new Date().getFullYear();
})();
