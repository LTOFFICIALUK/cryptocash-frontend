
(() => {
  // drifting light particles; they lean toward the pointer
  const c = document.getElementById('bg3');
  if (c) {
    const x = c.getContext('2d'), dpr = Math.min(devicePixelRatio || 1, 2);
    let w, h, m = null, P = [];
    const size = () => { w = innerWidth; h = innerHeight; c.width = w * dpr; c.height = h * dpr; x.setTransform(dpr, 0, 0, dpr, 0, 0); P = Array.from({ length: Math.round(w * h / 9000) }, () => ({ x: Math.random() * w, y: Math.random() * h, vx: (Math.random() - .5) * .15, vy: -.08 - Math.random() * .22, r: Math.random() < .12 ? 1.6 : .9, a: .15 + Math.random() * .5 })); };
    size(); addEventListener('resize', size);
    addEventListener('pointermove', e => { m = { x: e.clientX, y: e.clientY }; }, { passive: true });
    document.addEventListener('pointerleave', () => m = null);
    const f = () => {
      x.clearRect(0, 0, w, h);
      for (const p of P) {
        if (m) { const dx = m.x - p.x, dy = m.y - p.y, d = Math.hypot(dx, dy); if (d < 220) { p.vx += dx / d * .012; p.vy += dy / d * .012; } }
        p.vx *= .985; p.vy = p.vy * .985 - .002; p.x += p.vx; p.y += p.vy;
        if (p.y < -5) { p.y = h + 5; p.x = Math.random() * w; } if (p.x < -5) p.x = w + 5; if (p.x > w + 5) p.x = -5;
        x.fillStyle = `rgba(200,216,255,${p.a})`; x.beginPath(); x.arc(p.x, p.y, p.r, 0, 6.283); x.fill();
      }
      requestAnimationFrame(f);
    };
    requestAnimationFrame(f);
  }
  // hero card lifts flat and scales up as you scroll
  const z = document.getElementById('vc-cz'), card = z && z.querySelector('.vc-card');
  if (card) { const on = () => { const p = Math.min(1, Math.max(0, scrollY / (innerHeight * .7))); card.style.transform = `perspective(1400px) rotateX(${18 - 18 * p}deg) scale(${1 + .12 * p})`; z.style.transform = `translateY(${-p * 40}px)`; }; addEventListener('scroll', on, { passive: true }); on(); }
})();
