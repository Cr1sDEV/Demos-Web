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
const models = [
  {
    id: 'biblioteca',
    name: 'Biblioteca',
    bounds: [
      [120, 280],
      [140, 240],
      [30, 55],
    ],
    dims: [210, 185, 38],
    color: 0,
  },
  {
    id: 'aparador',
    name: 'Aparador',
    bounds: [
      [100, 240],
      [60, 105],
      [30, 60],
    ],
    dims: [180, 80, 42],
    color: 1,
  },
  {
    id: 'escritorio',
    name: 'Escritorio',
    bounds: [
      [110, 210],
      [70, 85],
      [50, 90],
    ],
    dims: [145, 75, 65],
    color: 2,
  },
];
const tabs = $$('.tabs button'),
  images = $$('.photos img'),
  finishes = $$('.samples button'),
  ranges = $$('.dims input');
const canvas = $('canvas'),
  door = $('#open'),
  dialog = $('dialog');
const names = finishes.map((el) => el.getAttribute('aria-label'));
let model = models[0],
  opened = false,
  viewer;
const dimensions = () => model.dims.join(' × ') + ' cm';
const press = (buttons, idx) => buttons.forEach((b, i) => b.setAttribute('aria-pressed', i === idx));

function update() {
  const { dims, color, id } = model;
  dims.forEach((value, i) => {
    ranges[i].value = value;
    ranges[i].nextElementSibling.value = value + ' cm';
    ranges[i].setAttribute('aria-valuetext', value + ' centímetros');
  });
  $('.finish strong').textContent = names[color];
  press(finishes, color);
  $('#size').textContent = dimensions();
  door.setAttribute('aria-pressed', opened);
  door.lastChild.textContent = id === 'escritorio' ? 'Abrir cajones' : 'Abrir puertas';
  viewer?.build(model, opened);
}
function select(i) {
  const idx = (i + models.length) % models.length;
  model = models[idx];
  opened = false;
  images.forEach((img, j) => {
    img.classList.toggle('active', idx === j);
    img.setAttribute('aria-hidden', idx !== j);
  });
  $('#count').textContent = '0' + (idx + 1);
  $('.line i').style.transform = 'translateX(' + idx * 100 + '%)';
  $('#current').textContent = model.name;
  $('.product').setAttribute('aria-label', 'Personalizar ' + model.id);
  $('#poster').src = images[idx].src;
  $('#poster').alt = images[idx].alt;
  press(tabs, idx);
  ranges.forEach((slider, i) => {
    [slider.min, slider.max] = model.bounds[i];
  });
  viewer?.reset();
  update();
}
const step = (n) => select(models.indexOf(model) + n);
$('#prev').onclick = () => step(-1);
$('#next').onclick = () => step(1);
$('.pager').onkeydown = (e) => {
  if (e.key === 'ArrowLeft') step(-1);
  if (e.key === 'ArrowRight') step(1);
};
let touch;
$('.photos').addEventListener('touchstart', (e) => (touch = e.touches[0]), { passive: true });
$('.photos').addEventListener('touchend', (e) => {
  if (!touch) return;
  const dx = e.changedTouches[0].clientX - touch.clientX;
  if (Math.abs(dx) > 54 && Math.abs(e.changedTouches[0].clientY - touch.clientY) < 48)
    step(dx < 0 ? 1 : -1);
  touch = null;
});
tabs.forEach((b, i) => (b.onclick = () => select(i)));
finishes.forEach(
  (b, i) =>
    (b.onclick = () => {
      model.color = i;
      update();
    }),
);
ranges.forEach(
  (slider, i) =>
    (slider.oninput = () => {
      model.dims[i] = +slider.value;
      update();
    }),
);
door.onclick = () => {
  opened = !opened;
  door.setAttribute('aria-pressed', opened);
  viewer?.open(opened);
};

function link() {
  const url = new URL(location.pathname, location.origin);
  url.searchParams.set('modelo', model.id);
  url.searchParams.set('cm', model.dims.join('-'));
  url.searchParams.set('tono', model.color);
  url.hash = 'diseno';
  return url.href;
}
const query = new URLSearchParams(location.search);
const initial = models.find((m) => m.id === query.get('modelo'));
if (initial) {
  const vals = (query.get('cm') || '').split('-').map(Number);
  if (
    vals.length === 3 &&
    vals.every((v, i) => Number.isInteger(v) && v >= initial.bounds[i][0] && v <= initial.bounds[i][1])
  )
    initial.dims = vals;
  const tone = Number(query.get('tono'));
  if (Number.isInteger(tone) && finishes[tone]) initial.color = tone;
}
select(initial ? models.indexOf(initial) : 0);
function message() {
  const note = $('textarea').value.trim();
  const text =
    '¡Hola, A&GM! Me gustaría cotizar este mueble.\n' +
    'Modelo: ' +
    model.name +
    '\nMedidas (ancho × alto × fondo): ' +
    dimensions() +
    '\nAcabado de referencia: ' +
    names[model.color] +
    (note ? '\nNotas: ' + note : '') +
    '\nVer diseño: ' +
    link() +
    '\n¿Me podrían indicar el valor y el plazo de fabricación? Gracias.';
  $('#wa').href = 'https://wa.me/56988346616?text=' + encodeURIComponent(text);
}
for (const btn of $$('.quote'))
  btn.onclick = () => {
    $('#model').textContent = model.name + ' · ' + names[model.color];
    $('#details').textContent = dimensions() + ' (ancho × alto × fondo)';
    $('#share').hidden = true;
    $('#status').textContent = '';
    message();
    dialog.showModal();
  };
$('textarea').oninput = message;
$('#close').onclick = () => dialog.close();
$('#edit').onclick = () => {
  dialog.close();
  $('#diseno').scrollIntoView();
  tabs[models.indexOf(model)].focus({ preventScroll: true });
};
$('#copy').onclick = async () => {
  try {
    await navigator.clipboard.writeText(link());
    $('#status').textContent = 'Enlace copiado';
  } catch {
    const input = $('#share');
    input.value = link();
    input.hidden = false;
    input.select();
    $('#status').textContent = 'Copia el enlace seleccionado';
  }
};

function active(on) {
  canvas.hidden = $('.controls').hidden = door.hidden = !on;
  $('#poster').hidden = on;
  $('.label span').textContent = on ? 'Vista previa' : 'Imagen de referencia';
  $('.panel .eyebrow').textContent = on ? 'Diseñador 3D' : 'Medidas y acabado';
}
async function init() {
  const gl = canvas.getContext('webgl2', { antialias: true, alpha: true });
  if (!gl) return;
  try {
    const { create } = await import('./mueble.js');
    viewer = create(canvas, gl);
    active(true);
    update();
    canvas.addEventListener('webglcontextlost', () => active(false));
    canvas.addEventListener('webglcontextrestored', () => {
      active(true);
      update();
    });
  } catch (error) {
    viewer = null;
    active(false);
    console.warn('Imagen de referencia', error);
  }
}
active(false);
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
