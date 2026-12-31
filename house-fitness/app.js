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
// Horas locales en San Javier, independientemente de la zona horaria del visitante.
const dialog = $('dialog'),
  form = $('form'),
  { date, slot, activity } = form.elements;
const zone = 'America/Santiago';
const localDate = new Intl.DateTimeFormat('sv-SE', {
  timeZone: zone,
  year: 'numeric',
  month: '2-digit',
  day: '2-digit',
});
const localTime = new Intl.DateTimeFormat('en-GB', {
  timeZone: zone,
  hour: '2-digit',
  minute: '2-digit',
  hourCycle: 'h23',
});
function instant(day, hour) {
  const wall = Date.parse(day + 'T' + hour + ':00Z');
  const guess = new Date(wall);
  const local = Date.parse(localDate.format(guess) + 'T' + localTime.format(guess) + ':00Z');
  return new Date(wall + (wall - local));
}
function schedule() {
  const now = new Date(),
    day = date.value,
    weekday = new Date(day + 'T12:00Z').getUTCDay();
  date.min = localDate.format(now);
  const old = slot.value;
  slot.replaceChildren();
  const saturday = weekday === 6,
    start = saturday ? 9 : 7,
    end = saturday ? 16 : 23;
  if (day >= date.min && weekday > 0) {
    for (let i = start * 2; i < end * 2; i++) {
      const hhmm = String(Math.floor(i / 2)).padStart(2, '0') + (i % 2 ? ':30' : ':00');
      if (instant(day, hhmm) > now) slot.add(new Option(hhmm, hhmm));
    }
  }
  if ([...slot.options].some((o) => o.value === old)) slot.value = old;
  let reason = '';
  if (!day || day < date.min) reason = 'Elige una fecha de hoy en adelante.';
  else if (!weekday) reason = 'El domingo está cerrado. Elige otro día.';
  else if (!slot.length) reason = 'Ya no quedan horas para hoy. Elige otra fecha.';
  date.setCustomValidity(reason);
  slot.disabled = !!reason;
  if (reason) slot.add(new Option('Sin horas', ''));
  $('#times').textContent = reason || 'Horario de referencia. Confirma los días festivos.';
}
date.oninput = schedule;
function edit() {
  form.hidden = false;
  $('#done').hidden = true;
  schedule();
}
for (const button of $$('.visit')) {
  button.onclick = () => {
    activity.value = button.dataset.choice || 'Planes y precios';
    const today = localDate.format(new Date());
    date.value = today;
    slot.replaceChildren();
    edit();
    for (let i = 1; slot.disabled && i < 3; i++) {
      date.value = new Date(Date.parse(today + 'T12:00Z') + i * 86400000).toISOString().slice(0, 10);
      schedule();
    }
    dialog.showModal();
  };
}
$('#close').onclick = () => dialog.close();
$('#edit').onclick = () => {
  edit();
  date.focus();
};
$('#done .map').href = $('#ubicacion .map').href;
const stamp = (d) => d.toISOString().replace(/[:-]/g, '').split('.')[0] + 'Z';
form.onsubmit = (e) => {
  e.preventDefault();
  const choice = slot.value;
  schedule();
  if (!form.reportValidity() || choice !== slot.value) {
    $('#times').textContent = 'Revisa la hora antes de guardar.';
    return;
  }
  const start = instant(date.value, slot.value);
  const data = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Cr1sDEV//House Fitness Demo//ES',
    'BEGIN:VEVENT',
    'UID:' + Date.now() + '@cr1sdev.github.io',
    'DTSTAMP:' + stamp(new Date()),
    'DTSTART:' + stamp(start),
    'DTEND:' + stamp(new Date(start.getTime() + 1800000)),
    'SUMMARY:Visita a House Fitness - ' + activity.value,
    'LOCATION:Chorrillos 1331\\, San Javier\\, Maule',
    'DESCRIPTION:Consulta en recepción. Recordatorio personal sin reserva.',
    'END:VEVENT',
    'END:VCALENDAR',
    '',
  ].join('\r\n');
  const link = document.createElement('a');
  link.download = 'visita-house-fitness.ics';
  link.href = URL.createObjectURL(new Blob([data], { type: 'text/calendar;charset=utf-8' }));
  document.body.append(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(link.href), 60000);
  const pretty = start.toLocaleDateString('es-CL', { timeZone: zone, dateStyle: 'long' });
  $('#detail').textContent =
    activity.value + ' · ' + pretty + ' a las ' + slot.value + ' h en Chorrillos 1331.';
  form.hidden = true;
  $('#done').hidden = false;
  $('#done .map').focus();
};

// El peso de cada disco se añade por ambos lados de la barra.
const weights = [20, 15, 10, 5, 2.5, 1.25];
const colors = ['#ff5729', '#3686d7', '#48ab73', '#ececec', '#e8ba46', '#a899ca'];
const number = new Intl.NumberFormat('es-CL', { maximumFractionDigits: 2 });
const kg = (value) => number.format(value) + ' kg';
let emptyWeight = 20,
  stack = [20, 5],
  renderModel = null;
for (const [i, value] of weights.entries()) {
  const button = document.createElement('button');
  button.textContent = kg(value);
  button.setAttribute('aria-label', 'Agregar un par de ' + kg(value));
  button.style.setProperty('--color', colors[i]);
  button.onclick = () => {
    if (stack.length < 6) {
      stack.push(value);
      refresh();
    }
  };
  $('#sizes').append(button);
}
for (const button of $$('.base button')) {
  button.onclick = () => {
    emptyWeight = parseInt(button.textContent);
    for (const b of $$('.base button')) b.setAttribute('aria-pressed', b === button);
    refresh();
  };
}
$('#undo').onclick = () => {
  stack.pop();
  refresh();
};
$('#empty').onclick = () => {
  stack = [];
  refresh();
};
function flat(model) {
  const g = $('#plates');
  g.replaceChildren();
  for (const sign of [-1, 1])
    for (const [i, p] of model.entries()) {
      const plate = document.createElementNS('http://www.w3.org/2000/svg', 'rect');
      plate.setAttribute('x', 300 + sign * (191 + i * 16) - 7);
      plate.setAttribute('y', 85 - p.radius * 245);
      plate.setAttribute('height', p.radius * 490);
      plate.setAttribute('width', 14);
      plate.setAttribute('rx', 2);
      plate.setAttribute('fill', p.color);
      g.append(plate);
    }
}
function refresh() {
  const side = stack.reduce((a, b) => a + b, 0);
  $('#weightTotal').value = kg(emptyWeight + side * 2);
  $('#side').textContent = kg(side) + ' por lado';
  $('#undo').disabled = $('#empty').disabled = !stack.length;
  for (const b of $$('#sizes button')) b.disabled = stack.length >= 6;
  const pieces = weights
    .filter((n) => stack.includes(n))
    .map((n) => stack.filter((v) => n === v).length + ' × ' + kg(n));
  $('#summary').textContent =
    (stack.length ? 'Por lado: ' + pieces.join(' + ') + '.' : 'Barra sin discos.') +
    (stack.length >= 6 ? ' Límite de la demo: seis pares.' : '');
  const model = [...stack]
    .sort((a, b) => b - a)
    .map((n) => {
      const i = weights.indexOf(n);
      return {
        n,
        color: colors[i],
        radius: [0.225, 0.21, 0.193, 0.158, 0.124, 0.096][i],
        thickness: [0.057, 0.049, 0.044, 0.039, 0.032, 0.027][i],
      };
    });
  flat(model);
  renderModel?.(model, emptyWeight);
}
refresh();
const canvas = $('canvas');
function interactive(active) {
  for (const el of [canvas, $('#hint'), $('#cam')]) el.hidden = !active;
  $('#flat').hidden = active;
  $('#flat').style.display = active ? 'none' : 'block';
  $('#mode').lastChild.textContent = active ? 'Barra 3D' : 'Barra';
}
async function init() {
  const gl = canvas.getContext('webgl2', { antialias: true, alpha: true });
  if (!gl) return;
  try {
    const { create } = await import('./barra.js');
    await document.fonts.load('32px Anton');
    renderModel = create(canvas, gl, $('#cam'));
    interactive(true);
    refresh();
    canvas.addEventListener('webglcontextlost', () => interactive(false));
    canvas.addEventListener('webglcontextrestored', () => {
      interactive(true);
      refresh();
    });
  } catch (error) {
    renderModel = null;
    interactive(false);
    console.warn('Se usará la vista plana', error);
  }
}
if ('IntersectionObserver' in window) {
  const near = new IntersectionObserver(
    (entries) => {
      if (entries.some((entry) => entry.isIntersecting)) {
        near.disconnect();
        init();
      }
    },
    { rootMargin: '320px' },
  );
  near.observe($('.stage'));
} else init();
