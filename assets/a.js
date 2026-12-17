
(() => {
  const st = document.querySelector('.va-story'); if (!st) return;
  const steps = [...st.querySelectorAll('.va-step')], dots = [...st.querySelectorAll('.va-prog span')];
  const bal = document.getElementById('va-bal'), badge = document.getElementById('va-badge');
  const badges = ['<i class="ti ti-ghost-2"></i>Linked', '<i class="ti ti-arrows-exchange"></i>Topped up', '<i class="ti ti-nfc"></i>Ready to tap'];
  let cur = -1, shown = 0, target = 0;
  const tick = () => { shown += (target - shown) * .12; if (Math.abs(target - shown) < .005) shown = target; bal.textContent = '$' + shown.toFixed(2); requestAnimationFrame(tick); };
  requestAnimationFrame(tick);
  const on = () => {
    const r = st.getBoundingClientRect(), p = Math.min(.999, Math.max(0, -r.top / (r.height - innerHeight)));
    const i = Math.floor(p * 3);
    if (i !== cur) {
      cur = i; st.dataset.s = i;
      steps.forEach((s, k) => s.classList.toggle('on', k === i)); dots.forEach((d, k) => d.classList.toggle('on', k <= i));
      badge.innerHTML = badges[i]; target = i === 0 ? 0 : 100;
    }
  };
  addEventListener('scroll', on, { passive: true }); on();
})();
