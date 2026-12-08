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
    const tick = () => { clocks.forEach(c => c.textContent = hm(c.dataset.tz) + ' local time');
      SEC.querySelector('#buyer').closest('.screen').querySelector('.tm').textContent = hm('Europe/Istanbul');
      SEC.querySelector('#owner').closest('.screen').querySelector('.tm').textContent = hm('Africa/Johannesburg'); };
    tick(); setInterval(tick, 20000);

    // the loop: buyer records something -> packet flies -> owner's phone updates
    const EV = [
      ['Purchase · Merter Sneakers', 'Kojo added 24 pairs, 4 sizes, with photos'],
      ['Payment · Laleli Moda', 'Kojo paid a supplier; the balance owed updated'],
      ['Purchase · Nur Çanta', 'Kojo added 2 bag styles in 3 colours'],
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
      setTimeout(() => { $id('t2').textContent = e[0] + ' — ' + e[1]; toast.classList.add('on'); show(O, 1 + (n % 2)); }, 2400);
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
      <div class="body"><div><p>${w.problem}</p><span class="more" data-case="${w.id}">Read the case study →</span></div></div><div class="bar"><i></i></div></button>`).join('');
    stage.insertAdjacentHTML('beforeend', WORK.map(w => `<div class="lay" data-id="${w.id}">${device(w)}</div>`).join(''));
    const T = [...tabs.children], L = [...stage.querySelectorAll('.lay')];
    let i = 0, t0 = 0, playing = !matchMedia('(prefers-reduced-motion: reduce)').matches; const DUR = 6000;
    function show(n) { i = (n + WORK.length) % WORK.length; const w = WORK[i];
      T.forEach((t, k) => { t.classList.toggle('on', k === i); t.querySelector('.bar i').style.width = '0'; }); L.forEach((l, k) => l.classList.toggle('on', k === i));
      stage.style.background = BG[w.id]; $id('lab').innerHTML = `${w.live ? '<span style="background:#E1F5EE;color:#085041">● Live site</span>' : w.real ? '<span style="background:#E1F5EE;color:#085041">● Real screenshots</span>' : ''}<span>${w.sector}</span><span>${w.year}</span>${w.stack.slice(0, 2).map(s => `<span>${s}</span>`).join('')}`; t0 = performance.now(); }
    T.forEach((t, k) => t.onclick = e => { if (e.target.closest('[data-case]')) return openCase(t.dataset.id); show(k); });
    $id('nx').onclick = () => show(i + 1);
    const pp = $id('pp'); pp.onclick = () => { playing = !playing; pp.textContent = playing ? '❚❚' : '▶'; t0 = performance.now() - (parseFloat(T[i].querySelector('.bar i').style.width) || 0) / 100 * DUR; };
    L.forEach(l => l.onclick = () => openCase(l.dataset.id));
    (function loop(now) { if (playing) { const p = Math.min(1, (now - t0) / DUR); T[i].querySelector('.bar i').style.width = p * 100 + '%'; if (p >= 1) show(i + 1); } requestAnimationFrame(loop); })(performance.now());
    show(0); pp.textContent = playing ? '❚❚' : '▶';
  
})();

/* ---- services ---- */
(() => {
  const SEC = document.getElementById('services');
  const $id = i => SEC.querySelector('#' + i);

    const ai = () => `<div class="aiviz">${[['Taxi to supplier market', 'Travel'], ['Bank fee — transfer', 'Bank charges'], ['32 × denim, Osmanbey', 'Stock purchase'], ['Owner withdrawal', 'Drawings']].map(r => `<div class="row"><b>${r[0]}</b><span class="tag">${r[1]}</span></div>`).join('')}<div class="cap">Illustrative: AI sorting records into categories.</div></div>`;
    const more = s => `<div class="more"><h4>What I build</h4><ul class="ul">${s.what.map(w => `<li>${w}</li>`).join('')}</ul></div>`;
    $id('bento').innerHTML = SERVICES.map(s => s.id === 'ai'
      ? `<article class="tile t-ai" style="background:${s.tint}"><div><div class="k" style="color:${s.accent}">0${SERVICES.indexOf(s) + 1} · ${s.short}</div><h3>${s.name}</h3>
          <div class="s">Put AI to work inside your product — with you approving what it changes.</div>
          <div class="meta"><span class="proof">${s.proof.label}</span>${s.stack.map(t => `<span class="chip">${t}</span>`).join('')}</div>${more(s)}</div>${ai()}</article>`
      : `<article class="tile t-${s.id}" style="background:${s.tint}"><button class="peek" aria-label="What I build: ${s.name}">+</button>
          <div class="k" style="color:${s.accent}">0${SERVICES.indexOf(s) + 1} · ${s.short}</div><h3>${s.name}</h3><div class="s">${s.proof.text}</div>
          <div class="meta"><span class="proof">${s.proof.label}</span><a href="${s.proof.link}" style="font-size:14px;font-weight:600;color:var(--cobalt)">See it →</a></div>
          <div class="vis">${frame(s)}</div>${more(s)}</article>`).join('');
    SEC.querySelectorAll('.peek').forEach(p => p.onclick = () => p.closest('.tile').classList.toggle('open'));
    // the AI tags appear when the tile scrolls into view
    new IntersectionObserver(([e], o) => { if (e.isIntersecting) { SEC.querySelectorAll('.t-ai .tag').forEach((t, k) => setTimeout(() => t.classList.add('on'), 300 + k * 450)); o.disconnect(); } }, { threshold:.4 }).observe(SEC.querySelector('.t-ai'));
    $id('line').insertAdjacentHTML('beforeend', STEPS.map(s => `<div><b>${s[0]}</b><span>${s[1]}</span></div>`).join(''));
    new IntersectionObserver(([e], o) => { if (e.isIntersecting) { e.target.classList.add('in'); o.disconnect(); } }, { threshold:.5 }).observe($id('proc'));
  
})();

/* ---- skills ---- */
(() => {
  const SEC = document.getElementById('skills');
  const $id = i => SEC.querySelector('#' + i);

    const board = $id('board'), wires = $id('wires'), ev = $id('ev');
    SEC.querySelector('.also').innerHTML = '<span>Also worked with:</span>' + ALSO.map(a => `<span class="chip">${a}</span>`).join('');
    $id('groups').innerHTML = Object.keys(GROUPS).map(g => `<div class="grp"><h4 style="color:${GROUPS[g]}"><i style="background:${GROUPS[g]}"></i>${g}</h4><div class="pills">${
      SKILLS.map((s, i) => [s, i]).filter(([s]) => s.g === g).map(([s, i]) => `<button class="sk" data-i="${i}">${s.icon ? `<i class="ic" style="--src:url(${s.icon})"></i>` : ''}${s.k}</button>`).join('')}</div></div>`).join('');
    $id('projects').innerHTML = Object.entries(PROJ).map(([id, p]) => `<button class="pj" data-p="${id}" style="--c:${p.color}"><span class="cnt">${SKILLS.filter(s => s.u.includes(id)).length}</span><b><span class="dot"></span>${p.name}</b><span>${p.kind}</span></button>`).join('')
      + `<div class="pj" data-p="hack" style="--c:#5B4BD6;cursor:default"><span class="cnt">1</span><b><span class="dot"></span>National hackathon</b><span>2nd place · AI doctor app · 2024</span></div>`;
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
      paths.filter(p => +p.dataset.s === i).forEach(p => { p.classList.add('hot'); p.style.stroke = (PROJ[p.dataset.p] || { color:'#5B4BD6' }).color; });
      (s.u.length ? s.u : ['hack']).forEach(id => pj.find(p => p.dataset.p === id).classList.add('hot'));
      ev.innerHTML = `<b>${s.k}</b> — ${s.n}`; }
    function focusProj(id) { clear(); board.classList.add('focus'); pj.find(p => p.dataset.p === id).classList.add('hot');
      paths.filter(p => p.dataset.p === id).forEach(p => { p.classList.add('hot'); p.style.stroke = (PROJ[id] || { color:'#5B4BD6' }).color; sk[+p.dataset.s].classList.add('hot'); });
      const P = PROJ[id]; ev.innerHTML = P ? `<b>${P.name}</b> — built with ${SKILLS.filter(s => s.u.includes(id)).map(s => s.k).join(', ')}.` : '<b>National hackathon 2024</b> — 2nd place with an AI doctor app that suggests home remedies from the symptoms people describe.'; }
    sk.forEach((b, i) => { b.onmouseenter = b.onfocus = b.onclick = () => focusSkill(i); });
    pj.forEach(b => { b.onmouseenter = b.onfocus = b.onclick = () => focusProj(b.dataset.p); });
    board.onmouseleave = () => { clear(); ev.textContent = 'Hover or tap a skill or a project.'; };
    draw(); addEventListener('resize', draw); document.fonts && document.fonts.ready.then(draw);
    // gentle intro: light up each project in turn once
    let k = 0; const ids = Object.keys(PROJ); const intro = setInterval(() => { if (board.matches(':hover')) return clearInterval(intro); if (k < ids.length) focusProj(ids[k++]); else { clear(); ev.textContent = 'Hover or tap a skill or a project.'; clearInterval(intro); } }, 1400);
  
})();

/* ---- experience ---- */
(() => {
  const SEC = document.getElementById('experience');
  const $id = i => SEC.querySelector('#' + i);

    const CH = [
      ['2026', 'Founder, and three clients at once.', ['tekodium', 'shop', 'pos', 'c21', 'coregym']],
      ['2025', 'An Agile team, a recommendation, and my Bachelor’s.', ['roscode']],
      ['2024', 'My diploma, a team of four to lead, and a hackathon podium.', ['fyp', 'darjyo']],
      ['2022', 'Where it started.', ['bsc']],
    ];
    const by = Object.fromEntries(EXP.map(x => [x.id, x]));
    const ent = x => `<article class="ent rv" data-t="${x.type}" style="--c:${x.color}">
      <div><div class="ty">${x.type === 'Client' ? 'Client work' : x.type}</div><h4>${x.org}${x.now ? '<span class="now">Now</span>' : ''}</h4><div class="role">${x.role}</div></div>
      <div class="when">${x.when}</div><p class="line">${x.line}</p>
      ${x.pts.length ? `<ul>${x.pts.map(p => `<li>${p}</li>`).join('')}</ul>` : ''}
      <div class="foot"><div class="chips">${x.tags.map(t => `<span class="chip">${t}</span>`).join('')}</div>${x.link ? `<a href="${x.link}">See the work →</a>` : ''}</div></article>`;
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
    const F = ['All', ...Object.keys(TYPES)];
    $id('filters').innerHTML = F.map((f, i) => `<button class="${i ? '' : 'on'}" data-f="${f}">${i ? `<i style="background:${TYPES[f]}"></i>` : ''}${f === 'Client' ? 'Clients' : f === 'Team' ? 'Teams' : f}</button>`).join('');
    SEC.querySelectorAll('.filters button').forEach(b => b.onclick = () => {
      SEC.querySelectorAll('.filters button').forEach(x => x.classList.toggle('on', x === b));
      SEC.querySelectorAll('.ent').forEach(e => { e.classList.toggle('hide', b.dataset.f !== 'All' && e.dataset.t !== b.dataset.f); e.classList.add('in'); });
      chaps.forEach(c => c.classList.toggle('hide', !c.querySelector('.ent:not(.hide)')));
    });
  
})();

/* ---- recognition ---- */
(() => {
  const SEC = document.getElementById('recognition');
  const $id = i => SEC.querySelector('#' + i);

    const by = Object.fromEntries(REC.map(r => [r.id, r]));
    // the real quote, split so the key phrases get highlighted in turn
    $id('letterbody').innerHTML = '<span class="gap">“…</span><mark>An invaluable contributor</mark><span class="gap">…</span> his <mark>drive to learn</mark> and <mark>ability to support those around him</mark> speak volumes about his potential.”';
    SEC.querySelector('.req').innerHTML = icon('assets/icons/ui/file-text.svg', 14, '#8E8E93') + 'Full letter on request';
    const arrow = icon('assets/icons/ui/arrow-up-right.svg', 10, 'currentColor');
    $id('list').innerHTML = ['hack', 'live', 'cert', 'bsc'].map(id => { const r = by[id];
      const tile = id === 'hack' ? `<span class="tile dark"><span class="num">2<sup>nd</sup></span></span>` : `<span class="tile">${icon(r.icon, 26, r.color)}</span>`;
      const chk = r.check.href ? `<a href="${r.check.href}" target="_blank" rel="noopener">Visit ${arrow}</a>` : /to add/.test(r.check.label) ? `<span class="todo">${r.check.label.replace(' to add', '')} — to add</span>` : 'On request';
      return `<div class="row">${tile}<div><b>${id === 'hack' ? 'Richfield National Hackathon' : r.title}</b><span class="s">${r.kind} · ${r.sub}</span></div><div class="r">${r.year === '…' ? '' : r.year + '<br>'}${chk}</div></div>`; }).join('');
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold:.3 });
    io.observe($id('paper'));
    SEC.querySelectorAll('.row').forEach((r, i) => { r.style.transitionDelay = (i * 110) + 'ms'; io.observe(r); });
  
})();

/* ---- about ---- */
(() => {
  const SEC = document.getElementById('about');
  const $id = i => SEC.querySelector('#' + i);

    Device.mount(SEC);
    const T = $id('thread'), Q = $id('qs');
    Q.innerHTML = ABOUT.qa.map(([q], i) => `<button class="q" data-i="${i}">${q}<i>↑</i></button>`).join('');
    let busy = false;
    const add = (cls, html) => { const b = document.createElement('div'); b.className = 'b ' + cls; b.innerHTML = html; T.appendChild(b); T.scrollTop = T.scrollHeight; return b; };
    function ask(i, quick) {
      if (busy) return; busy = true;
      const [q, a] = ABOUT.qa[i];
      Q.children[i].classList.add('done'); Q.children[i].querySelector('i').textContent = '✓';
      if (!quick && innerWidth <= 860) SEC.querySelector('.pw').scrollIntoView({ behavior:'smooth', block:'center' });
      add('me', q);
      const t = add('him typing', '<span></span><span></span><span></span>');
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

    const Q = [
      { k:'who', h:'I am', o:['A company hiring', 'A business owner', 'A founder', 'Just saying hi'] },
      { k:'need', h:'I need', o:['A remote engineer', 'A business system', 'An online store', 'A mobile app', 'An AI feature'] },
      { k:'when', h:'Timing', o:['As soon as possible', 'In the next few months', 'Just exploring'] },
    ];
    const S = { who:0, need:0, when:1 };
    $id('ask').innerHTML = Q.map(q => `<div><h4>${q.h}</h4><div class="opts" data-k="${q.k}">${q.o.map((o, i) => `<button data-i="${i}">${o}</button>`).join('')}</div></div>`).join('');
    $id('to').innerHTML = icon('assets/icons/ui/envelope-simple.svg', 13, 'currentColor') + CONTACT.email;
    $id('send').innerHTML = 'Open in my email ' + icon('assets/icons/ui/arrow-up-right.svg', 13, '#fff');
    $id('links').innerHTML = CONTACT.links.slice(1).map(l => l.todo ? `<span class="todo">${icon(l.icon, 15, '#C7C7CC')}${l.k} <small>to add</small></span>` : `<a href="${l.href}"${l.href.startsWith('http') ? ' target="_blank" rel="noopener"' : ''}>${icon(l.icon, 15)}${l.k}</a>`).join('');
    const lines = {
      who:['I’m hiring for a remote team', 'I run a business', 'I’m building a product', 'I came across your portfolio'],
      need:['and we’re looking for an engineer to join us', 'and I need a system to run it on — sales, stock or records', 'and I want to sell online and take card payments', 'and I need a mobile app built', 'and I’d like to add an AI feature to what we have'],
      when:['We’d like to start as soon as possible.', 'We’re planning for the next few months.', 'We’re still exploring — happy to just talk first.'],
    };
    const subj = { 0:'Remote role', 1:'New project', 2:'New project', 3:'Hello' };
    function text() {
      if (S.who === 3) return `Hi David,\n\nI came across your portfolio and wanted to say hi.\n\n`;
      return `Hi David,\n\n${lines.who[S.who]}, ${lines.need[S.need]}. ${lines.when[S.when]}\n\nA bit more about it:\n`;
    }
    let timer;
    function render(animate) {
      SEC.querySelectorAll('.opts').forEach(g => g.querySelectorAll('button').forEach(b => b.classList.toggle('on', +b.dataset.i === S[g.dataset.k])));
      const need = Q[1].o[S.need].replace(/^(A|An) /, '');
      const sj = S.who === 3 ? 'Hello from your portfolio' : `${subj[S.who]} · ${need[0].toUpperCase() + need.slice(1)}`;
      $id('subj').textContent = sj;
      const t = text(), body = $id('mailbody');
      $id('send').href = mailto(sj, t);
      clearInterval(timer);
      if (!animate) { body.innerHTML = t + '<span class="cur"></span>'; return; }
      let n = 0; timer = setInterval(() => { n += 3; body.innerHTML = t.slice(0, n) + '<span class="cur"></span>'; if (n >= t.length) clearInterval(timer); }, 16);
    }
    $id('ask').onclick = e => { const b = e.target.closest('button'); if (!b) return; const k = b.parentNode.dataset.k; S[k] = +b.dataset.i;
      // keep the sentence sensible: companies hiring want an engineer, everyone else wants something built
      if (k === 'who' && S.who === 0) S.need = 0; else if (k === 'who' && S.need === 0) S.need = 1;
      if (k === 'need' && S.need === 0 && S.who !== 3) S.who = 0; else if (k === 'need' && S.who === 0) S.who = 1;
      render(true); };
    render(false);
    new IntersectionObserver(([e], o) => { if (e.isIntersecting) { render(true); o.disconnect(); } }, { threshold:.4 }).observe(SEC.querySelector('.win'));
    const tick = () => $id('lome').textContent = `It’s ${lomeTime()} in Lomé (GMT+0)`; tick(); setInterval(tick, 10000);
  
})();

/* ---- site frame ---- */
(() => {
  const nav = document.querySelector('.topnav'), links = [...nav.querySelectorAll('.links a')];
  addEventListener('scroll', () => nav.classList.toggle('scrolled', scrollY > 10), { passive:true });
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) links.forEach(a => a.classList.toggle('on', a.getAttribute('href') === '#' + e.target.id)); }), { rootMargin:'-45% 0px -50% 0px' });
  document.querySelectorAll('main > section[id]').forEach(s => io.observe(s));
  document.getElementById('yr').textContent = new Date().getFullYear();
})();
