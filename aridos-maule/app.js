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
  toggle.querySelector('use').setAttribute('href', open ? '#cross' : '#bars');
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

const calc = $('#measure'),
  fields = calc.elements,
  form = $('#request'),
  quote = form.elements,
  dialog = $('dialog');
const format = (n) => n.toLocaleString('es-CL', { maximumFractionDigits: 7 });
const round = (n) => Number(n.toFixed(7));
let model, params, estimate;
const canvas = $('canvas');
function update() {
  const { kind, lengthM, widthM, depthCM, extra } = fields;
  const name = kind.selectedOptions[0].text;
  const photo = $('#poster img');
  if (photo.alt !== name) {
    photo.src = 'assets/' + kind.value + '.webp';
    photo.alt = name;
  }
  const length = lengthM.valueAsNumber,
    width = widthM.valueAsNumber,
    depth = depthCM.valueAsNumber;
  const area = length * width;
  const volume = round(((area * depth) / 100) * (extra.checked ? 1.1 : 1));
  const ok = [lengthM, widthM, depthCM].every((el) => el.validity.valid) && volume > 0;
  $('#total').value = ok ? format(volume) + ' m³' : '—';
  $('#area').textContent = ok ? format(area) + ' m² de superficie' : 'Revisa las medidas';
  estimate = ok ? { name, volume } : null;
  if (ok) {
    params = { length, width, depth, kind: kind.value };
    model?.update(params);
  }
}
calc.oninput = update;
calc.onchange = update;
$$('[data-kind]').forEach(
  (a) =>
    (a.onclick = () => {
      fields.kind.value = a.dataset.kind;
      update();
    }),
);
update();
function mode(show) {
  $('#poster').hidden = show;
  for (const el of $$('.viewer :is(canvas,.tools,.legend,.scale)')) el.hidden = !show;
}
const observer = new IntersectionObserver(
  async (entries) => {
    if (!entries[0].isIntersecting) return;
    observer.disconnect();
    if (!window.WebGL2RenderingContext) return;
    try {
      const { create } = await import('./modelo.js');
      canvas.hidden = false;
      model = create(canvas, params);
      mode(true);
      canvas.addEventListener('webglcontextlost', () => {
        model = null;
        mode(false);
      });
    } catch {
      mode(false);
    }
  },
  { rootMargin: '300px' },
);
observer.observe($('.viewer'));

function preview(state) {
  form.hidden = state;
  $('#preview').hidden = !state;
  $('#title').textContent = state ? 'Tu consulta' : 'Pedir cotización';
}
function openQuote(fromCalculator) {
  preview(false);
  if (fromCalculator) {
    quote.material.value = estimate.name;
    quote.volume.value = estimate.volume;
  }
  dialog.showModal();
  quote.material.focus();
}
calc.onsubmit = (e) => {
  e.preventDefault();
  update();
  if (estimate) openQuote(true);
};
$$('[data-quote]').forEach((b) => (b.onclick = () => openQuote(false)));
$('#close').onclick = () => dialog.close();
dialog.onclick = (e) => {
  if (e.target !== dialog) return;
  const r = dialog.getBoundingClientRect();
  if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom)
    dialog.close();
};
quote.place.oninput = () => quote.place.setCustomValidity('');
const message = $('textarea');
form.onsubmit = (e) => {
  e.preventDefault();
  const place = quote.place.value.trim();
  if (!place) {
    quote.place.setCustomValidity('Escribe la comuna o el sector.');
    quote.place.reportValidity();
    return;
  }
  const kind = quote.material.value;
  const item = kind === 'Por definir' ? 'áridos' : kind.toLowerCase();
  const delivery =
    quote.delivery.selectedIndex === 0
      ? '¿Tienen despacho a ese sector y cuánto cuesta?'
      : '¿Se puede retirar en planta?';
  message.value =
    'Hola, quisiera cotizar ' +
    format(quote.volume.valueAsNumber) +
    ' m³ de ' +
    item +
    ' para una obra en ' +
    place +
    '. ¿Me podrían confirmar disponibilidad y valor? ' +
    delivery +
    ' Gracias.';
  $('#whatsapp').href = 'https://wa.me/56991500796?text=' + encodeURIComponent(message.value);
  $('#copy').textContent = 'Copiar mensaje';
  preview(true);
  message.style.height = 'auto';
  message.style.height = Math.min(message.scrollHeight + 4, innerHeight * 0.39) + 'px';
  message.focus();
  message.setSelectionRange(0, 0);
  message.scrollTop = 0;
};
$('#edit').onclick = () => {
  preview(false);
  quote.material.focus();
};
$('#copy').onclick = async () => {
  try {
    await navigator.clipboard.writeText(message.value);
    $('#copy').textContent = 'Mensaje copiado';
  } catch {
    message.focus();
    message.select();
    $('#copy').textContent = 'Texto seleccionado';
  }
};
