{
const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

/* Soft mouse-following light */
const cv = $('#light'), ctx = cv.getContext('2d');
let W, H, mx = innerWidth / 2, my = innerHeight * .35, tx = mx, ty = my, raf = 0;
const dpr = Math.min(devicePixelRatio || 1, 2);
function size() { W = innerWidth; H = innerHeight; cv.width = W * dpr; cv.height = H * dpr; cv.style.width = W + 'px'; cv.style.height = H + 'px'; ctx.setTransform(dpr, 0, 0, dpr, 0, 0); draw(); }
function blob(x, y, r, col) { const g = ctx.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, col); g.addColorStop(1, 'rgba(243,243,241,0)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); }
function draw() {
  ctx.clearRect(0, 0, W, H);
  const r = Math.max(W, H) * .45;
  blob(mx - W * .12, my - 40, r, 'rgba(207,198,244,.55)');
  blob(mx + W * .14, my + 60, r * .9, 'rgba(184,224,201,.5)');
  blob(mx, my + H * .25, r * .7, 'rgba(244,185,163,.32)');
}
function loop() { mx += (tx - mx) * .08; my += (ty - my) * .08; draw(); raf = (Math.abs(tx - mx) + Math.abs(ty - my) > .5) ? requestAnimationFrame(loop) : 0; }
addEventListener('resize', size);
size();

const fan = $('#fan');
if (fan) fan.style.transform = 'rotateX(8deg)';
addEventListener('pointermove', e => {
  if (reduce) return;
  tx = e.clientX; ty = e.clientY;
  if (!raf) raf = requestAnimationFrame(loop);
});

/* FAQ */
const FAQ = [
  ['No KYC', 'Is there KYC?', 'No. There is no KYC. No ID upload, no selfie check and no bank account. Your card is registered to your mobile number and that is all we ask.'],
  ['No KYC', 'Do I need ID or a bank account?', 'No. You need a Phantom wallet, something on Solana to top up with, and your mobile number.'],
  ['No KYC', 'Will I be asked for ID later?', 'No. Getting, topping up and using your card never asks for documents.'],
  ['Getting started', 'Which wallet can I use?', 'Phantom. Sign in by signing a message. It is free and moves no money.'],
  ['Getting started', 'How fast is it?', 'Your card is ready in about a minute. It switches on a few minutes after its first top-up.'],
  ['Topping up', 'What can I top up with?', 'USDC directly, or SOL and any Solana token Jupiter can swap to USDC, tokenized stocks and gold included. Phantom shows you the swap before you sign.'],
  ['Topping up', 'Can I pay from another wallet?', 'Yes. Every checkout also has a QR code you can pay with USDC on Solana from any wallet.'],
  ['Topping up', 'What are the fees?', 'A one-time card fee and a percentage on each top-up. The Fees page shows both, and your exact total shows before you pay.'],
  ['Topping up', 'What if a payment fails?', 'Your money is never lost. If a card or top-up fails, the amount is held for you and retried until it lands.'],
  ['Using your card', 'Where does the card work?', 'Online checkouts, Apple Pay and Google Pay.'],
  ['Using your card', 'Does this card work with subscription based purchases?', 'Yes. Use it for monthly and yearly subscriptions, for example an X Premium subscription. Keep enough on your card for each renewal and top up any time.'],
  ['Using your card', 'Are there limits?', 'No top-up limit. Spending up to $10,000 per payment and $300,000 a month, Apple Pay and Google Pay included.'],
  ['Using your card', 'How do I see my card number?', 'Tap Show card details in the app to see the number, expiry and CVV.'],
  ['Using your card', 'A shop asked me for a code. Where is it?', 'One-time verification codes appear in the app under Verification codes.'],
  ['Using your card', 'Can I freeze my card?', 'Yes. Freeze it in one tap and unfreeze it when you need it.'],
  ['Safety', 'Do you hold my crypto?', 'No. Your tokens stay in Phantom until you top up. Only the amount you pay is loaded to the card.'],
  ['Safety', 'Will you ever ask for my seed phrase?', 'Never. Nobody legitimate will. Only use cryptocash.fun.']
];
const plus = '<i aria-hidden="true"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#0C0D10" stroke-width="2.2" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg></i>';
const item = f => `<details><summary>${esc(f[1])}${plus}</summary><p class="muted">${esc(f[2])}</p></details>`;
const faqList = $('#faqList');
if (faqList) faqList.innerHTML = [0, 5, 7, 9, 10].map(i => item(FAQ[i])).join('');

const faqAll = $('#faqAll');
if (faqAll) {
  let cat = 'All', q = '';
  const cats = ['All', ...new Set(FAQ.map(f => f[0]))];
  $('#cats').innerHTML = cats.map(c => `<button type="button" data-c="${esc(c)}" class="${c === 'All' ? 'on' : ''}">${esc(c)}</button>`).join('');
  const render = () => {
    const hit = FAQ.filter(f => (cat === 'All' || f[0] === cat) && (f[1] + ' ' + f[2]).toLowerCase().includes(q));
    const groups = [...new Set(hit.map(f => f[0]))];
    faqAll.innerHTML = groups.map(g => `<div class="fgroup"><h3>${esc(g)}</h3><div class="faq">${hit.filter(f => f[0] === g).map(item).join('')}</div></div>`).join('');
    $('#empty').style.display = hit.length ? 'none' : 'block';
  };
  $('#cats').addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    cat = b.dataset.c; $$('#cats button').forEach(x => x.classList.toggle('on', x === b)); render();
  });
  $('#faqSearch').addEventListener('input', e => { q = e.target.value.trim().toLowerCase(); render(); });
  render();
}

/* Dashboard demo */
const dcard = $('#dcard');
if (dcard) {
  const pan = $('#pan');
  let shown = false;
  $('#reveal').addEventListener('click', e => {
    shown = !shown;
    pan.textContent = shown ? 'Shown only in your app' : '•••• •••• •••• 4821';
    e.currentTarget.querySelector('span').textContent = shown ? 'Hide' : 'Reveal';
  });
  $('#freeze').addEventListener('click', e => {
    const f = dcard.classList.toggle('frozen');
    e.currentTarget.querySelector('span').textContent = f ? 'Unfreeze' : 'Freeze';
  });
  const dt = $('#dtop'); if (dt) dt.addEventListener('click', () => { location.href = '/app'; });
}

/* Live fees */
const CC = window.CC || {};
if ($$('[data-fee]').length && CC.api) {
  const usd = n => '$' + Number(n).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  fetch(CC.api + '/api/pricing').then(r => r.json()).then(p => {
    const v = { card: usd(p.card_issue_usd), load: '+' + p.topup_fee_percent + '%', min: usd(p.topup_min_usd), close: Number(p.close_fee_usd) ? usd(p.close_fee_usd) : 'No fee' };
    $$('[data-fee]').forEach(el => { if (v[el.dataset.fee]) el.textContent = v[el.dataset.fee]; });
  }).catch(() => {});
}

/* Footer: X and full CA */
const xh = (CC.x || '').replace('@', '');
$$('.xask').forEach(a => { if (xh) a.href = 'https://x.com/' + xh; else a.removeAttribute('href'); });
const xl = $('#xlink');
if (xl) { if (xh) { xl.href = 'https://x.com/' + xh; xl.querySelector('span').textContent = '@' + xh; } else { xl.removeAttribute('href'); xl.querySelector('span').textContent = 'X account soon'; } }
const ca = $('#ca');
if (ca) {
  if (CC.ca) {
    ca.textContent = CC.ca; ca.title = 'Copy'; ca.style.cursor = 'pointer';
    ca.addEventListener('click', () => navigator.clipboard.writeText(CC.ca).then(() => { ca.textContent = 'Copied'; setTimeout(() => ca.textContent = CC.ca, 1200); }));
  } else ca.textContent = 'CA pending launch';
}

/* Docs nav: highlight current section */
const dn = $$('.doc-nav a[href^="#"]');
if (dn.length) {
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) dn.forEach(a => a.classList.toggle('on', a.getAttribute('href') === '#' + e.target.id)); }), { rootMargin: '-30% 0px -60% 0px' });
  dn.forEach(a => { const t = document.querySelector(a.getAttribute('href')); if (t) io.observe(t); });
}
}
