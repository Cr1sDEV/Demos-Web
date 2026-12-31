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
const images = $$('.dish img');
let index = 0;
function move(step) {
  index = (index + step + images.length) % images.length;
  images.forEach((img, i) => {
    img.classList.toggle('current', i === index);
    img.setAttribute('aria-hidden', i !== index);
  });
  $('#title').textContent = images[index].alt;
  $('#counter').textContent = '0' + (index + 1) + ' / 03';
}
$('#next').onclick = () => move(1);
$('#prev').onclick = () => move(-1);
$('.gallery').onkeydown = (e) => {
  if (e.key === 'ArrowLeft') move(-1);
  if (e.key === 'ArrowRight') move(1);
};
let start;
$('.dish').addEventListener('touchstart', (e) => (start = e.touches[0]), { passive: true });
$('.dish').addEventListener('touchend', (e) => {
  if (!start) return;
  const dx = e.changedTouches[0].clientX - start.clientX;
  if (Math.abs(dx) > 48 && Math.abs(e.changedTouches[0].clientY - start.clientY) < 40)
    move(dx < 0 ? 1 : -1);
  start = null;
});

let guests = 4,
  redraw,
  filter = 0;
const picks = new Set(),
  filters = $$('.filters button');
const names = () => [...picks].map((item) => item.querySelector('h3').textContent).join(', ');
function display() {
  filters.forEach((b, i) => b.setAttribute('aria-pressed', filter === i));
  for (const item of dishes) {
    item.hidden =
      filter === 3
        ? !picks.has(item)
        : filter !== 0 && item.dataset.type !== filters[filter].textContent;
    item.querySelector('button').setAttribute('aria-pressed', picks.has(item));
  }
  $('#saved span').textContent = picks.size;
  $('#empty').hidden = filter !== 3 || picks.size !== 0;
  $('#favorites').textContent = names() || 'Sin platos seleccionados';
  $('#pax').textContent = guests;
  $('#less').disabled = guests <= 1;
  $('#more').disabled = guests >= 8;
  redraw?.(
    guests,
    [...picks].map((item) => item.querySelector('img')),
  );
}
filters.forEach(
  (b, i) =>
    (b.onclick = () => {
      filter = i;
      display();
    }),
);
for (const dish of dishes) {
  dish.querySelector('button').onclick = () => {
    if (picks.has(dish)) picks.delete(dish);
    else picks.add(dish);
    display();
    if (dish.hidden) $('#saved').focus();
  };
}
$('#less').onclick = () => {
  guests--;
  display();
};
$('#more').onclick = () => {
  guests++;
  display();
};
display();

const form = $('form'),
  { day, hour } = form.elements;
const clock = new Intl.DateTimeFormat('sv-SE', {
  timeZone: 'America/Santiago',
  year: 'numeric',
  month: '2-digit',
  day: '2-digit',
  hour: '2-digit',
  minute: '2-digit',
  hourCycle: 'h23',
});
function updateHours() {
  const [today, now] = clock.format(new Date()).split(' ');
  day.min = today;
  const value = hour.value;
  hour.replaceChildren(new Option('Elegir', ''));
  const closing = new Date(day.value + 'T12:00Z').getUTCDay() === 0 ? 18 : 20;
  for (let h = 12; h < closing; h++)
    for (const minutes of ['00', '30']) {
      const time = h + ':' + minutes;
      if (day.value === today && time <= now) continue;
      hour.add(new Option(time, time));
    }
  hour.value = value;
  if (hour.selectedIndex < 0) hour.selectedIndex = 0;
  day.setCustomValidity(
    hour.length === 1 ? 'Ya no quedan horarios de atención hoy. Elige otra fecha.' : '',
  );
  hour.disabled = hour.length === 1;
}
day.oninput = updateHours;
window.addEventListener('pageshow', updateHours);
updateHours();
form.onsubmit = (e) => {
  e.preventDefault();
  updateHours();
  if (!form.reportValidity()) return;
  const date = day.value.split('-').reverse().join('/');
  const count = guests === 1 ? '1 persona' : guests + ' personas';
  const text =
    '¡Hola, Mar y Tierra! ¿Tienen mesa para ' +
    count +
    ' el ' +
    date +
    ' a las ' +
    hour.value +
    '?' +
    (picks.size
      ? ' También quisiera consultar disponibilidad y precios de estos platos: ' + names() + '.'
      : '') +
    ' ¡Gracias!';
  window.open(
    'https://wa.me/56979746629?text=' + encodeURIComponent(text),
    '_blank',
    'noopener,noreferrer',
  );
};

const canvas = $('canvas');
function active(on) {
  canvas.hidden = $('.controls').hidden = !on;
  $('#poster').hidden = on;
  $('#explain').textContent = on
    ? 'Elige cuántos vienen y marca tus platos favoritos en la carta para verlos en la mesa.'
    : 'Elige la fecha y consulta la disponibilidad con el restaurante.';
}
async function init() {
  const context = canvas.getContext('webgl2', { alpha: true, antialias: true });
  if (!context) return;
  try {
    const { create } = await import('./mesa.js');
    redraw = create(canvas, context);
    active(true);
    display();
    canvas.addEventListener('webglcontextlost', () => active(false));
    canvas.addEventListener('webglcontextrestored', () => {
      active(true);
      display();
    });
  } catch (err) {
    active(false);
    console.warn('Vista estática', err);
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
    { rootMargin: '320px' },
  );
  near.observe($('.stage'));
} else init();
