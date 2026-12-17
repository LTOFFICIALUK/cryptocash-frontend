
(() => {
  // dot field: dots swell and turn signal orange near the pointer
  const c = document.getElementById('bg2');
  if (c) {
    const x = c.getContext('2d'), dpr = Math.min(devicePixelRatio || 1, 2), G = 30;
    let w, h, m = { x: -999, y: -999 }, s = { x: -999, y: -999 };
    const size = () => { w = innerWidth; h = innerHeight; c.width = w * dpr; c.height = h * dpr; x.setTransform(dpr, 0, 0, dpr, 0, 0); };
    size(); addEventListener('resize', size);
    addEventListener('pointermove', e => { m = { x: e.clientX, y: e.clientY }; }, { passive: true });
    const f = () => {
      s.x += (m.x - s.x) * .12; s.y += (m.y - s.y) * .12;
      x.clearRect(0, 0, w, h);
      for (let gx = G / 2; gx < w; gx += G) for (let gy = G / 2; gy < h; gy += G) {
        const d = Math.hypot(gx - s.x, gy - s.y), k = Math.max(0, 1 - d / 190);
        x.fillStyle = k > .02 ? `rgba(255,91,31,${.25 + k * .75})` : 'rgba(237,235,230,.13)';
        const r = 1 + k * 2.4; x.fillRect(gx - r / 2, gy - r / 2, r, r);
      }
      requestAnimationFrame(f);
    };
    requestAnimationFrame(f);
  }
  // ticker band moves with scroll
  const tr = document.querySelector('.vb-track');
  if (tr) { const on = () => { tr.style.transform = `translateX(${-(scrollY * .6) % (tr.scrollWidth / 2)}px)`; }; addEventListener('scroll', on, { passive: true }); on(); }
  // headline slides sideways with scroll
  const t = document.querySelector('.vb-slidetxt');
  if (t) { const on = () => { const r = t.getBoundingClientRect(); t.style.transform = `translateX(${(r.top - innerHeight) * .5}px)`; }; addEventListener('scroll', on, { passive: true }); on(); }
})();
