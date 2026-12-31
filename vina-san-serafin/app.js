const $ = (s) => document.querySelector(s);
const $$ = (s) => [...document.querySelectorAll(s)];
document.addEventListener(
  'DOMContentLoaded',
  () => {
    const link = $('#return-to-monitor');
    if (!link) return;
    if (
      link.pathname === '/my-services/' &&
      !document.referrer.startsWith(link.origin + link.pathname)
    ) {
      link.href = '../#demos';
      link.querySelector('span').textContent = 'Volver al catálogo';
    }
    $('.demo a').replaceWith(link);
  },
  { once: true },
);
const toggle = $('#toggle'),
  menu = $('nav');
function expand(open) {
  toggle.setAttribute('aria-expanded', String(open));
  menu.classList.toggle('open', open);
  toggle.querySelector('use').setAttribute('href', open ? '#x' : '#bars');
}
toggle.onclick = () => {
  expand(!menu.classList.contains('open'));
  if (menu.classList.contains('open')) menu.querySelector('a').focus();
};
document.addEventListener('click', (e) => {
  if (!toggle.contains(e.target)) expand(false);
});
document.addEventListener('focusin', (e) => {
  if (!e.target.closest('header')) expand(false);
});
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && menu.classList.contains('open')) {
    expand(false);
    toggle.focus();
  }
});
const grapes = ['Semillón', 'Carménère', 'País'];
const colors = ['#99651d', '#893238', '#215a48'];
const picks = $$('.choices select');
const canvas = $('canvas');
const whats = (text) => 'https://wa.me/56984073718?text=' + encodeURIComponent(text);
let viewer;
const cards = $$('.product img');
function fallback(selection) {
  const mixed = selection.some((value, i) => value !== i);
  $('#poster').hidden = !canvas.hidden || mixed;
  $('#still').hidden = !canvas.hidden || !mixed;
  if (!$('#still').hidden) $('#still').replaceChildren(...selection.map((i) => cards[i].cloneNode()));
}
function update() {
  const selection = picks.map((s) => Number(s.value));
  picks.forEach((s, i) => s.parentElement.style.setProperty('--tone', colors[selection[i]]));
  const summary = grapes
    .map((name, i) => {
      const count = selection.filter((n) => n === i).length;
      return count ? count + ' × ' + name : '';
    })
    .filter(Boolean)
    .join(', ');
  $('#total').textContent = ['', 'Una cepa', 'Dos cepas', 'Tres cepas'][new Set(selection).size];
  $('#ask').href = whats(
    '¡Hola, Viña San Serafín! Me gustaría consultar por esta selección de tres botellas: ' +
      summary +
      '. ¿Qué cosechas y presentaciones tienen disponibles y cuánto costarían? Gracias.',
  );
  fallback(selection);
  if (!canvas.hidden) viewer?.(selection);
}
picks.forEach((s) => (s.onchange = update));
$('#clear').onclick = () => {
  picks.forEach((s, i) => (s.value = i));
  update();
};
$$('.include').forEach(
  (btn, i) =>
    (btn.onclick = () => {
      picks[0].value = i;
      update();
    }),
);
update();

const dialog = $('dialog');
$$('.contact').forEach(
  (btn, i) =>
    (btn.onclick = () => {
      $('#chat').href = whats(
        i
          ? '¡Hola! ¿Qué fechas tienen disponibles para visitar Viña San Serafín en Melozal?'
          : '¡Hola, Viña San Serafín! Me gustaría saber más sobre sus vinos.',
      );
      dialog.showModal();
    }),
);
$('#close').onclick = () => dialog.close();

function active(on) {
  canvas.hidden = $('.controls').hidden = !on;
  fallback(picks.map((s) => Number(s.value)));
}
async function init() {
  const context = canvas.getContext('webgl2', { alpha: true, antialias: true });
  if (!context) return;
  try {
    const [{ create }] = await Promise.all([
      import('./caja.js'),
      $('.land img').decode(),
      document.fonts.load('500 40px News'),
      document.fonts.load('italic 520 40px News'),
    ]);
    viewer = create(canvas, context, $('.land img'));
    active(true);
    update();
    canvas.addEventListener('webglcontextlost', () => active(false));
    canvas.addEventListener('webglcontextrestored', () => {
      active(true);
      update();
    });
  } catch (error) {
    active(false);
    console.warn('Estuche ilustrativo', error);
  }
}
if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver(
    (entries) => {
      if (entries.some((e) => e.isIntersecting)) {
        observer.disconnect();
        init();
      }
    },
    { rootMargin: '350px' },
  );
  observer.observe($('.stage'));
} else init();
