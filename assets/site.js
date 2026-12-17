window.CC = Object.assign({ ca: '', x: '' }, window.CC || {});

(() => {
  // banknote guilloche: fine engraved wave lines; the pointer lifts and bends them like a watermark under a lens
  const c = document.getElementById('bg');
  if (c) {
    const x = c.getContext('2d');
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
    let w, h, t = 0, mouse = null, m = { x: 0, y: 0, k: 0 };
    const size = () => { w = innerWidth; h = innerHeight; c.width = w * dpr; c.height = h * dpr; x.setTransform(dpr, 0, 0, dpr, 0, 0); };
    size(); addEventListener('resize', size);
    addEventListener('pointermove', e => { mouse = { x: e.clientX, y: e.clientY }; }, { passive: true });
    document.addEventListener('pointerleave', () => { mouse = null; });
    const frame = () => {
      if (!still) t += .0045;
      if (mouse) { m.x += (mouse.x - m.x) * .08; m.y += (mouse.y - m.y) * .08; m.k += (1 - m.k) * .05; } else m.k *= .96;
      x.clearRect(0, 0, w, h);
      const n = Math.round(Math.max(34, Math.min(64, h / 14))), gap = h / n, steps = Math.ceil(w / 8);
      const cx = w / 2, cy = h * .46, R = Math.max(160, Math.min(w, h) * .26);
      x.lineWidth = 1;
      for (let i = 0; i < n; i++) {
        const base = gap * (i + .5);
        x.beginPath();
        for (let j = 0; j <= steps; j++) {
          const px = j / steps * w, dx = (px - cx) / w, dy = (base - cy) / h;
          const env = Math.exp(-(dx * dx * 3.2 + dy * dy * 2.4));
          let py = base + gap * 1.9 * env * Math.sin(px / w * 22 + i * .32 + t) + gap * .9 * env * Math.sin(px / w * 60 + i * .11 - t * 1.3);
          if (m.k > .01) {
            const ex = px - m.x, ey = py - m.y, d2 = (ex * ex + ey * ey) / (R * R);
            if (d2 < 4) py += ey * Math.exp(-d2 * 1.6) * .55 * m.k;
          }
          j ? x.lineTo(px, py) : x.moveTo(px, py);
        }
        const fade = .06 + .1 * Math.exp(-Math.pow((base - cy) / h, 2) * 3);
        x.strokeStyle = `rgba(241,234,219,${fade})`;
        x.stroke();
      }
      requestAnimationFrame(frame);
    };
    requestAnimationFrame(frame);
  }

  // nav goes solid on scroll
  const nav = document.querySelector('.nav');
  const onScroll = () => nav && nav.classList.toggle('solid', scrollY > 30);
  addEventListener('scroll', onScroll, { passive: true }); onScroll();

  // 3D card tilt
  const cards = [...document.querySelectorAll('.card.tilt')];
  addEventListener('pointermove', e => {
    const nx = e.clientX / innerWidth - .5, ny = e.clientY / innerHeight - .5;
    cards.forEach(cd => {
      const r = cd.getBoundingClientRect();
      if (r.bottom < 0 || r.top > innerHeight) return;
      cd.classList.add('live');
      cd.style.setProperty('--rx', `${-ny * 26}deg`);
      cd.style.setProperty('--ry', `${nx * 34}deg`);
      const s = cd.querySelector('.sheen'); if (s) s.style.setProperty('--sx', `${50 + nx * 80}%`);
    });
  }, { passive: true });
  document.addEventListener('pointerleave', () => cards.forEach(cd => {
    cd.classList.remove('live'); cd.style.removeProperty('--rx'); cd.style.removeProperty('--ry');
  }));

  // reveal on scroll
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: .12 });
  document.querySelectorAll('.reveal').forEach(el => io.observe(el));

  // faq
  document.querySelectorAll('.q button').forEach(b => b.addEventListener('click', () => {
    const q = b.parentElement, open = q.classList.contains('open');
    document.querySelectorAll('.q.open').forEach(o => o.classList.remove('open'));
    if (!open) q.classList.add('open');
    b.setAttribute('aria-expanded', String(!open));
  }));

  // footer: X + full CA
  const ca = document.getElementById('ca');
  if (ca) {
    const v = window.CC.ca;
    if (v) {
      ca.innerHTML = `<i class="ti ti-copy" aria-hidden="true"></i><span>${v}</span>`;
      ca.addEventListener('click', () => navigator.clipboard.writeText(v).then(() => {
        const s = ca.querySelector('span'); s.textContent = 'Copied'; setTimeout(() => s.textContent = v, 1200);
      }));
    } else {
      ca.classList.add('pending');
      ca.textContent = 'CA pending launch';
    }
  }
  document.querySelectorAll('.xcontact').forEach(a => { if (window.CC.x) { const h = window.CC.x.replace('@', ''); a.href = 'https://x.com/' + h; a.textContent = '@' + h; } });
  const xl = document.getElementById('xlink');
  if (xl) {
    if (window.CC.x) { xl.href = 'https://x.com/' + window.CC.x.replace('@', ''); xl.querySelector('span').textContent = '@' + window.CC.x.replace('@', ''); }
    else { xl.removeAttribute('href'); xl.querySelector('span').textContent = 'X account soon'; }
  }
})();
