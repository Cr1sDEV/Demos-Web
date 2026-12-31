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
const dishes = $$('article');
for (const button of $$('.tabs button')) {
  button.onclick = () => {
    for (const tab of $$('.tabs button')) tab.setAttribute('aria-pressed', tab === button);
    for (const dish of dishes)
      dish.hidden = button.dataset.kind !== 'todo' && dish.dataset.group !== button.dataset.kind;
  };
}

const key = 'anago-izakaya-favoritos-v1';
let saved = new Set();
try {
  const ids = JSON.parse(localStorage.getItem(key));
  if (Array.isArray(ids)) saved = new Set(dishes.map((d) => d.id).filter((id) => ids.includes(id)));
} catch {}
const dialog = $('dialog'),
  form = $('#book'),
  fields = form.elements;
const icon = (name) => '<svg aria-hidden="true"><use href="#' + name + '"/></svg>';
const title = (d) => d.querySelector('h3').textContent;
const selection = () => dishes.filter((d) => saved.has(d.id));
function change(dish) {
  if (saved.has(dish.id)) saved.delete(dish.id);
  else saved.add(dish.id);
  try {
    localStorage.setItem(key, JSON.stringify([...saved]));
  } catch {}
  sync();
}
for (const dish of dishes) {
  const button = document.createElement('button');
  button.className = 'round';
  button.innerHTML = icon('heart');
  button.onclick = () => change(dish);
  dish.append(button);
}
function sync() {
  const count = $('.faves span');
  count.textContent = saved.size;
  count.hidden = !saved.size;
  $('.right .faves').setAttribute('aria-label', 'Ver mis favoritos (' + saved.size + ')');
  for (const dish of dishes) {
    const on = saved.has(dish.id),
      b = dish.querySelector('button');
    b.setAttribute('aria-pressed', on);
    b.setAttribute('aria-label', title(dish) + ' en mis favoritos');
  }
  const list = $('#list');
  list.replaceChildren();
  if (!saved.size) list.innerHTML = '<p>Toca el corazón de un plato para guardarlo aquí.</p>';
  for (const dish of selection()) {
    const row = document.createElement('div'),
      remove = document.createElement('button'),
      img = dish.querySelector('img').cloneNode();
    img.width = img.height = 52;
    img.alt = '';
    row.className = 'item';
    remove.className = 'round';
    remove.innerHTML = icon('x');
    remove.setAttribute('aria-label', 'Quitar ' + title(dish));
    remove.onclick = () => {
      change(dish);
      ($('#list button') || $('#saved .link')).focus();
    };
    row.append(img, title(dish), remove);
    list.append(row);
  }
  $('#include').hidden = !saved.size;
}
sync();
function show(panel, heading) {
  for (const view of ['saved', 'book', 'preview']) $('#' + view).hidden = view !== panel;
  $('#title').textContent = heading;
  if (!dialog.open) dialog.showModal();
  dialog.scrollTop = 0;
  $('#close').focus({ preventScroll: true });
}
$('#close').onclick = () => dialog.close();
$('#saved a').onclick = () => dialog.close();
for (const button of $$('.faves')) button.onclick = () => show('saved', 'Mis favoritos');
const today = () =>
  new Intl.DateTimeFormat('sv-SE', { timeZone: 'America/Santiago' }).format(new Date());
function booking() {
  fields.date.min = today();
  show('book', 'Reservar mesa');
}
for (const button of $$('.reserve, #edit')) button.onclick = booking;
const date = fields.date;
date.oninput = () => {
  const day = new Date(date.value + 'T12:00:00').getDay();
  date.setCustomValidity(day < 2 ? 'Elige un día de martes a sábado.' : '');
};
form.onsubmit = (e) => {
  e.preventDefault();
  date.min = today();
  date.oninput();
  if (!form.reportValidity()) return;
  const when = new Date(date.value + 'T12:00:00').toLocaleDateString('es-CL', { dateStyle: 'full' });
  const n = fields.guests.valueAsNumber;
  const dishesText =
    saved.size && fields.favorites.checked
      ? ' También me gustaría consultar por estos platos: ' + selection().map(title).join(', ') + '.'
      : '';
  const message =
    '¡Hola, Anago San Javier! ¿Tienen mesa para ' +
    n +
    (n === 1 ? ' persona' : ' personas') +
    ' el ' +
    when +
    ' para ' +
    (fields.shift.value === 'Cena' ? 'la cena' : 'el almuerzo') +
    '?' +
    dishesText +
    ' ¡Gracias!';
  $('textarea').value = message;
  $('#send').href = 'https://wa.me/56942200096?text=' + encodeURIComponent(message);
  $('#copy').textContent = 'Copiar mensaje';
  show('preview', 'Tu consulta');
};
$('#copy').onclick = async () => {
  const text = $('textarea');
  try {
    await navigator.clipboard.writeText(text.value);
    $('#copy').textContent = 'Copiado';
  } catch {
    text.focus();
    text.select();
    $('#copy').textContent = 'Copia el texto seleccionado';
  }
};

const studio = $('.studio'),
  canvas = $('canvas');
async function init() {
  const context = canvas.getContext('webgl2', { antialias: true, alpha: true });
  if (!context) return;
  try {
    const { mount } = await import('./izakaya.js');
    await document.fonts.load('36px Marker');
    mount(studio, canvas, context);
  } catch (error) {
    console.warn('Usando vista estática', error);
  }
}
if ('IntersectionObserver' in window) {
  const near = new IntersectionObserver(
    (entries) => {
      if (entries.some((e) => e.isIntersecting)) {
        near.disconnect();
        init();
      }
    },
    { rootMargin: '260px' },
  );
  near.observe(studio);
} else init();
