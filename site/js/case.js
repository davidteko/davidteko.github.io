// Shared case-study sheet used by all Client work variants.
(function () {
  const veil = document.createElement('div');
  veil.className = 'veil';
  veil.innerHTML = '<article class="case" role="dialog" aria-modal="true"></article>';
  document.body.appendChild(veil);
  const box = veil.querySelector('.case');

  window.device = w => w.device === 'phone'
    ? `<div class="iphone"><div class="scr">${w.screen}</div></div>`
    : `<div class="laptop"><div class="lid"><div class="scr">${w.screen}</div></div><div class="base"></div></div>`;

  const gallery = w => `<div class="visual gallery">
      <div class="main-shot"><img id="gal-img" src="${w.shots[0].src}" alt="${w.shots[0].cap}"></div>
      <div class="cap"><b id="gal-cap">${w.shots[0].cap}</b><span>${w.capNote || 'Demo data · real software'}</span></div>
      <div class="thumbs">${w.shots.map((s, i) => `<button class="${i ? '' : 'on'}" data-i="${i}" aria-label="${s.cap}"><img src="${s.src}" alt=""></button>`).join('')}</div>
    </div>`;

  window.openCase = id => {
    const w = WORK.find(x => x.id === id);
    box.innerHTML = `<button class="x" aria-label="Close"><svg viewBox="0 0 16 16" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M3.5 3.5l9 9M12.5 3.5l-9 9"/></svg></button>
      <div class="meta">${w.icon}<div><b>${w.client}</b><div style="color:#6E6E73;font-size:14px">${w.sector} · ${w.year}</div></div>${w.real ? '<span class="real-badge" style="margin-left:auto;margin-right:48px">Real screenshots</span>' : ''}</div>
      <h3>${w.title}</h3><div class="sub">${w.oneLiner}${w.live ? ` <a href="${w.live}" target="_blank" rel="noopener" style="color:#185FA5;font-weight:600;white-space:nowrap">Visit the live site <svg viewBox="0 0 16 16" width="12" height="12" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="vertical-align:-1px"><path d="M5 11l6-6M6 5h5v5"/></svg></a>` : ''}</div>
      ${w.shots ? gallery(w) : `<div class="visual">${device(w)}</div>`}
      ${w.metrics ? `<div class="numbers">${w.metrics.map(m => `<div><b>${m[0]}</b><span>${m[1]}</span></div>`).join('')}</div>` : ''}
      <div class="cols"><div><h4>The problem</h4><p>${w.problem}</p></div><div><h4>What I built</h4><ul>${w.built.map(b => `<li>${b}</li>`).join('')}</ul></div><div><h4>The result</h4><p>${w.result}</p></div></div>
      ${w.highlights ? `<h4 class="sec4">Engineering highlights</h4><div class="hl">${w.highlights.map(h => `<div>${h}</div>`).join('')}</div>` : ''}
      <div class="stack">${w.stack.map(s => `<span class="chip">${s}</span>`).join('')}</div>
      <p class="note">${w.note ? w.note : w.shots ? 'Screenshots from the real system running locally with made-up demo data. No customer data is shown.' : 'Interface shown is illustrative. Real screenshots go here.'}</p>`;
    if (w.shots) box.querySelectorAll('.thumbs button').forEach(b => b.onclick = () => {
      const s = w.shots[+b.dataset.i]; const img = box.querySelector('#gal-img');
      img.src = s.src; img.alt = s.cap; box.querySelector('#gal-cap').textContent = s.cap;
      box.querySelectorAll('.thumbs button').forEach(x => x.classList.toggle('on', x === b));
    });
    box.scrollTop = 0;
    veil.classList.add('open'); document.body.style.overflow = 'hidden';
  };
  const close = () => { veil.classList.remove('open'); document.body.style.overflow = ''; };
  veil.addEventListener('click', e => { if (e.target === veil || e.target.closest('.x')) close(); });
  addEventListener('keydown', e => { if (e.key === 'Escape') close(); });
})();
