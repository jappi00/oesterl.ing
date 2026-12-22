// Copy button and keyboard focus: independent of the drawing below
const pings = []; // the drawing listens here
{
  const copy = document.getElementById('copy');
  const label = copy.textContent; // the page brings the texts in its language
  let reset;
  copy.addEventListener('click', async () => {
    const box = copy.getBoundingClientRect();
    pings.forEach(ping => ping(box.left, box.top + box.height / 2));
    try { await navigator.clipboard.writeText('jp@oesterl.ing'); copy.textContent = copy.dataset.done; }
    catch { copy.textContent = copy.dataset.fail; }
    clearTimeout(reset); reset = setTimeout(() => copy.textContent = label, 2500);
  });

  // The strip at the bottom: what comes next, in the colour of what comes next
  const next = document.getElementById('next'), sections = [...document.querySelectorAll('section')];
  const lang = document.getElementById('lang'), other = lang.getAttribute('href');
  let shown = null;
  const announce = () => {
    const i = Math.max(0, sections.findLastIndex(q => q.getBoundingClientRect().top < 2)), to = sections[i + 1];
    next.hidden = lang.hidden = !to;
    lang.href = i ? other + '#' + sections[i].id : other; // same section in the other language
    if (!to) { shown = null; return; }
    if (to !== shown) {
      next.href = '#' + to.id;
      next.querySelector('b').textContent = to.querySelector('.stem span').textContent + '.ing';
      next.style.background = getComputedStyle(to).getPropertyValue('--bg');
      next.classList.remove('new'); void next.offsetWidth; next.classList.add('new');
      shown = to;
    }
    const room = innerHeight - next.offsetHeight, whole = sections[i].offsetHeight - room;
    next.style.setProperty('--way', Math.min(1, Math.max(0, 1 - (to.getBoundingClientRect().top - room) / whole)).toFixed(4));
    // Once the section itself reaches the strip, it takes over.
    next.style.visibility = lang.style.visibility = to.getBoundingClientRect().top < innerHeight - next.offsetHeight + 1 ? 'hidden' : '';
  };
  addEventListener('scroll', announce, { passive: true });
  addEventListener('resize', announce);
  announce();

  // Browsers count a link as visible even when the sticky header covers it.
  addEventListener('focusin', e => {
    const section = e.target.closest('section');
    if (!section || !e.target.matches(':focus-visible')) return;
    const covered = section.querySelector('.stem').offsetHeight + 24;
    const top = e.target.getBoundingClientRect().top;
    if (top < covered) scrollBy({ top: top - covered, behavior: 'instant' });
  });
  addEventListener('load', () => setTimeout(() => document.documentElement.classList.add('smooth'), 100));
}

try { (() => {
  // Portrait as a 128 × 128 darkness map, made with scripts/portrait.html
  const FACE = 'AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAASFh8lLTAxMTExMCMAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEhUcIywyNjIvMjI5PTgyMDAwLjAvNDIiAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAArMC8vLy8wMUKOn6S0x8HT1dPOtrCvm6GDODEvHwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAYLi8uMTItLmO03tfK19LT5u7y8ujh3t7p6ePSq2YxLyAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAKjM3MjIwTpy40uHl2uPk7O3v7fDy9fb9+/Dv6uPw6rZoQzIeAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAFS4zVIV0bIjHys/c2t7Z6Ofo7en0+ffw//bw8Pb8++3y9e3RYzUyHgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACkyMHqxvcDI1c/j/f356+bg6Pbs+Pvq5e327/X//O7////x+P7qzUQ2NSAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABUvOGey7/nj5eXs6tbc3tPZ0c/j2eDm9e/k6uTz/Pf1///////9/e7r74s3OkErAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAsRJPX7/r///b2+fj65ejq8/v07efl1ufj5OLl5O/4///8+////////e7u66xPRlRiAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAUPHnI4/n///////D//f785vf2//v//v3u5vfw39fd3fP6/////////v////nu8eaGY28AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAKDBevejw9fT/////7//8///08Pvj+/////jo7OPx4svh0u7/9/////7///////f/9/GhfmAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABIwQprD9f////7/////+v/////q9vHo6Pn////k7unn6PXs9PD///////////////////qejAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAGDE0ktz///////b9///////////u5/L45+T/////+/zx7f//9Pr///////////////////OkAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAfME2Szv3//////PH6////8v////P39f/x4t/0//////399P/+8P///////////////////9VrAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAClPlMj1/////f//9v///f//////9+/q+//65eX0///////6/f///////////////////v///4sAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAALziO3Pr////////////1////////6e7j/f/+/+L7///////6//////v//////////////f//uSsAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAvMmS50////////Pjt//rz//H////87Oze///x+ej/////////////+P/////////////////VTQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAC9FebfZ///////w7fj//+H////////58+H8///4//T//////////////////////////////+xTAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAL1PC5/////////Hj8vP/3Pv//f/////17Pj//////////////////////////////////////YItAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAvMTqZ8f//////9uPk5Prn5f/////////z9P////////////////////////////////7/+f//9U4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAC80Ytv+///////30eLp7OPV//D////////3///////////////////////////////////9////aQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAASLzav9fv8/////vHgy9HP3dfk8fX///////////////v///7////////////////1///////////wLwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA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NjcwLyUiJCspLi4zPDY1Nzg+QEpGQjhFQD1IFhISEhISEhISEhISEhISEhISEhISEhISRi4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQV9LLBISEhISEhISEjRKh3JdhY+AbWVoaFVEQjc2Njo4ODQzLSssJiYuNTg0NTQ5QEJIUkFGRUdGTCcSEhISEhISEhISEhISEhISEhISEhISEhISMzgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAW1AgEhISEhISEhISEhISGEiGZl6Df46AdWlwalNEPTo3ODg5NDEwMDQtKzQ4NzI5OkJHTFhTTklIQ0ogEhISEhISEhISEhISEhISEhISEhISEhISEhISITkqAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAbFYTEhISEhISEhISEhISEhgkQYBjRm99g5OJeXN5aFZKODU8OzAvMDAwNzU2NTc4OEFESlFna2JfWlhoJBISEhISEhISEhISEhISEhISEhISEhISEhISEhISEjc2AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABDdmMaEhISEhISEhIZNTcYEhISEiNFdFhLc4l9hpSBd36IaVlHPzs/NzM0Mzs1ODY5Nz49Rk1bc3dwcmh3nCcSEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEjY4KQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABVdj8SEhISEhISEhISEhksNTotEhISEjF0VjtZmYJ9i46AeYiKX1hLP0FEPTs8QEY8PEFEQ0ZMXniFbnJ6o8UdEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEiw9NgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABUIBISEhISEhISEhISEhISEiEwNDEYEhMhMGNPQm7JjoN+iot+eH+KbVtQTkpHRkJITExKTVBWWGJ/hnh7i7+cHRISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEiNGPAAAAAAAAAAAAAAAAAAAAAAAAAAAADNoORISEhISEhISEhISEhISEhISFRwvJR4SEhISXFI0hvCghn17hYl+dX6FhmlfWVFUV19TWldcZmp5eYGDirDdnBMSEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEh1DPAAAAAAAAAAAAAAAAAAAAAAAAABfXBcSEhISEhISEhISEhISEhISEhISFyYfKxISHxVJTlL32p2HenZze35/eXiHjIV8cGlvcGxvdXiBhXd3gJ7L5JUkEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEho+PAAAAAAAAAAAAAAAAAAAAAArXUsSEhISEhISEhISEhISEhISEhISEhISFSYoMxIWEihQfP+qh31yb25wdHt6f3d7hYuFhYOGg4Z/gYB/eYytytdzIRISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhw8PwAAAAAAAAAAAAAAAAAAMD81EhISEhISEhISEhISEhISEhISEhISEhIXISQrFxISH03J/y5ucWxnZmZocXR5fHh5d31+doV7d4KGfYqasL3AdBoSEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhIzOgAAAAAAAAAAAAAAAB8gHhISEhISEhISEhISEhISEhISEhISEhISEhIYIyUsEhISEjOxEjV0a2NeX19gYmdtcnh9gn6AhISNko+RnKKinW0dEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhImOgAAAAAAAAAAABISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhMYKDUVFRQSJskWEmxsZFtZWltaWFZfZGx1fH+DhomJi4uJh4JnHRISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhIdOwAAAAAAAAASEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhItIxISGhkSYjASQnRsX1RRUU5OTk5PWFtjZmlsbm5ybGZmZB0SEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISPAAAAAASEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEiUWEhITJioUEhIYRWhgVE1KSUdHQ0VJS05SVFlXV1hXXGExEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISAAAAEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISFBISEhIYJycSEhISEk1XSkM/QkNDPjo7QURFRkZDQ0lKahISEhISEhsSEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhIAEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhIYIBISEhISEjlNQTw+PT04NTY1Njc1PD0/Q44eEhISEktcPjw1KhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhIVEhISEhISEk5COTo5NzQwLi4wMTQ7PEp+JBISEhIYTzk0MDE1NSgSEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISPkM5NDIxLiwpKCwtMDxVpzcSEhISEkcxLCclJi8yOUAgEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhIqRTcxLC0oKCYlKVGaXzIVEhISEhI7KSIfGxcdIygzPD07EhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhlENisrKSUmKiU75owSEhISEhIUOSciGhISEhMZHygvNjpBKBISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEkU0KiknIyMoJRInGBISEhISLTIkHhcSEhISEhITHCIpMDU4MhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISRTElJicnIBYSEhIWLS0qNT4tJBoUEhISEhISEhISEhgfIikwNCESEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEg==';
  const FACE_N = 128, N = 84, TAU = Math.PI * 2;
  const canvas = document.getElementById('dots'), ctx = canvas.getContext('2d');
  const ing = document.querySelector('.ing'), sections = [...document.querySelectorAll('section')];
  const phone = matchMedia('(max-width: 599px), (max-width: 900px) and (min-height: 561px)'); // PHONE, same query as in the CSS
  const theme = document.querySelector('meta[name=theme-color]');
  const calm = matchMedia('(prefers-reduced-motion: reduce)');
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  const smooth = t => t * t * (3 - 2 * t);
  let seed = 7;
  const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;

  /* Scenes: small greyscale drawings on a 84 × 84 grid. Darker means bigger dots. */
  const grey = v => `rgb(${[0, 0, 0].fill(Math.round(255 * (1 - v)))})`;
  const poly = (g, v, ...p) => { g.fillStyle = grey(v); g.beginPath(); p.forEach(q => g.lineTo(...q)); g.fill(); };
  const disc = (g, v, x, y, r, ry = r) => { g.fillStyle = grey(v); g.beginPath(); g.ellipse(x, y, r, ry, 0, 0, TAU); g.fill(); };
  const box = (g, v, x, y, w, h, r = 0) => { g.fillStyle = grey(v); g.beginPath(); g.roundRect(x, y, w, h, r); g.fill(); };
  const drawings = [
    g => { // cloud above three servers
      disc(g, .45, 28, 25, 12); disc(g, .45, 45, 18, 16); disc(g, .45, 60, 26, 11); box(g, .45, 17, 24, 53, 13, 6);
      for (let i = 0; i < 3; i++) {
        const y = 43 + i * 13.5;
        box(g, .95, 12, y, 60, 11, 2);
        disc(g, 0, 19, y + 5.5, 1.9); disc(g, 0, 25.5, y + 5.5, 1.9);
        box(g, .3, 46, y + 4, 20, 3);
      }
    },
    g => { // a week of bookings
      box(g, .95, 5, 8, 74, 11, 2);
      box(g, .95, 19, 2, 4, 9); box(g, .95, 61, 2, 4, 9);
      const booked = { '0,0': 1, '0,1': 1, '1,2': 1, '1,3': 1, '2,0': 1, '3,1': 1, '3,2': 1, '4,3': 1, '2,3': 1 };
      for (let x = 0; x < 5; x++) for (let y = 0; y < 4; y++) box(g, booked[[x, y]] ? .85 : .12, 5 + x * 15, 22 + y * 15, 14, 14);
    },
    g => { // someone looking out of an envelope
      poly(g, .3, [6, 40], [42, 10], [78, 40]);
      disc(g, .95, 29, 34, 12, 13); disc(g, .95, 55, 34, 12, 13);
      disc(g, .001, 29, 34, 9, 10); disc(g, .001, 55, 34, 9, 10);
      disc(g, 1, 32, 36, 5); disc(g, 1, 58, 36, 5);
      box(g, .62, 6, 41, 72, 37);
      poly(g, .9, [6, 41], [42, 64], [78, 41], [78, 46], [42, 69], [6, 46]);
    },
    g => { // stacked building blocks
      const cube = (x, y, s) => {
        const h = s * .5, d = s;
        poly(g, .1, [x, y], [x + s * .87, y + h], [x, y + 2 * h], [x - s * .87, y + h]);
        poly(g, .5, [x - s * .87, y + h], [x, y + 2 * h], [x, y + 2 * h + d], [x - s * .87, y + h + d]);
        poly(g, 1, [x + s * .87, y + h], [x, y + 2 * h], [x, y + 2 * h + d], [x + s * .87, y + h + d]);
      };
      const s = 17, y = 7 + s;
      cube(42 - s * .87, y + s * 1.5, s); cube(42 + s * .87, y + s * 1.5, s);
      cube(42, y, s); cube(42, y - s - 6, s); // the last one is still on its way down
    },
    g => { // editor window with code
      box(g, .95, 2, 8, 80, 68, 5); box(g, .001, 5, 20, 74, 53, 2);
      for (const x of [9, 16, 23]) disc(g, 0, x, 14, 2.3);
      const line = (y, x, ...parts) => parts.forEach(([w, v]) => { box(g, v, x, y, w, 4.6, 2); x += w + 3; });
      line(25, 10, [14, .95], [22, .4]);
      line(33, 18, [9, .6], [26, .95], [8, .4]);
      line(41, 26, [20, .4], [14, .95]);
      line(49, 26, [11, .95], [9, .6], [16, .4]);
      line(57, 18, [18, .6]);
      line(65, 10, [8, .95]); box(g, .98, 22, 63.5, 4, 7);
    },
    g => { // robot
      box(g, .8, 40.5, 6, 3, 13); disc(g, .98, 42, 6, 5);
      box(g, .6, 3, 34, 8, 20, 3); box(g, .6, 73, 34, 8, 20, 3); // ears
      box(g, .95, 11, 18, 62, 50, 10);
      box(g, .14, 17, 25, 50, 24, 7); // visor
      disc(g, 1, 30, 37, 6.5); disc(g, 1, 54, 37, 6.5);
      disc(g, 0, 32, 35, 2.2); disc(g, 0, 56, 35, 2.2);
      for (let i = 0; i < 5; i++) box(g, .001, 26 + i * 6.8, 55, 4, 7, 1); // mouth
      box(g, .7, 33, 68, 18, 6); box(g, .5, 16, 74, 52, 10, 5);
    },
    g => { // coffee
      g.lineCap = 'round';
      g.strokeStyle = grey(.35); g.lineWidth = 4;
      for (const x of [26, 38, 50]) { g.beginPath(); g.moveTo(x, 26); g.bezierCurveTo(x - 8, 19, x + 8, 13, x, 5); g.stroke(); }
      g.strokeStyle = grey(.8); g.lineWidth = 6; g.beginPath(); g.arc(62, 50, 10, -1.5, 1.6); g.stroke();
      const s = g.createLinearGradient(14, 0, 62, 0);
      s.addColorStop(0, grey(.35)); s.addColorStop(.35, grey(.6)); s.addColorStop(1, grey(1));
      g.fillStyle = s; g.beginPath(); g.roundRect(14, 34, 48, 40, [0, 0, 12, 12]); g.fill();
      disc(g, .2, 38, 34, 24, 4.5); disc(g, .95, 38, 34.6, 20, 2.8);
      box(g, .7, 6, 77, 64, 4, 2);
    },
    g => { // graduation cap
      poly(g, .5, [20, 40], [42, 51], [64, 40], [64, 60], [56, 66], [42, 69], [28, 66], [20, 60]);
      poly(g, .75, [42, 51], [64, 40], [64, 60], [56, 66], [42, 69]);
      poly(g, 0, [2, 35], [42, 55.5], [82, 35], [82, 37], [42, 57.5], [2, 37]);
      poly(g, .97, [42, 13], [82, 33], [42, 53], [2, 33]);
      g.strokeStyle = grey(0); g.lineWidth = 2; g.beginPath(); g.moveTo(42, 33); g.lineTo(73, 40); g.stroke();
      box(g, .97, 72, 41, 2.6, 21); disc(g, .97, 73.3, 63, 3.4); poly(g, .7, [71, 65], [75.6, 65], [78, 76], [68.6, 76]);
    },
    g => { // table tennis
      g.save(); g.translate(37, 40); g.rotate(-.6);
      box(g, .45, -5, 22, 10, 26, 3);
      disc(g, .98, 0, 0, 25, 27); box(g, .001, -20, 20.5, 40, 2.2);
      g.restore();
      disc(g, .8, 72, 13, 7);
    }
  ];

  const toPoints = (dark, N) => {
    const pts = [];
    for (let i = 0; i < N * N; i++) if (dark[i] > .03) {
      const x = i % N, y = i / N | 0;
      pts.push([(x + .5) / N, (y + .5) / N, Math.sqrt(dark[i]) * .6 / N]);
    }
    return pts;
  };
  const face = Float32Array.from(atob(FACE), c => c.charCodeAt(0) / 255);
  const scenes = [toPoints(face, FACE_N), ...drawings.map(draw => {
    const c = document.createElement('canvas'); c.width = c.height = N;
    const g = c.getContext('2d', { willReadFrequently: true });
    g.fillStyle = '#fff'; g.fillRect(0, 0, N, N); draw(g);
    const d = g.getImageData(0, 0, N, N).data;
    return toPoints(Float32Array.from({ length: N * N }, (_, i) => 1 - d[i * 4] / 255), N);
  })];
  const count = Math.max(...scenes.map(s => s.length));
  // Same number of dots everywhere: spare ones hide, at size 0, behind a visible one.
  scenes.forEach(s => {
    const n = s.length;
    while (s.length < count) { const q = s[rnd() * n | 0]; s.push([q[0], q[1], 0]); }
    s.forEach(q => q.k = q[0] + rnd() * .5);
    s.sort((a, b) => a.k - b.k);
  });
  const dots = Array.from({ length: count }, () => ({
    wait: rnd(), a: rnd() * TAU, far: .04 + rnd() * .16, ox: 0, oy: 0, vx: 0, vy: 0
  }));

  // Dots are stamped into a pixel buffer. Ten thousand circles as canvas paths are ten times slower on a weak phone.
  const INK = 0x2e0f1a, stamps = []; // #1a0f2e, blue first
  let scale, image, pixels, cols, rows, old = null; // old = area drawn in the last frame
  const stamp = (size, fx, fy) => { // size in 1/16, position in 1/4 of a pixel
    const r = size / 16, half = Math.ceil(r) + 1, n = half * 2 + 1, a = new Uint8Array(n * n);
    for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) {
      let hit = 0;
      for (let v = .0625; v < 1; v += .125) for (let u = .0625; u < 1; u += .125)
        if (Math.hypot(x + u - half - fx / 4 - .125, y + v - half - fy / 4 - .125) <= r) hit++;
      a[y * n + x] = hit * 255 / 64;
    }
    return { half, n, a };
  };
  const area = { l: 0, t: 0, r: 0, b: 0 };
  const dot = (x, y, r) => {
    x *= scale; y *= scale;
    const size = Math.max(1, Math.round(r * scale * 16)), px = Math.floor(x), py = Math.floor(y);
    const fx = (x - px) * 4 | 0, fy = (y - py) * 4 | 0, key = size * 16 + fy * 4 + fx;
    const { half, n, a } = stamps[key] ??= stamp(size, fx, fy), l = px - half, t = py - half;
    if (l < 0 || t < 0 || l + n > cols || t + n > rows) return; // at the very edge of the screen
    for (let v = 0, i = 0, o = t * cols + l; v < n; v++, o += cols - n) for (let u = 0; u < n; u++, i++, o++)
      if (a[i]) pixels[o] = Math.min(255, (pixels[o] >>> 24) + a[i]) << 24 | INK;
    if (l < area.l) area.l = l; if (t < area.t) area.t = t;
    if (l + n > area.r) area.r = l + n; if (t + n > area.b) area.b = t + n;
  };
  const show = () => {
    const now = area.r > area.l ? { ...area } : null, both = now && old
      ? { l: Math.min(now.l, old.l), t: Math.min(now.t, old.t), r: Math.max(now.r, old.r), b: Math.max(now.b, old.b) } : now || old;
    if (both) ctx.putImageData(image, 0, 0, both.l, both.t, both.r - both.l, both.b - both.t);
    old = now;
  };
  const wipe = () => {
    if (old) for (let y = old.t; y < old.b; y++) pixels.fill(0, y * cols + old.l, y * cols + old.r);
    area.l = cols; area.t = rows; area.r = area.b = 0;
  };

  let W, H, side, left, tops, origin;
  const measure = () => {
    scale = Math.min(devicePixelRatio || 1, 2);
    W = document.documentElement.clientWidth; H = innerHeight;
    canvas.width = cols = Math.max(1, W * scale | 0); canvas.height = rows = Math.max(1, H * scale | 0);
    image = ctx.createImageData(cols, rows); pixels = new Uint32Array(image.data.buffer); old = null;
    const word = ing.getBoundingClientRect(), gutter = parseFloat(getComputedStyle(sections[0].firstElementChild).paddingLeft);
    const bar = sections[0].firstElementChild.offsetHeight, fs = parseFloat(getComputedStyle(ing).fontSize);
    const stage = sections[0].querySelector('.stage').offsetHeight;
    const strip = parseFloat(getComputedStyle(document.documentElement).fontSize) * 3.6; // --next
    const top = phone.matches ? fs * 1.2 : bar, room = (phone.matches ? bar + stage : H - strip) - top, wide = phone.matches ? W - 2 * gutter : word.left - gutter - 24;
    side = Math.max(0, Math.min(wide, room - (phone.matches ? 0 : 16)));
    left = gutter + (wide - side) / 2;
    // The portrait stands on the bottom edge, everything else floats in the middle.
    const middle = top + (room - side) / 2;
    tops = scenes.map((_, i) => i ? (phone.matches ? middle : middle - Math.min(12, middle - top)) : top + room - side);
    origin = [word.left + fs * .13, word.top + fs * .88];
    wake();
  };

  // 0 = portrait, 1 = first project, 1.4 = on the way to the second …
  const progress = () => {
    let p = 0;
    for (let i = 1; i < sections.length; i++) p += clamp((1 - sections[i].getBoundingClientRect().top / H - .12) / (phone.matches ? .55 : .85));
    return calm.matches ? Math.floor(p + .03) : p;
  };

  const range = document.createRange();
  let current = null, pos = 0, born = null, pointer = null, rings = [], raf = 0, last = 0, tug = 0, lastY = scrollY;
  const wake = () => { if (!raf) { last = 0; raf = requestAnimationFrame(frame); } };

  function frame(now) {
    raf = 0;
    if (!tops) return; // scrolled before the fonts were ready; measure() starts it again
    const step = last ? clamp((now - last) / 16.7, 0, 2.5) : 1; last = now;
    born ??= now;
    const intro = calm.matches ? 1 : clamp((now - born - 150) / 1700);
    const goal = progress();
    pos = calm.matches ? goal : pos + (goal - pos) * (1 - Math.pow(.84, step));
    if (Math.abs(goal - pos) < .0005) pos = goal;
    const i = Math.min(scenes.length - 2, Math.floor(pos)), f = pos - i, A = scenes[i], B = scenes[i + 1];
    const reach = side * .13;
    // Dots make room for the stem that is on its way to ".ing".
    const next = sections.find(q => { const t = q.getBoundingClientRect().top; return t > 1 && t < H; });
    let word = null;
    if (next) {
      range.selectNodeContents(next.querySelector('.stem span'));
      const q = range.getBoundingClientRect(), h = q.height;
      word = [q.left, q.top + h * .08, q.right, q.top + h * .86];
    }
    // Phones: the picture comes in with its section, and its dots make way for the text that scrolls over it.
    const texts = !phone.matches ? [] : sections.map(q => [...q.querySelector('.text').children].filter(e => e.offsetHeight))
      .map(q => [q[0].getBoundingClientRect().top, q.at(-1).getBoundingClientRect().bottom])
      .filter(q => q[0] < H && q[1] > 0);
    const [topA, topB] = [i, i + 1].map(k => tops[k] + (phone.matches ? Math.max(0, sections[k].getBoundingClientRect().top) : 0));
    const here = sections.findLast(q => q.getBoundingClientRect().top < 2) || sections[0];
    if (here !== current) { current = here; theme.content = getComputedStyle(here).getPropertyValue('--bg').trim(); }
    let busy = intro < 1 || pos !== goal || rings.length > 0;
    rings = rings.filter(r => now - r.t < 1400);

    const pull = clamp(tug, -70, 70) * .035; tug = 0; // scrolling drags the dots along, some more than others
    wipe();
    for (let n = 0; n < count; n++) {
      const d = dots[n], a = A[n], b = B[n];
      if (!a[2] && !b[2]) continue; // hidden in both pictures
      const t = smooth(clamp(f * 1.45 - d.wait * .45)), arc = Math.sin(t * Math.PI) * d.far * side;
      let x = left + (a[0] + (b[0] - a[0]) * t) * side + Math.cos(d.a) * arc;
      let y = topA + (topB - topA) * t + (a[1] + (b[1] - a[1]) * t) * side + Math.sin(d.a) * arc;
      let r = (a[2] + (b[2] - a[2]) * t) * side;
      if (intro < 1) { // everything pours out of the dot in ".ing"
        const s = clamp(intro * 1.7 - d.wait * .7), e = 1 - Math.pow(1 - s, 3), swing = Math.sin(e * Math.PI) * side * .25;
        x = origin[0] + (x - origin[0]) * e + Math.cos(d.a) * swing;
        y = origin[1] + (y - origin[1]) * e + Math.sin(d.a) * swing;
        r *= Math.min(1, s * 3);
      }
      if (!calm.matches) {
        const vx = d.vx, vy = d.vy;
        if (pointer) {
          const dx = x + d.ox - pointer[0], dy = y + d.oy - pointer[1], q = Math.hypot(dx, dy) || 1;
          if (q < reach) { const push = (1 - q / reach) * 2.6 * step; d.vx += dx / q * push; d.vy += dy / q * push; }
        }
        for (const ring of rings) {
          const dx = x - ring.x, dy = y - ring.y, q = Math.hypot(dx, dy) || 1, gap = Math.abs(q - (now - ring.t) * .9);
          if (gap < 40) { const push = (1 - gap / 40) * 2.4 * step; d.vx += dx / q * push; d.vy += dy / q * push; }
        }
        if (pull) d.vy -= pull * d.wait * d.wait;
        const drag = Math.pow(.8, step);
        d.vx = (d.vx - d.ox * .07 * step) * drag; d.vy = (d.vy - d.oy * .07 * step) * drag;
        d.ox += d.vx * step; d.oy += d.vy * step;
        // Slow is not enough to stop: at the turning point of a swing it is still being pulled.
        if (Math.abs(d.vx) + Math.abs(d.vy) + Math.abs(d.vx - vx) + Math.abs(d.vy - vy) > .02) busy = true;
        x += d.ox; y += d.oy;
      }
      if (word) {
        const gap = Math.hypot(Math.max(word[0] - x, 0, x - word[2]), Math.max(word[1] - y, 0, y - word[3]));
        r *= clamp((gap - 4) / 22);
      }
      for (const q of texts) r *= clamp((Math.max(q[0] - y, y - q[1]) - 3) / 20);
      if (r > .15) dot(x, y, r);
    }
    show();
    if (busy) raf = requestAnimationFrame(frame);
  }

  const ping = (x, y) => { if (!calm.matches) { rings.push({ x, y, t: performance.now() }); wake(); } };
  // Remember the place in the text, so that turning the phone does not lose it.
  let place = [sections[0], 0], width = innerWidth;
  const remember = () => {
    const q = sections.findLast(q => q.getBoundingClientRect().top < 2) || sections[0], box = q.getBoundingClientRect();
    place = [q, clamp(-box.top / box.height)];
  };
  addEventListener('scroll', () => { tug += scrollY - lastY; lastY = scrollY; if (innerWidth === width) remember(); wake(); }, { passive: true });
  addEventListener('resize', () => {
    if (innerWidth !== width) { // not for the browser bars, which only change the height
      width = innerWidth;
      const box = place[0].getBoundingClientRect();
      scrollTo({ top: scrollY + box.top + place[1] * box.height, behavior: 'instant' });
    }
    measure();
  });
  addEventListener('pointermove', e => { if (e.pointerType === 'mouse') { pointer = [e.clientX, e.clientY]; wake(); } }, { passive: true });
  document.documentElement.addEventListener('pointerleave', () => { pointer = null; wake(); });
  addEventListener('click', e => { if (!e.target.closest('a, button')) ping(e.clientX, e.clientY); });

  pings.push(ping);

  // The browser may drop the drawing (graphics reset, tab in the background). At rest nobody would redraw it.
  canvas.addEventListener('contextrestored', () => { if (tops) measure(); });
  document.addEventListener('visibilitychange', () => { if (!document.hidden) wake(); });

  document.fonts.ready.then(() => { measure(); pos = progress(); });
})(); } catch (error) { // no drawing: show the photo instead
  console.warn(error);
  document.getElementById('dots').style.display = 'none';
  document.getElementById('photo').hidden = false;
}
