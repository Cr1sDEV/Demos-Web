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
const dishes = $$('article').map((card, i) => ({
  card,
  name: card.querySelector('h3').textContent,
  image: card.querySelector('img'),
  index: i,
}));
const max = 6,
  counts = dishes.map(() => 0);
let updateScene;
const tray = () => counts.flatMap((n, i) => Array(n).fill(i));
const controls = [];
function step(d, compact) {
  const node = document.createElement('div');
  node.className = 'step';
  const minus = document.createElement('button');
  const plus = document.createElement('button');
  const qty = document.createElement('b');
  node.append(minus, qty, plus);
  minus.textContent = '−';
  minus.setAttribute('aria-label', 'Quitar una porción de ' + d.name);
  plus.setAttribute('aria-label', 'Agregar una porción de ' + d.name);
  minus.onclick = () => {
    if (counts[d.index] > 0) counts[d.index]--;
    sync();
    if (minus.disabled || minus.hidden) plus.focus({ preventScroll: true });
  };
  plus.onclick = () => {
    if (tray().length < max) counts[d.index]++;
    sync();
    if (plus.disabled) minus.focus({ preventScroll: true });
  };
  controls.push((total) => {
    const n = counts[d.index];
    const first = compact && !n;
    minus.hidden = qty.hidden = first;
    minus.disabled = !n;
    qty.textContent = n;
    plus.classList.toggle('solo', first);
    plus.innerHTML = first ? '<svg aria-hidden="true"><use href="#plus"/></svg>Agregar' : '+';
    plus.disabled = total >= max;
  });
  return node;
}
for (const d of dishes) {
  d.card.append(step(d, true));
  const row = document.createElement('div'),
    img = d.image.cloneNode();
  row.className = 'pick';
  img.width = img.height = 49;
  img.alt = '';
  row.append(img, d.name, step(d, false));
  $('#choices').append(row);
}
function sync() {
  const list = tray(),
    n = list.length;
  controls.forEach((render) => render(n));
  $('#total').textContent =
    n === max ? 'Mesa completa · 6 platos' : n ? n + (n === 1 ? ' plato' : ' platos') : 'Sin platos';
  $('#badge').textContent = n;
  $('#clear').disabled = !n;
  $('#ask').innerHTML =
    '<svg aria-hidden="true"><use href="#chat"/></svg>' +
    (n ? 'Consultar por WhatsApp' : 'Consultar menú del día');
  $('#example').hidden = !!updateScene && !!n;
  $('.note').textContent =
    n === max
      ? 'Tu mesa tiene seis platos. Quita uno para elegir otro.'
      : 'Carta ilustrativa. Consulta al local por el menú del día, los ingredientes y los precios.';
  updateScene?.(list);
}
$('#clear').onclick = () => {
  counts.fill(0);
  sync();
  $('#choices button:last-child').focus({ preventScroll: true });
};
const dialog = $('dialog');
$('#close').onclick = $('#edit').onclick = () => dialog.close();
$('#ask').onclick = () => {
  const items = dishes
    .filter((d) => counts[d.index])
    .map((d) => '• ' + counts[d.index] + ' × ' + d.name);
  const message = items.length
    ? '¡Hola, El Guatón Lizana! ¿Me pueden confirmar si hoy tienen estos platos y cuánto cuestan?\n\n' +
      items.join('\n') +
      '\n\n¡Gracias!'
    : '¡Hola, El Guatón Lizana! ¿Cuál es el menú de hoy y qué precios tiene? ¡Gracias!';
  $('textarea').value = message;
  $('#send').href = 'https://wa.me/56968203180?text=' + encodeURIComponent(message);
  $('#copy').textContent = 'Copiar mensaje';
  dialog.showModal();
};
$('#copy').onclick = async () => {
  try {
    await navigator.clipboard.writeText($('textarea').value);
    $('#copy').textContent = 'Copiado';
  } catch {
    $('textarea').focus();
    $('textarea').select();
    $('#copy').textContent = 'Copia la selección';
  }
};
sync();

const canvas = $('canvas');
function enabled(active) {
  for (const el of [canvas, $('#hint'), $('.controls')]) el.hidden = !active;
  $('#poster').hidden = active;
  $('#example').hidden = active && tray().length > 0;
}
async function init() {
  const gl = canvas.getContext('webgl2', { alpha: true, antialias: true });
  if (!gl) return;
  try {
    const { create } = await import('./mesa.js');
    await Promise.all(
      dishes.map((d) => {
        d.image.loading = 'eager';
        return d.image.decode();
      }),
    );
    updateScene = create(
      canvas,
      gl,
      dishes.map((d) => d.image),
    );
    enabled(true);
    sync();
    canvas.addEventListener('webglcontextlost', () => enabled(false));
    canvas.addEventListener('webglcontextrestored', () => {
      enabled(true);
      sync();
    });
  } catch (error) {
    updateScene = null;
    enabled(false);
    console.warn('Mesa con imagen estática', error);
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
