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
const photos = $$('.scenery img');
let index = 0;
function move(step) {
  index = (index + photos.length + step) % photos.length;
  photos.forEach((img, i) => {
    img.classList.toggle('active', index === i);
    img.setAttribute('aria-hidden', index !== i);
  });
  $('#counter').textContent = '0' + (index + 1);
  $('.track i').style.transform = 'translateX(' + 100 * index + '%)';
}
move(0);
$('#next').onclick = () => move(1);
$('#prev').onclick = () => move(-1);
$('.gallery').onkeydown = (e) => {
  if (e.key === 'ArrowLeft') move(-1);
  if (e.key === 'ArrowRight') move(1);
};

const form = $('form'),
  { arrival, departure, pax } = form.elements;
const dialog = $('dialog');
const today = () =>
  new Intl.DateTimeFormat('sv-SE', { timeZone: 'America/Santiago' }).format(new Date());
const tomorrow = (day) => new Date(Date.parse(day + 'T12:00Z') + 86400000).toISOString().slice(0, 10);
const dayLabel = (date) =>
  date
    ? new Date(date + 'T12:00Z')
        .toLocaleDateString('es-CL', {
          day: 'numeric',
          month: 'short',
          year: 'numeric',
          timeZone: 'America/Santiago',
        })
        .replaceAll(' de ', ' ')
    : 'Elegir fecha';
const rooms = $$('.room');
for (const [i, room] of rooms.entries()) {
  const entry = room.cloneNode(true);
  entry.className = 'result';
  const img = room.closest('article').querySelector('img').cloneNode();
  img.alt = '';
  img.loading = 'eager';
  const name = document.createElement('span');
  name.innerHTML =
    'MunaQ ' + (i + 1) + '<small>' + (i ? 'King y sofá cama' : 'Cama king') + ' · Airbnb</small>';
  entry.prepend(img, name);
  $('#results').append(entry);
}
function update() {
  const start = arrival.value,
    end = departure.value;
  arrival.min = today();
  departure.min = tomorrow(start && start >= arrival.min ? start : arrival.min);
  departure.setCustomValidity(
    end && end < departure.min ? 'La salida debe ser posterior a la llegada.' : '',
  );
  $('#inText').textContent = dayLabel(start);
  $('#outText').textContent = dayLabel(end);
  $('#paxText').textContent = pax.selectedOptions[0].textContent;
  for (const link of $$('[data-id]')) {
    const url = new URL('https://www.airbnb.cl/rooms/' + link.dataset.id);
    if (form.matches(':valid')) {
      url.searchParams.set('check_in', start);
      url.searchParams.set('check_out', end);
      url.searchParams.set('adults', pax.value);
    }
    link.href = url.href;
  }
}
for (const field of [arrival, departure]) {
  field.addEventListener('click', () => {
    try {
      field.showPicker?.();
    } catch {}
  });
}
form.oninput = (e) => {
  if (e.target === arrival && arrival.value && departure.value && departure.value <= arrival.value)
    departure.value = '';
  update();
};
form.onchange = update;
window.addEventListener('pageshow', update);
update();
form.onsubmit = (e) => {
  e.preventDefault();
  update();
  if (!form.reportValidity()) return;
  const nights = (departure.valueAsNumber - arrival.valueAsNumber) / 86400000;
  $('#period').textContent =
    dayLabel(arrival.value) +
    ' – ' +
    dayLabel(departure.value) +
    ' · ' +
    nights +
    (nights === 1 ? ' noche' : ' noches') +
    ' · ' +
    $('#paxText').textContent;
  dialog.showModal();
};
$('#close').onclick = () => dialog.close();
$('#change').onclick = () => {
  dialog.close();
  arrival.focus();
};

const canvas = $('canvas');
function active(on) {
  for (const el of [canvas, $('.tabs'), $('.light'), $('.controls'), $('#hint')]) el.hidden = !on;
  $('#poster').hidden = on;
  $('.stage').classList.toggle(
    'night',
    on && $('.light button:last-child').getAttribute('aria-pressed') === 'true',
  );
}
async function init() {
  const context = canvas.getContext('webgl2', { alpha: true, antialias: true });
  if (!context) return;
  try {
    const { create } = await import('./domo.js');
    const draw = create(canvas, context);
    active(true);
    draw();
    canvas.addEventListener('webglcontextlost', () => active(false));
    canvas.addEventListener('webglcontextrestored', () => {
      active(true);
      draw();
    });
  } catch (error) {
    active(false);
    console.warn('Maqueta estática', error);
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
    { rootMargin: '300px' },
  );
  near.observe($('.stage'));
} else init();
