const $ = (s) => document.querySelector(s);
const $$ = (s) => [...document.querySelectorAll(s)];
const reduced = matchMedia('(prefers-reduced-motion: reduce)');

// Conservar el regreso de entrada.js al abrir desde la sala o el catálogo.
function placeReturn() {
  const back = $('#return-to-monitor');
  if (!back) return;
  if (back.pathname === '/my-services/' && !document.referrer.startsWith(back.origin + back.pathname)) {
    back.href = '../#demos';
    back.querySelector('span').textContent = 'Volver al catálogo';
  }
  $('#return a').replaceWith(back);
}
document.addEventListener('DOMContentLoaded', placeReturn, { once: true });
const menu = $('#menu'),
  toggle = $('#toggle');
function expand(open) {
  toggle.setAttribute('aria-expanded', String(open));
  menu.classList.toggle('open', open);
}
toggle.onclick = () => {
  expand(!menu.classList.contains('open'));
  if (menu.classList.contains('open')) menu.querySelector('a').focus();
};
document.addEventListener('click', (e) => {
  if (!toggle.contains(e.target)) expand(false);
});
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && menu.classList.contains('open')) {
    expand(false);
    toggle.focus();
  }
});
document.addEventListener('focusin', (e) => {
  if (!e.target.closest('header')) expand(false);
});

const slides = [
  [
    'Melozal · Valle del Maule',
    'Viña<br>Lacre <em>Rojo</em>',
    'Vinos de la familia Muñoz Villalobos, sellados a mano en San Javier de Loncomilla.',
    'Explorar vinos en 3D',
    '#vinos',
    'cube',
  ],
  [
    'Familia Muñoz Villalobos',
    'El sello<br>de <em>la casa</em>',
    'Una cuchara, lacre caliente y un oficio que se aprende en familia.',
    'Conocer la historia',
    '#familia',
    'pin',
  ],
  [
    'Enoturismo en Melozal',
    'Visita<br>la <em>viña</em>',
    'Camina entre las parras, conoce la bodega y prueba los vinos de la familia.',
    'Planifica tu visita',
    '#visitas',
    'cal',
  ],
];
let slide = 0;
function show(n) {
  slide = (n + slides.length) % slides.length;
  const [kicker, title, body, action, href, icon] = slides[slide];
  $$('.landscape img').forEach((img, i) => img.classList.toggle('active', i === slide));
  $('.intro .kicker').textContent = kicker;
  $('h1').innerHTML = title;
  $('.lede').textContent = body;
  $('.intro .cta span').textContent = action;
  $('.intro .cta').href = href;
  $('.intro use').setAttribute('href', '#' + icon);
  $('#page').textContent = '0' + (slide + 1);
  $('.pager').style.setProperty('--progress', slide * 100 + '%');
  if (!reduced.matches)
    $('.intro').animate(
      [
        { opacity: 0.2, transform: 'translateY(9px)' },
        { opacity: 1, transform: 'none' },
      ],
      { duration: 450, easing: 'ease-out' },
    );
}
$('#prev').onclick = () => show(slide - 1);
$('#next').onclick = () => show(slide + 1);
$('.pager').onkeydown = (e) => {
  if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') show(slide + (e.key === 'ArrowRight' ? 1 : -1));
};
let touch;
$('.hero').addEventListener(
  'touchstart',
  (e) => (touch = e.touches.length === 1 ? e.touches[0] : null),
  { passive: true },
);
$('.hero').addEventListener(
  'touchend',
  (e) => {
    if (!touch) return;
    const dx = e.changedTouches[0].clientX - touch.clientX,
      dy = e.changedTouches[0].clientY - touch.clientY;
    if (Math.abs(dx) > 55 && Math.abs(dx) > Math.abs(dy) * 2) show(slide - Math.sign(dx));
    touch = null;
  },
  { passive: true },
);

const wines = [
  ['Merlot', $('#notes p').textContent, $('dd').textContent, '16–18 °C', 'vino-tinto-merlot'],
  [
    'Cabernet Franc',
    'Tinto vegano con notas de frambuesa, grosella y pimiento asado. Tiene un final fresco y especiado.',
    'Pizza o pasta con salsa intensa',
    '16–18 °C',
    'cabernet-franc-vegano',
  ],
  [
    'Torontel',
    'Blanco de color dorado pálido. Recuerda al jazmín y al durazno, con un toque cítrico.',
    'Ceviche o mariscos',
    '8–10 °C',
    'vino-blanco-torontel',
  ],
];
let selected = 0,
  viewer;
const tabs = $$('.tabs button');
tabs.forEach(
  (btn, i) =>
    (btn.onclick = () => {
      if (i === selected) return;
      selected = i;
      tabs.forEach((tab, j) => tab.setAttribute('aria-pressed', j === i));
      const [name, description, food, temp, path] = wines[i];
      $('h3').textContent = name;
      $('#notes p').textContent = description;
      $$('dd')[0].textContent = food;
      $$('dd')[1].textContent = temp;
      $('#shop').href = 'https://lacrerojo.cl/producto/' + path + '/';
      viewer?.choose(i);
      if (!reduced.matches) $('#notes').animate([{ opacity: 0.25 }, { opacity: 1 }], { duration: 330 });
    }),
);
const canvas = $('canvas');
function fallback() {
  canvas.hidden = $('#tools').hidden = true;
  $('#poster').hidden = false;
  $('#hint').textContent = 'Imagen ilustrativa · Merlot';
  viewer = null;
}
const observer = new IntersectionObserver(
  async (entries) => {
    if (!entries[0].isIntersecting) return;
    observer.disconnect();
    try {
      if (!window.WebGL2RenderingContext) return fallback();
      const { create } = await import('./botella.js');
      await document.fonts.ready;
      canvas.hidden = false;
      viewer = create(canvas, wines, selected);
      $('#poster').hidden = true;
      $('#tools').hidden = false;
      $('#hint').textContent = 'Arrastra para girar · Modelo ilustrativo';
      canvas.addEventListener('webglcontextlost', fallback);
    } catch {
      fallback();
    }
  },
  { rootMargin: '300px' },
);
observer.observe($('.studio'));

const dialog = $('dialog'),
  message = $('textarea'),
  date = $('#date');
const today = () =>
  new Intl.DateTimeFormat('sv-SE', { timeZone: 'America/Santiago' }).format(new Date());
date.min = today();
date.onfocus = () => (date.min = today());
$('form').onsubmit = (e) => {
  e.preventDefault();
  date.min = today();
  if (!e.target.reportValidity()) return;
  const day = new Date(date.value + 'T12:00:00').toLocaleDateString('es-CL', { dateStyle: 'long' });
  const count = Number($('#people').value);
  message.value =
    '¡Hola, Viña Lacre Rojo! Me interesa la experiencia «' +
    $('#experience').value +
    '» para el ' +
    day +
    ', para ' +
    count +
    (count === 1 ? ' persona' : ' personas') +
    '. ¿Qué horarios tienen disponibles y cuál sería el valor total?';
  $('#send').href = 'https://wa.me/56982157677?text=' + encodeURIComponent(message.value);
  $('#copy').textContent = 'Copiar mensaje';
  dialog.showModal();
};
$('#copy').onclick = async () => {
  try {
    await navigator.clipboard.writeText(message.value);
    $('#copy').textContent = 'Mensaje copiado';
  } catch {
    message.focus();
    message.select();
    $('#copy').textContent = 'Texto seleccionado para copiar';
  }
};
$('#close').onclick = () => dialog.close();
dialog.onclick = (e) => {
  if (e.target === dialog) {
    const { left, right, top, bottom } = dialog.getBoundingClientRect();
    if (e.clientX < left || e.clientX > right || e.clientY < top || e.clientY > bottom) dialog.close();
  }
};
