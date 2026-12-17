window.CC = Object.assign({ ca: '', x: '' }, window.CC || {});

(() => {
  // fine paper grain with a soft light that follows the pointer
  const c = document.getElementById('bg');
  if (c) {
    const x = c.getContext('2d');
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const tile = document.createElement('canvas'); tile.width = tile.height = 160;
    const tx = tile.getContext('2d'), img = tx.createImageData(160, 160);
    for (let i = 0; i < img.data.length; i += 4) { const v = Math.random() * 255; img.data[i] = 241; img.data[i + 1] = 234; img.data[i + 2] = 219; img.data[i + 3] = v < 200 ? 0 : (v - 200) * .55; }
    tx.putImageData(img, 0, 0);
    let w, h, pat, mouse = null, m = { x: 0, y: 0, k: 0 };
    const size = () => { w = innerWidth; h = innerHeight; c.width = w * dpr; c.height = h * dpr; x.setTransform(dpr, 0, 0, dpr, 0, 0); pat = x.createPattern(tile, 'repeat'); m.x = m.x || w / 2; m.y = m.y || h * .4; };
    size(); addEventListener('resize', size);
    addEventListener('pointermove', e => { mouse = { x: e.clientX, y: e.clientY }; }, { passive: true });
    document.addEventListener('pointerleave', () => { mouse = null; });
    const frame = () => {
      if (mouse) { m.x += (mouse.x - m.x) * .07; m.y += (mouse.y - m.y) * .07; m.k += (1 - m.k) * .04; } else m.k *= .97;
      x.clearRect(0, 0, w, h);
      x.globalAlpha = .55; x.fillStyle = pat; x.fillRect(0, 0, w, h); x.globalAlpha = 1;
      if (m.k > .01) {
        const r = Math.max(w, h) * .38, g = x.createRadialGradient(m.x, m.y, 0, m.x, m.y, r);
        g.addColorStop(0, `rgba(143,227,174,${.06 * m.k})`); g.addColorStop(1, 'rgba(143,227,174,0)');
        x.fillStyle = g; x.fillRect(0, 0, w, h);
      }
      requestAnimationFrame(frame);
    };
    requestAnimationFrame(frame);
  }

  // nav goes solid on scroll
  const nav = document.querySelector('.nav');
  const onScroll = () => nav && nav.classList.toggle('solid', scrollY > 30);
  addEventListener('scroll', onScroll, { passive: true }); onScroll();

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

// layout review switcher: only when ?v= is in the link
(() => {
  const v = new URLSearchParams(location.search).get('v');
  if (!v || !/^[abc]$/.test(v)) return;
  document.body.dataset.v = v;
  const sw = document.createElement('div'); sw.className = 'vsw';
  ['a', 'b', 'c'].forEach(k => { const a = document.createElement('a'); a.href = '?v=' + k + '#tokens'; a.textContent = k.toUpperCase(); if (k === v) a.className = 'on'; sw.append(a); });
  document.body.append(sw);
})();
