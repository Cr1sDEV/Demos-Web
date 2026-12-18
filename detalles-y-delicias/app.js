import {
  initShowcase3D,
  setShowcaseModel,
  getActiveShowcaseMeta,
} from './scene3d.js?v=20261218-1';

const WHATSAPP_NUMBER = '56975149129';
const STORAGE_KEY = 'detalles-y-delicias-cart-v1';

const TAG_LABELS = {
  'sin-gluten': 'Sin gluten',
  'sin-lactosa': 'Sin lactosa',
  'sin-azucar': 'Sin azúcar',
  tradicional: 'Tradicional',
};

const PRODUCTS = [
  {
    id: 'torta-chocolate-sa',
    name: 'Torta de chocolate y frambuesa',
    price: 28900,
    unit: '20 porciones',
    tags: ['sin-azucar', 'sin-lactosa'],
    model3d: 'torta-chocolate',
    image: './assets/torta-chocolate-3d.png',
    tone: 'rose',
    desc: 'Bizcocho húmedo de cacao amargo 70%, ganache brillante sin azúcar añadida y frambuesas frescas.',
  },
  {
    id: 'cheesecake-frutos-rojos',
    name: 'Cheesecake de frutos rojos',
    price: 24500,
    unit: '12 porciones',
    tags: ['sin-gluten', 'sin-azucar'],
    model3d: 'cheesecake',
    image: './assets/cheesecake-3d.png',
    tone: 'rose',
    desc: 'Base crocante de galleta de almendras sin gluten, relleno cremoso horneado y coulis natural de berries.',
  },
  {
    id: 'brownies-nuez-sg',
    name: 'Brownies de cacao y nuez',
    price: 11900,
    unit: 'caja x6 unidades',
    tags: ['sin-gluten', 'sin-lactosa', 'sin-azucar'],
    model3d: 'brownies',
    image: './assets/brownies-3d.png',
    tone: 'gold',
    desc: 'Intensos y húmedos por dentro, elaborados con harina de almendras, nueces tostadas y alulosa.',
  },
  {
    id: 'alfajores-coco-sa',
    name: 'Alfajores chilenos con coco',
    price: 9500,
    unit: 'caja x6 unidades',
    tags: ['sin-azucar', 'sin-gluten'],
    model3d: 'alfajores',
    image: './assets/alfajores-3d.png',
    tone: 'gold',
    desc: 'Masa suave de maicena artesanal rellena con manjar sin azúcar añadida y bordes pasados por coco rallado.',
  },
  {
    id: 'torta-zanahoria-sl',
    name: 'Torta de zanahoria y especias',
    price: 25900,
    unit: '15 porciones',
    tags: ['sin-lactosa', 'sin-azucar'],
    model3d: null,
    art: 'carrot-cake',
    tone: 'sage',
    desc: 'Bizcocho aromático con zanahoria fresca, canela, nueces y frosting vegetal sedoso sin lactosa.',
  },
  {
    id: 'kuchen-manzana',
    name: 'Kuchen de manzana del sur',
    price: 14900,
    unit: 'molde 10 porciones',
    tags: ['tradicional'],
    model3d: null,
    art: 'kuchen',
    tone: 'gold',
    desc: 'Receta casera de masa tierna, láminas de manzana acaramelada con canela y miga dorada crocante.',
  },
  {
    id: 'muffins-arandano-sg',
    name: 'Muffins de arándano y limón',
    price: 10500,
    unit: 'caja x6 unidades',
    tags: ['sin-gluten', 'sin-lactosa'],
    model3d: null,
    art: 'muffins',
    tone: 'sage',
    desc: 'Esponjosos, horneados con harina de arroz y avena certificada sin gluten, arándanos frescos y ralladura cítrica.',
  },
  {
    id: 'galletas-avena-sa',
    name: 'Galletas de avena y cacao',
    price: 7900,
    unit: 'frasco x10 unidades',
    tags: ['sin-azucar', 'sin-lactosa'],
    model3d: null,
    art: 'cookies',
    tone: 'gold',
    desc: 'Avena integral tostada, chips de chocolate amargo sin azúcar y aroma suave de vainilla natural.',
  },
  {
    id: 'pie-limon',
    name: 'Pie de limón artesanal',
    price: 13900,
    unit: 'molde 10 porciones',
    tags: ['tradicional'],
    model3d: null,
    art: 'lemon-pie',
    tone: 'gold',
    desc: 'Masa sablée dorada, crema de limón equilibrada y merengue suizo ligeramente sopleteado.',
  },
  {
    id: 'torta-tres-leches',
    name: 'Torta tres leches clásica',
    price: 24900,
    unit: '15 porciones',
    tags: ['tradicional'],
    model3d: null,
    art: 'tres-leches',
    tone: 'rose',
    desc: 'Bizcocho casero remojado en mezcla tradicional de tres leches y coronado con merengue italiano.',
  },
  {
    id: 'trufas-veganas',
    name: 'Trufas de cacao y dátiles',
    price: 10900,
    unit: 'caja x12 unidades',
    tags: ['sin-gluten', 'sin-lactosa', 'sin-azucar'],
    model3d: null,
    art: 'truffles',
    tone: 'sage',
    desc: 'Bocado artesanal de cacao puro, pasta de dátiles, avellanas tostadas y cobertura de cacao amargo.',
  },
  {
    id: 'pan-platano-sg',
    name: 'Pan de plátano y nuez',
    price: 9900,
    unit: 'molde 8–10 rebanadas',
    tags: ['sin-gluten', 'sin-lactosa', 'sin-azucar'],
    model3d: null,
    art: 'banana-bread',
    tone: 'sage',
    desc: 'Húmedo y naturalmente dulce con plátanos maduros, harina de almendras y nueces troceadas.',
  },
];

/* Bespoke inline SVG pastry illustrations for items without 3D renders */
function getPastrySVG(kind) {
  const icons = {
    'carrot-cake': `
      <svg class="product-illustration" viewBox="0 0 180 140" fill="none" aria-hidden="true">
        <ellipse cx="90" cy="116" rx="64" ry="12" fill="#E8D7C8"/>
        <rect x="42" y="56" width="96" height="54" rx="10" fill="#C97E46"/>
        <rect x="42" y="79" width="96" height="8" fill="#FFF8EF"/>
        <path d="M38 58C38 49 46 44 90 44C134 44 142 49 142 58C142 66 131 64 123 68C115 72 108 62 96 66C84 70 76 60 64 66C52 72 38 66 38 58Z" fill="#FFFDF9" stroke="#E7D8C9" stroke-width="1.5"/>
        <path d="M84 42C84 31 94 25 97 38C90 40 87 42 84 42Z" fill="#9DB59A"/>
        <path d="M97 41C101 30 112 31 106 42C102 42 99 42 97 41Z" fill="#6D8C6B"/>
        <circle cx="72" cy="48" r="5" fill="#C9A15B"/>
        <circle cx="110" cy="48" r="5" fill="#C9A15B"/>
      </svg>`,
    kuchen: `
      <svg class="product-illustration" viewBox="0 0 180 140" fill="none" aria-hidden="true">
        <ellipse cx="90" cy="116" rx="66" ry="12" fill="#E6D6C5"/>
        <path d="M34 68H146L137 110H43L34 68Z" fill="#D59E63"/>
        <ellipse cx="90" cy="68" rx="56" ry="18" fill="#F2D199" stroke="#C99252" stroke-width="2"/>
        <path d="M52 67C65 55 82 55 92 67C102 55 119 56 128 67" stroke="#C06B47" stroke-width="4" stroke-linecap="round"/>
        <circle cx="70" cy="68" r="4" fill="#A65E38"/>
        <circle cx="90" cy="64" r="4.5" fill="#A65E38"/>
        <circle cx="110" cy="69" r="4" fill="#A65E38"/>
      </svg>`,
    muffins: `
      <svg class="product-illustration" viewBox="0 0 180 140" fill="none" aria-hidden="true">
        <ellipse cx="90" cy="118" rx="60" ry="10" fill="#DFDDD2"/>
        <path d="M48 76H92L86 112H54L48 76Z" fill="#E7B7B0"/>
        <path d="M44 76C44 56 56 46 70 46C84 46 96 56 96 76H44Z" fill="#E9C795"/>
        <path d="M90 80H134L128 114H96L90 80Z" fill="#9DB59A"/>
        <path d="M86 80C86 60 98 50 112 50C126 50 138 60 138 80H86Z" fill="#F1D5A8"/>
        <circle cx="62" cy="60" r="4.5" fill="#474E78"/>
        <circle cx="77" cy="66" r="4" fill="#474E78"/>
        <circle cx="106" cy="64" r="4.5" fill="#474E78"/>
        <circle cx="121" cy="70" r="4" fill="#474E78"/>
      </svg>`,
    cookies: `
      <svg class="product-illustration" viewBox="0 0 180 140" fill="none" aria-hidden="true">
        <ellipse cx="90" cy="116" rx="58" ry="11" fill="#E7DACB"/>
        <circle cx="68" cy="84" r="28" fill="#CFA171" stroke="#B68553" stroke-width="2"/>
        <circle cx="112" cy="86" r="27" fill="#DCA977" stroke="#BA8856" stroke-width="2"/>
        <circle cx="90" cy="58" r="27" fill="#D5A36F" stroke="#B88652" stroke-width="2"/>
        <circle cx="80" cy="52" r="3.8" fill="#3B2A24"/>
        <circle cx="99" cy="54" r="3.2" fill="#3B2A24"/>
        <circle cx="91" cy="67" r="3.5" fill="#3B2A24"/>
        <circle cx="60" cy="82" r="3.4" fill="#3B2A24"/>
        <circle cx="118" cy="83" r="3.6" fill="#3B2A24"/>
      </svg>`,
    'lemon-pie': `
      <svg class="product-illustration" viewBox="0 0 180 140" fill="none" aria-hidden="true">
        <ellipse cx="90" cy="116" rx="64" ry="12" fill="#EAE0CE"/>
        <path d="M36 78H144L134 110H46L36 78Z" fill="#D9A86A"/>
        <rect x="40" y="68" width="100" height="12" rx="4" fill="#F2D76D"/>
        <path d="M42 68C48 52 60 54 68 44C76 56 84 40 94 40C104 40 112 56 120 45C128 54 136 56 138 68H42Z" fill="#FFFDF9" stroke="#E5D7C6" stroke-width="1.5"/>
        <path d="M90 42C94 44 96 47 95 51" stroke="#C9A15B" stroke-width="2" stroke-linecap="round"/>
      </svg>`,
    'tres-leches': `
      <svg class="product-illustration" viewBox="0 0 180 140" fill="none" aria-hidden="true">
        <ellipse cx="90" cy="116" rx="64" ry="12" fill="#EADBD6"/>
        <rect x="42" y="54" width="96" height="56" rx="12" fill="#FFFDF9" stroke="#E6D5CE" stroke-width="1.8"/>
        <path d="M46 56C56 44 72 46 80 54C88 44 104 44 112 54C120 46 132 46 136 56" stroke="#F0E2D8" stroke-width="6" stroke-linecap="round"/>
        <circle cx="90" cy="44" r="7" fill="#B84B59"/>
        <path d="M90 37C93 30 98 28 102 31" stroke="#6D8C6B" stroke-width="2.2" stroke-linecap="round"/>
        <line x1="56" y1="84" x2="124" y2="84" stroke="#E7B7B0" stroke-width="2" stroke-dasharray="5 5"/>
      </svg>`,
    truffles: `
      <svg class="product-illustration" viewBox="0 0 180 140" fill="none" aria-hidden="true">
        <ellipse cx="90" cy="116" rx="60" ry="11" fill="#E3DDD5"/>
        <circle cx="62" cy="92" r="21" fill="#4A2F26"/>
        <circle cx="116" cy="92" r="21" fill="#3B241D"/>
        <circle cx="89" cy="64" r="22" fill="#54362C"/>
        <path d="M77 56C84 52 94 52 101 58" stroke="#C9A15B" stroke-width="2" stroke-linecap="round" opacity="0.75"/>
        <circle cx="56" cy="86" r="2.2" fill="#C9A15B"/>
        <circle cx="122" cy="88" r="2.2" fill="#9DB59A"/>
        <circle cx="92" cy="60" r="2.4" fill="#E7B7B0"/>
      </svg>`,
    'banana-bread': `
      <svg class="product-illustration" viewBox="0 0 180 140" fill="none" aria-hidden="true">
        <ellipse cx="90" cy="116" rx="64" ry="11" fill="#E5DFD6"/>
        <path d="M40 70C40 50 58 42 90 42C122 42 140 50 140 70V108H40V70Z" fill="#9A663F"/>
        <path d="M48 70C48 56 62 49 90 49C118 49 132 56 132 70V104H48V70Z" fill="#C79263"/>
        <path d="M68 58C76 54 104 54 112 58" stroke="#7A4C2C" stroke-width="2.5" stroke-linecap="round"/>
        <circle cx="72" cy="78" r="4" fill="#7A4C2C"/>
        <circle cx="105" cy="82" r="4.5" fill="#7A4C2C"/>
        <circle cx="88" cy="92" r="3.5" fill="#7A4C2C"/>
      </svg>`,
  };
  return icons[kind] || icons['carrot-cake'];
}

let cart = loadSavedCart();
const activeFilters = new Set();
let toastTimer = null;

function loadSavedCart() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object') return {};
    const clean = {};
    for (const [id, qty] of Object.entries(parsed)) {
      if (PRODUCTS.some((p) => p.id === id) && Number.isInteger(qty) && qty > 0) {
        clean[id] = qty;
      }
    }
    return clean;
  } catch {
    return {};
  }
}

function saveCart() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(cart));
  } catch {
    // Ignore storage quota errors in restricted browsing modes
  }
}

function formatCLP(amount) {
  return '$' + amount.toLocaleString('es-CL');
}

function renderBadgesHTML(tags) {
  return tags
    .map((tag) => `<span class="diet-badge diet-badge--${tag}">${TAG_LABELS[tag] || tag}</span>`)
    .join('');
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

function updateShowcaseHUD(key, meta) {
  const badgesEl = document.getElementById('stage-badges');
  const titleEl = document.getElementById('model-caption');
  const priceEl = document.getElementById('model-price');
  const subEl = document.getElementById('model-subcaption');
  const waBtn = document.getElementById('wa-active-3d-btn');

  if (badgesEl) badgesEl.innerHTML = renderBadgesHTML(meta.tags);
  if (titleEl) titleEl.textContent = meta.title;
  if (priceEl) priceEl.textContent = formatCLP(meta.price);
  if (subEl) subEl.textContent = `${meta.subcaption} (${meta.unit}).`;

  if (waBtn) {
    const tagList = meta.tags.map((t) => TAG_LABELS[t]).join(', ');
    const msg = `Hola Detalles y Delicias, vi "${meta.title}" (${tagList}, ${meta.unit}) en su vitrina 3D y quisiera consultar disponibilidad.`;
    waBtn.href = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`;
  }
}

function syncFilterButtons() {
  const allBtn = document.getElementById('filter-all');
  const hasFilters = activeFilters.size > 0;
  if (allBtn) {
    allBtn.classList.toggle('is-active', !hasFilters);
    allBtn.setAttribute('aria-pressed', !hasFilters ? 'true' : 'false');
  }
  document.querySelectorAll('.filter-chip[data-filter]:not([data-filter="all"])').forEach((btn) => {
    const isOn = activeFilters.has(btn.dataset.filter);
    btn.classList.toggle('is-active', isOn);
    btn.setAttribute('aria-pressed', isOn ? 'true' : 'false');
  });
}

function renderCatalog() {
  const grid = document.getElementById('catalog-grid');
  const countEl = document.getElementById('catalog-count');
  const emptyEl = document.getElementById('catalog-empty');
  if (!grid) return;

  const filtered =
    activeFilters.size === 0
      ? PRODUCTS
      : PRODUCTS.filter((product) =>
          Array.from(activeFilters).every((tag) => product.tags.includes(tag))
        );

  if (countEl) {
    const n = filtered.length;
    const filterNote =
      activeFilters.size > 0
        ? ` · ${Array.from(activeFilters)
            .map((t) => TAG_LABELS[t])
            .join(' + ')}`
        : '';
    countEl.textContent =
      n === 1 ? `Mostrando 1 producto${filterNote}` : `Mostrando ${n} productos${filterNote}`;
  }

  grid.innerHTML = '';

  if (filtered.length === 0) {
    if (emptyEl) emptyEl.hidden = false;
    return;
  }
  if (emptyEl) emptyEl.hidden = true;

  filtered.forEach((product) => {
    const qty = cart[product.id] || 0;
    const card = document.createElement('article');
    card.className = 'product-card';

    const mediaVisual = product.image
      ? `<img src="${product.image}" alt="${product.name}" loading="lazy" />`
      : getPastrySVG(product.art);

    card.innerHTML = `
      <div class="product-media product-media--${product.tone}">
        ${mediaVisual}
        ${
          product.model3d
            ? `<button type="button" class="inspect-3d-pill" data-inspect="${product.model3d}" aria-label="Ver ${product.name} en 3D">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <path d="M12 2L2 7l10 5 10-5-10-5z"></path>
                  <path d="M2 17l10 5 10-5"></path>
                  <path d="M2 12l10 5 10-5"></path>
                </svg>
                Ver en 3D
              </button>`
            : ''
        }
      </div>
      <div class="product-body">
        <div class="product-badges">${renderBadgesHTML(product.tags)}</div>
        <h3 class="product-title">${product.name}</h3>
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

  const nameEl = document.getElementById('customer-name');
  const dateEl = document.getElementById('customer-date');
  const noteEl = document.getElementById('customer-note');

  const customerName = nameEl && nameEl.value.trim() ? nameEl.value.trim() : '';
  const desiredDate = dateEl && dateEl.value ? dateEl.value : '';
  const note = noteEl && noteEl.value.trim() ? noteEl.value.trim() : '';

  const lines = [
    'Hola Detalles y Delicias, quisiera encargar lo siguiente:',
    '',
    ...entries.map(({ product, qty }) => {
      const diet = product.tags.map((t) => TAG_LABELS[t]).join(', ');
      return `- ${qty}x ${product.name} [${diet}] (${formatCLP(product.price * qty)})`;
    }),
    '',
    `Subtotal referencial: ${formatCLP(totalAmount)}`,
  ];

  if (customerName) lines.push(`Nombre: ${customerName}`);
  if (desiredDate) lines.push(`Fecha estimada retiro/entrega: ${desiredDate}`);
  if (note) lines.push(`Notas / alergias: ${note}`);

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
  const clearBtn = document.getElementById('clear-cart-btn');

  if (drawerEmpty) drawerEmpty.hidden = entries.length > 0;
  if (orderFormSection) orderFormSection.hidden = entries.length === 0;
  if (drawerTotal) drawerTotal.textContent = formatCLP(totalAmount);

  if (drawerItems) {
    drawerItems.innerHTML = entries
      .map(({ product, qty }) => {
        const diet = product.tags.map((t) => TAG_LABELS[t]).join(' · ');
        return `
          <li class="drawer-item">
            <div class="drawer-item-info">
              <span class="drawer-item-name">${product.name}</span>
              <span class="drawer-item-tags">${diet}</span>
              <span class="drawer-item-price">${qty} x ${formatCLP(product.price)} = ${formatCLP(product.price * qty)}</span>
            </div>
            <div class="qty-stepper" aria-label="Cantidad de ${product.name}">
              <button type="button" data-dec="${product.id}" aria-label="Quitar uno">&minus;</button>
              <span>${qty}</span>
              <button type="button" data-inc="${product.id}" aria-label="Agregar uno">+</button>
            </div>
          </li>
        `;
      })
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

  if (copyBtn) copyBtn.disabled = entries.length === 0;
  if (clearBtn) clearBtn.disabled = entries.length === 0;
}

function changeCart(productId, delta) {
  const current = cart[productId] || 0;
  const next = Math.max(0, current + delta);
  if (next === 0) {
    delete cart[productId];
  } else {
    cart[productId] = next;
  }
  saveCart();
  renderCatalog();
  updateCartUI();
}

function openDrawer() {
  const drawer = document.getElementById('order-drawer');
  if (drawer && !drawer.open) {
    drawer.showModal();
  }
}

function closeDrawer() {
  const drawer = document.getElementById('order-drawer');
  if (drawer && drawer.open) {
    drawer.close();
  }
}

/* Light-dismiss fallback for browsers lacking <dialog closedby="any"> */
function setupDialogLightDismissFallback() {
  if ('closedBy' in HTMLDialogElement.prototype) return;
  const outside = (e, dialog) => {
    const r = dialog.getBoundingClientRect();
    return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
  };
  document.querySelectorAll('dialog[closedby="any"]').forEach((dialog) => {
    let pressedOutside = false;
    dialog.addEventListener('pointerdown', (e) => {
      pressedOutside = outside(e, dialog);
    });
    dialog.addEventListener('pointerup', (e) => {
      if (pressedOutside && outside(e, dialog)) dialog.close();
    });
  });
}

function setupScrollReveals() {
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const targets = document.querySelectorAll('.pillars-strip, .custom-card, .location-grid');
  if (reduced || !('IntersectionObserver' in window)) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  targets.forEach((el) => {
    el.classList.add('reveal');
    observer.observe(el);
  });
}

document.addEventListener('DOMContentLoaded', () => {
  initShowcase3D({ onModelChange: updateShowcaseHUD });
  setupDialogLightDismissFallback();
  setupScrollReveals();

  renderCatalog();
  updateCartUI();

  // 3D Showcase model switchers
  document.querySelectorAll('.model-chip').forEach((btn) => {
    btn.addEventListener('click', () => {
      setShowcaseModel(btn.dataset.model);
    });
  });

  // Add active 3D product to cart
  const addActiveBtn = document.getElementById('add-active-3d-btn');
  if (addActiveBtn) {
    addActiveBtn.addEventListener('click', () => {
      const meta = getActiveShowcaseMeta();
      if (!meta) return;
      changeCart(meta.productId, 1);
      showToast(`${meta.title} agregado al pedido`);
    });
  }

  // Combinable (AND) dietary filter chips
  document.querySelectorAll('.filter-chip').forEach((btn) => {
    btn.addEventListener('click', () => {
      const value = btn.dataset.filter;
      if (value === 'all') {
        activeFilters.clear();
      } else if (activeFilters.has(value)) {
        activeFilters.delete(value);
      } else {
        activeFilters.add(value);
      }
      syncFilterButtons();
      renderCatalog();
    });
  });

  const resetFiltersBtn = document.getElementById('reset-filters-btn');
  if (resetFiltersBtn) {
    resetFiltersBtn.addEventListener('click', () => {
      activeFilters.clear();
      syncFilterButtons();
      renderCatalog();
    });
  }

  // Delegated catalog & drawer actions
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
      setShowcaseModel(inspectBtn.dataset.inspect);
      const vitrina = document.getElementById('vitrina-3d');
      if (vitrina) vitrina.scrollIntoView({ behavior: 'smooth' });
    }
  });

  // Drawer open/close triggers
  ['open-cart-btn', 'floating-open-btn'].forEach((id) => {
    const el = document.getElementById(id);
    if (el) el.addEventListener('click', openDrawer);
  });

  const closeBtn = document.getElementById('close-drawer-btn');
  if (closeBtn) closeBtn.addEventListener('click', closeDrawer);

  const browseBtn = document.getElementById('drawer-browse-btn');
  if (browseBtn) {
    browseBtn.addEventListener('click', () => {
      closeDrawer();
      const cat = document.getElementById('catalogo');
      if (cat) cat.scrollIntoView({ behavior: 'smooth' });
    });
  }

  // Live update WhatsApp message on input
  ['customer-name', 'customer-date', 'customer-note'].forEach((id) => {
    const input = document.getElementById(id);
    if (input) input.addEventListener('input', updateCartUI);
  });

  const copyBtn = document.getElementById('copy-order-btn');
  if (copyBtn) {
    copyBtn.addEventListener('click', async () => {
      const preview = document.getElementById('whatsapp-preview');
      if (!preview || !preview.textContent) return;
      try {
        await navigator.clipboard.writeText(preview.textContent);
        showToast('Mensaje copiado al portapapeles');
      } catch {
        showToast('Selecciona el texto de vista previa para copiarlo');
      }
    });
  }

  const clearBtn = document.getElementById('clear-cart-btn');
  if (clearBtn) {
    clearBtn.addEventListener('click', () => {
      cart = {};
      saveCart();
      renderCatalog();
      updateCartUI();
      showToast('Bolsa vaciada');
    });
  }
});
