import {
  initBakery3D,
  setBakeryModel,
  getActiveProductForModel,
} from './scene3d.js?v=20261218-4';

const WHATSAPP_NUMBER = '56984099278';

const PRODUCTS = [
  {
    id: 'empanada-pino',
    name: 'Empanada de pino horneada',
    category: 'empanadas',
    price: 2600,
    unit: 'por unidad',
    image: './assets/empanada-pino.webp',
    alt: 'Empanada de pino horneada de masa dorada',
    model3d: 'empanada',
    desc: 'Premiada en degustación a ciegas 2025. Masa delgada quebradiza y pino de carne picada.',
  },
  {
    id: 'empanada-queso',
    name: 'Empanada de queso horno',
    category: 'empanadas',
    price: 2300,
    unit: 'por unidad',
    image: './assets/empanada-queso.webp',
    alt: 'Empanada de queso horneada con relleno fundido',
    model3d: null,
    desc: 'Rellena con queso mantecoso fundido al horno de piso y masa dorada al momento.',
  },
  {
    id: 'marraqueta-1kg',
    name: 'Marraqueta recién horneada',
    category: 'pan',
    price: 2200,
    unit: '1 kg aprox.',
    image: './assets/marraqueta-pan.webp',
    alt: 'Marraquetas chilenas crujientes sobre papel kraft',
    model3d: 'marraqueta',
    desc: 'Corteza dorada crocante y miga liviana tradicional, horneada en tandas durante el día.',
  },
  {
    id: 'hallulla-1kg',
    name: 'Hallulla tradicional',
    category: 'pan',
    price: 2300,
    unit: '1 kg aprox.',
    image: './assets/hallulla-pan.webp',
    alt: 'Hallullas chilenas apiladas sobre papel de panadería',
    model3d: 'hallulla',
    desc: 'Masa sobada de textura firme y pareja, ideal para el desayuno y la once.',
  },
  {
    id: 'pan-amasado-6',
    name: 'Pan amasado de campo',
    category: 'pan',
    price: 2800,
    unit: 'pack 6 unidades',
    image: './assets/pan-amasado.webp',
    alt: 'Pan amasado artesanal sobre paño de lino',
    model3d: null,
    desc: 'Blando, tibio y con ligero enharinado, amasado con manteca según receta casera.',
  },
  {
    id: 'torta-milhojas',
    name: 'Torta mil hojas manjar-nuez',
    category: 'pasteleria',
    price: 24900,
    unit: '15 personas',
    image: './assets/torta-pasteleria.webp',
    alt: 'Torta artesanal de mil hojas con manjar y nueces',
    model3d: 'torta',
    desc: 'Láminas finas de hojarasca horneadas en el local con manjar tradicional y nueces tostadas.',
  },
  {
    id: 'kuchen-frambuesa',
    name: 'Kuchen de frambuesa del Maule',
    category: 'pasteleria',
    price: 13900,
    unit: 'molde 8–10 porciones',
    image: './assets/kuchen-frambuesa.webp',
    alt: 'Kuchen artesanal de frambuesas servido en plato de cerámica',
    model3d: null,
    desc: 'Base suave de mantequilla, crema pastelera, frambuesas frescas y miga dorada.',
  },
  {
    id: 'pack-once-curicana',
    name: 'Pack once curicana familiar',
    category: 'packs',
    price: 23500,
    unit: '1 kg pan + 4 emp. + kuchen',
    image: './assets/pack-once.webp',
    alt: 'Once chilena familiar con bolsa de pan, empanadas y kuchen',
    model3d: null,
    desc: 'Bolsa de marraquetas o hallullas, cuatro empanadas de pino y un kuchen familiar.',
  },
];

let cart = {};
let activeFilter = 'all';
let modality = 'Retiro en Av. Freire 647 (sin fila)';
let timeSlot = 'En 25 minutos';
let toastTimer = null;

function formatCLP(amount) {
  return '$' + amount.toLocaleString('es-CL');
}

function showToast(message) {
  const toast = document.getElementById('toast');
  if (!toast) return;
  toast.textContent = message;
  toast.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toast.hidden = true;
  }, 2400);
}

function updateChileClock() {
  const textEl = document.getElementById('live-status-text');
  if (!textEl) return;

  const now = new Date();
  const santiagoParts = new Intl.DateTimeFormat('en-US', {
    timeZone: 'America/Santiago',
    weekday: 'short',
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  }).formatToParts(now);

  const partMap = Object.fromEntries(santiagoParts.map((p) => [p.type, p.value]));
  const hour = parseInt(partMap.hour, 10);
  const minute = parseInt(partMap.minute, 10);
  const weekday = partMap.weekday;
  const isWeekend = weekday === 'Sat' || weekday === 'Sun';

  const totalMin = hour * 60 + minute;
  const openMin = 7 * 60;
  const closeMin = isWeekend ? 20 * 60 + 45 : 21 * 60;
  const isOpen = totalMin >= openMin && totalMin < closeMin;

  const hh = String(hour).padStart(2, '0');
  const mm = String(minute).padStart(2, '0');
  const closeLabel = isWeekend ? '20:45' : '21:00';

  textEl.textContent = isOpen
    ? `Abierto hoy hasta las ${closeLabel} (${hh}:${mm})`
    : `Cerrado ahora (${hh}:${mm}) · Abre a las 07:00`;
}

function renderCatalog() {
  const grid = document.getElementById('catalog-grid');
  if (!grid) return;

  const filtered =
    activeFilter === 'all'
      ? PRODUCTS
      : PRODUCTS.filter((p) => p.category === activeFilter);

  grid.innerHTML = '';

  filtered.forEach((product) => {
    const qty = cart[product.id] || 0;
    const card = document.createElement('article');
    card.className = 'product-card';

    card.innerHTML = `
      <div class="product-media">
        <img src="${product.image}" alt="${product.alt}" />
      </div>
      <div class="product-body">
        <div class="product-title-row">
          <h3 class="product-title">${product.name}</h3>
          ${
            product.model3d
              ? `<button type="button" class="inspect-3d-btn" data-inspect="${product.model3d}">Ver en 3D</button>`
              : ''
          }
        </div>
        <p class="product-desc">${product.desc}</p>
        <div class="product-footer">
          <div>
            <span class="product-price">${formatCLP(product.price)}</span>
            <span class="product-unit">${product.unit}</span>
          </div>
          ${
            qty === 0
              ? `<button type="button" class="add-btn" data-add="${product.id}">+ Agregar</button>`
              : `<div class="qty-stepper" aria-label="Cantidad de ${product.name}">
                  <button type="button" data-dec="${product.id}" aria-label="Quitar uno">&minus;</button>
                  <span>${qty}</span>
                  <button type="button" data-inc="${product.id}" aria-label="Agregar uno">+</button>
                </div>`
          }
        </div>
      </div>
    `;

    grid.appendChild(card);
  });
}

function buildWhatsAppMessage(entries, totalAmount) {
  if (!entries.length) return '';
  const nameInput = document.getElementById('customer-name');
  const noteInput = document.getElementById('customer-note');
  const customerName = nameInput && nameInput.value.trim() ? nameInput.value.trim() : 'Cliente web';
  const note = noteInput && noteInput.value.trim() ? noteInput.value.trim() : '';

  const lines = [
    'Hola Panadería Freire, quisiera encargar lo siguiente:',
    '',
    ...entries.map(
      ({ product, qty }) =>
        `- ${qty}x ${product.name} (${formatCLP(product.price * qty)})`
    ),
    '',
    `Total referencial: ${formatCLP(totalAmount)}`,
    `Entrega: ${modality}`,
    `Horario estimado: ${timeSlot}`,
    `A nombre de: ${customerName}`,
  ];

  if (note) {
    lines.push(`Nota: ${note}`);
  }
  lines.push('', 'Muchas gracias.');
  return lines.join('\n');
}

function updateCartUI() {
  const entries = Object.entries(cart)
    .map(([id, qty]) => ({ product: PRODUCTS.find((p) => p.id === id), qty }))
    .filter((item) => item.product && item.qty > 0);

  const totalCount = entries.reduce((sum, item) => sum + item.qty, 0);
  const totalAmount = entries.reduce((sum, item) => sum + item.product.price * item.qty, 0);

  const countBadge = document.getElementById('cart-count');
  if (countBadge) countBadge.textContent = String(totalCount);

  const floatingBar = document.getElementById('floating-cart-bar');
  const floatingSummary = document.getElementById('floating-cart-summary');
  if (floatingBar && floatingSummary) {
    floatingBar.hidden = totalCount === 0;
    const label = totalCount === 1 ? '1 producto' : `${totalCount} productos`;
    floatingSummary.textContent = `${label} · ${formatCLP(totalAmount)}`;
  }

  const drawerEmpty = document.getElementById('drawer-empty');
  const drawerItems = document.getElementById('drawer-items');
  const orderFormSection = document.getElementById('order-form-section');
  const drawerTotal = document.getElementById('drawer-total');
  const waLink = document.getElementById('whatsapp-order-link');
  const copyBtn = document.getElementById('copy-order-btn');

  if (drawerEmpty) drawerEmpty.hidden = entries.length > 0;
  if (orderFormSection) orderFormSection.hidden = entries.length === 0;
  if (drawerTotal) drawerTotal.textContent = formatCLP(totalAmount);

  if (drawerItems) {
    drawerItems.innerHTML = entries
      .map(
        ({ product, qty }) => `
        <li class="drawer-item">
          <div>
            <span class="drawer-item-name">${product.name}</span>
            <span class="drawer-item-price">${qty} x ${formatCLP(product.price)} = ${formatCLP(product.price * qty)}</span>
          </div>
          <div class="qty-stepper">
            <button type="button" data-dec="${product.id}" aria-label="Disminuir">&minus;</button>
            <span>${qty}</span>
            <button type="button" data-inc="${product.id}" aria-label="Aumentar">+</button>
          </div>
        </li>
      `
      )
      .join('');
  }

  const message = buildWhatsAppMessage(entries, totalAmount);
  const preview = document.getElementById('whatsapp-preview');
  if (preview) preview.textContent = message;

  if (waLink) {
    if (entries.length > 0) {
      waLink.href = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
      waLink.classList.remove('is-disabled');
      waLink.setAttribute('aria-disabled', 'false');
    } else {
      waLink.href = `https://wa.me/${WHATSAPP_NUMBER}`;
      waLink.classList.add('is-disabled');
      waLink.setAttribute('aria-disabled', 'true');
    }
  }

  if (copyBtn) {
    copyBtn.disabled = entries.length === 0;
  }
}

function changeCart(productId, delta) {
  const current = cart[productId] || 0;
  const next = Math.max(0, current + delta);
  if (next === 0) {
    delete cart[productId];
  } else {
    cart[productId] = next;
  }
  renderCatalog();
  updateCartUI();
}

function openDrawer() {
  const drawer = document.getElementById('order-drawer');
  const backdrop = document.getElementById('drawer-backdrop');
  if (drawer) drawer.hidden = false;
  if (backdrop) backdrop.hidden = false;
  document.body.style.overflow = 'hidden';
}

function closeDrawer() {
  const drawer = document.getElementById('order-drawer');
  const backdrop = document.getElementById('drawer-backdrop');
  if (drawer) drawer.hidden = true;
  if (backdrop) backdrop.hidden = true;
  document.body.style.overflow = '';
}

document.addEventListener('DOMContentLoaded', () => {
  initBakery3D();
  updateChileClock();
  setInterval(updateChileClock, 30000);

  renderCatalog();
  updateCartUI();

  document.querySelectorAll('.model-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      setBakeryModel(btn.dataset.model);
    });
  });

  const addActive3dBtn = document.getElementById('add-active-3d-btn');
  if (addActive3dBtn) {
    addActive3dBtn.addEventListener('click', () => {
      const id = getActiveProductForModel();
      const prod = PRODUCTS.find((p) => p.id === id);
      changeCart(id, 1);
      if (prod) showToast(`${prod.name} agregado al pedido`);
    });
  }

  const inspectEmpanadaBtn = document.getElementById('inspect-empanada-btn');
  if (inspectEmpanadaBtn) {
    inspectEmpanadaBtn.addEventListener('click', () => {
      setBakeryModel('empanada');
      document.getElementById('vitrina-3d').scrollIntoView({ behavior: 'smooth' });
    });
  }

  document.querySelectorAll('.filter-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      activeFilter = btn.dataset.filter;
      document.querySelectorAll('.filter-btn').forEach((b) => {
        b.classList.toggle('is-active', b === btn);
      });
      renderCatalog();
    });
  });

  document.body.addEventListener('click', (e) => {
    const addBtn = e.target.closest('[data-add]');
    if (addBtn) {
      const id = addBtn.dataset.add;
      const prod = PRODUCTS.find((p) => p.id === id);
      changeCart(id, 1);
      if (prod) showToast(`${prod.name} agregado al pedido`);
      return;
    }

    const incBtn = e.target.closest('[data-inc]');
    if (incBtn) {
      changeCart(incBtn.dataset.inc, 1);
      return;
    }

    const decBtn = e.target.closest('[data-dec]');
    if (decBtn) {
      changeCart(decBtn.dataset.dec, -1);
      return;
    }

    const inspectBtn = e.target.closest('[data-inspect]');
    if (inspectBtn) {
      setBakeryModel(inspectBtn.dataset.inspect);
      document.getElementById('vitrina-3d').scrollIntoView({ behavior: 'smooth' });
    }
  });

  ['open-cart-btn', 'hero-order-btn', 'floating-open-btn'].forEach((id) => {
    const el = document.getElementById(id);
    if (el) el.addEventListener('click', openDrawer);
  });

  const closeBtn = document.getElementById('close-drawer-btn');
  const backdrop = document.getElementById('drawer-backdrop');
  if (closeBtn) closeBtn.addEventListener('click', closeDrawer);
  if (backdrop) backdrop.addEventListener('click', closeDrawer);

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeDrawer();
  });

  document.querySelectorAll('[data-modality]').forEach((btn) => {
    btn.addEventListener('click', () => {
      modality = btn.dataset.modality;
      document.querySelectorAll('[data-modality]').forEach((b) => {
        b.classList.toggle('is-active', b === btn);
      });
      updateCartUI();
    });
  });

  document.querySelectorAll('[data-slot]').forEach((btn) => {
    btn.addEventListener('click', () => {
      timeSlot = btn.dataset.slot;
      document.querySelectorAll('[data-slot]').forEach((b) => {
        b.classList.toggle('is-active', b === btn);
      });
      updateCartUI();
    });
  });

  ['customer-name', 'customer-note'].forEach((id) => {
    const input = document.getElementById(id);
    if (input) input.addEventListener('input', updateCartUI);
  });

  const copyBtn = document.getElementById('copy-order-btn');
  if (copyBtn) {
    copyBtn.addEventListener('click', async () => {
      const text = document.getElementById('whatsapp-preview').textContent;
      if (!text) return;
      try {
        await navigator.clipboard.writeText(text);
        showToast('Mensaje copiado');
      } catch {
        showToast('Selecciona el texto de vista previa para copiar');
      }
    });
  }
});
