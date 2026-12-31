import { viewer } from './visor.js';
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

const photos = $$('.photos img'),
  captions = ['Madera aserrada', 'Proceso de corte', 'Bosque de pinos'];
let current = 0;
function slide(diff) {
  current = (current + diff + photos.length) % photos.length;
  photos.forEach((photo, i) => {
    photo.classList.toggle('active', i === current);
    photo.setAttribute('aria-hidden', i !== current);
  });
  $('#slide').textContent = '0' + (current + 1);
  $('.rail i').style.transform = 'translateX(' + current * 100 + '%)';
  $('#caption').textContent = captions[current];
}
slide(0);
$('#prev').onclick = () => slide(-1);
$('#next').onclick = () => slide(1);
$('.controls').onkeydown = (e) => {
  if (e.key === 'ArrowLeft') slide(-1);
  if (e.key === 'ArrowRight') slide(1);
};
const form = $('#config'),
  fields = form.elements;
const draw = viewer($('canvas'));
const mm3 = (p) => p.w * p.t * p.l * p.n;
const format = (v) =>
  new Intl.NumberFormat('es-CL', { minimumFractionDigits: 3, maximumFractionDigits: 9 }).format(
    v / 1e9,
  ) + ' m³';
const dimensions = (p) => [p.t, p.w, p.l].join(' × ') + ' mm';
const units = (n) => n.toLocaleString('es-CL') + (n === 1 ? ' pieza' : ' piezas');
function read() {
  return {
    w: fields.width.valueAsNumber,
    t: fields.thickness.valueAsNumber,
    l: fields.lengthMm.valueAsNumber,
    n: fields.qty.valueAsNumber,
  };
}
function update() {
  const p = read();
  for (const btn of $$('.presets button'))
    btn.setAttribute('aria-pressed', btn.dataset.size === [p.t, p.w].join(','));
  const valid = form.matches(':valid');
  $('#volume').value = valid ? format(mm3(p)) : '—';
  $('canvas').style.opacity = valid ? 1 : 0.15;
  $('#count').textContent = valid
    ? p.n > 96
      ? 'Muestra de 96 de ' + units(p.n)
      : units(p.n)
    : 'Revisa las medidas';
  $('#type').textContent = valid ? dimensions(p) : 'Pino radiata';
  if (valid) draw(p);
}
for (const btn of $$('.presets button')) {
  btn.onclick = () => {
    [fields.thickness.value, fields.width.value] = btn.dataset.size.split(',');
    update();
  };
}
form.oninput = update;
update();
const lots = [];
const total = () => lots.reduce((sum, p) => sum + mm3(p), 0);
let editing = -1;
const submit = $('#config [type=submit]');
function setEdit(index) {
  editing = index;
  submit.firstChild.textContent = index < 0 ? 'Agregar a la cotización ' : 'Guardar cambios ';
  $('#cancel').hidden = index < 0;
  if (index >= 0) {
    const { w, t, l, n } = lots[index];
    fields.width.value = w;
    fields.thickness.value = t;
    fields.lengthMm.value = l;
    fields.qty.value = n;
    update();
  }
}
function topForm() {
  $('.viewer').scrollIntoView({ block: 'start' });
  fields.thickness.focus({ preventScroll: true });
}
$('#cancel').onclick = () => {
  setEdit(-1);
  form.reset();
  update();
};
$('#add').onclick = () => {
  setEdit(-1);
  topForm();
};
function renderOrder() {
  const lines = $('#lines');
  lines.replaceChildren();
  $('#order').hidden = !lots.length;
  lots.forEach((p, i) => {
    const row = document.createElement('div');
    row.className = 'item';
    row.innerHTML =
      '<b>' +
      dimensions(p) +
      '</b><span>' +
      units(p.n) +
      '</span><span>' +
      format(mm3(p)) +
      '</span><button>Editar</button><button>Quitar</button>';
    const [edit, remove] = row.querySelectorAll('button');
    edit.setAttribute('aria-label', 'Editar lote ' + (i + 1));
    remove.setAttribute('aria-label', 'Quitar lote ' + (i + 1));
    edit.onclick = () => {
      setEdit(i);
      topForm();
    };
    remove.onclick = () => {
      lots.splice(i, 1);
      if (editing === i) setEdit(-1);
      else if (editing > i) editing--;
      renderOrder();
      if (!lots.length) topForm();
      else $('#prepare').focus();
    };
    lines.append(row);
  });
  $('#grand').innerHTML =
    '<span>Total · ' +
    units(lots.reduce((sum, p) => sum + p.n, 0)) +
    '</span><strong>' +
    format(total()) +
    '</strong>';
}
form.onsubmit = (e) => {
  e.preventDefault();
  if (editing < 0) lots.push(read());
  else lots[editing] = read();
  setEdit(-1);
  renderOrder();
  $('#order').scrollIntoView({ block: 'nearest' });
  $('#prepare').focus({ preventScroll: true });
};
const dialog = $('dialog'),
  message = $('textarea');
$('#prepare').onclick = () => {
  const body = [
    'Buenos días, Sociedad Millahue.',
    'Quisiera cotizar madera de pino radiata con estas medidas (espesor × ancho × largo).',
    '',
    ...lots.map((p) => units(p.n) + ' de ' + dimensions(p) + ' · ' + format(mm3(p))),
    '',
    'Volumen total estimado: ' + format(total()),
    '¿Podrían indicarme disponibilidad, precio y plazo de entrega? Muchas gracias.',
  ].join('\n');
  message.value = body;
  const address = 'mailto:smillahuespa@gmail.com?subject=Cotización%20de%20pino%20radiata';
  const href = address + '&body=' + encodeURIComponent(body);
  $('#send').href = href.length > 1900 ? address : href;
  $('#long').hidden = href.length <= 1900;
  $('#copy').textContent = 'Copiar texto';
  dialog.showModal();
};
$('#close').onclick = () => dialog.close();
$('#copy').onclick = async () => {
  try {
    await navigator.clipboard.writeText(message.value);
    $('#copy').textContent = 'Copiado';
  } catch {
    message.select();
    $('#copy').textContent = 'Copia la selección';
  }
};
