import {
  initBakery3D,
  setBakeryModel,
  getActiveProductForModel,
} from './scene3d.js';

const WHATSAPP_NUMBER = '56984099278';

const PRODUCTS = [
  {
    id: 'empanada-pino',
    name: 'Empanada de Pino Horneada',
    category: 'empanadas',
    badge: '1.er Lugar Curicó 2025',
    price: 2600,
    unit: 'por unidad',
    image: './assets/empanada-pino.webp',
    alt: 'Empanada de pino horneada de masa dorada',
    model3d: 'empanada',
    desc: 'Premiada en degustación a ciegas 2025. Masa delgada quebradiza y pino jugoso de carne picada.',
  },
  {
    id: 'empanada-queso',
    name: 'Empanada de Queso Horno',
    category: 'empanadas',
    badge: 'Sale caliente',
    price: 2300,
    unit: 'por unidad',
    image: './assets/empanada-pino.webp',
    alt: 'Empanada de queso dorada recién horneada',
    model3d: 'empanada',
    desc: 'Rellena con queso mantecoso fundido al horno de piso, dorada y crujiente al momento.',
  },
  {
    id: 'marraqueta-1kg',
    name: 'Marraqueta Recién Horneada',
    category: 'pan',
    badge: 'Horneado continuo',
    price: 2200,
    unit: '1 kg aprox.',
    image: './assets/marraqueta-pan.webp',
    alt: 'Marraquetas crujientes en canasto con harina',
    model3d: 'marraqueta',
    desc: 'Corteza dorada crocante y miga suave tradicional, horneada en tandas durante toda la jornada.',
  },
  {
    id: 'hallulla-1kg',
    name: 'Hallulla Tradicional',
    category: 'pan',
    badge: 'Favorita de la once',
    price: 2300,
    unit: '1 kg aprox.',
    image: './assets/marraqueta-pan.webp',
    alt: 'Hallullas doradas tradicionales recién salidas del horno',
    model3d: 'hallulla',
    desc: 'Masa sobada de textura firme y pareja, ideal para el desayuno y la once familiar.',
  },
  {
    id: 'pan-amasado-6',
    name: 'Pan Amasado de Campo',
    category: 'pan',
    badge: 'Receta tradicional',
    price: 2800,
    unit: 'pack 6 unidades',
    image: './assets/horno-panaderia.webp',
    alt: 'Pan amasado artesanal saliendo del horno',
    model3d: 'hallulla',
    desc: 'Esponjoso, dorado y tibio, preparado con receta tradicional para el fin de semana.',
  },
  {
    id: 'torta-milhojas',
    name: 'Torta Mil Hojas Manjar-Nuez',
    category: 'pasteleria',
    badge: 'Encargo recomendado',
    price: 24900,
    unit: '15 personas',
    image: './assets/torta-pasteleria.webp',
    alt: 'Torta artesanal de mil hojas con manjar y nueces',
    model3d: 'torta',
    desc: 'Láminas finas de hojarasca horneadas a diario con manjar tradicional y nueces tostadas.',
  },
  {
    id: 'kuchen-frambuesa',
    name: 'Kuchen de Frambuesa del Maule',
    category: 'pasteleria',
    badge: 'Fruta de estación',
    price: 13900,
    unit: 'molde 8–10 porciones',
    image: './assets/torta-pasteleria.webp',
    alt: 'Kuchen artesanal con frambuesas frescas',
    model3d: 'torta',
    desc: 'Masa tierna con crema pastelera suave, frambuesas jugosas y miga dorada crujiente.',
  },
  {
    id: 'pack-once-curicana',
    name: 'Pack Once Curicana Familiar',
    category: 'packs',
    badge: 'Listo sin fila',
    price: 23500,
    unit: '1 kg pan + 4 emp. + kuchen',
    image: './assets/horno-panaderia.webp',
    alt: 'Pack familiar con pan, empanadas y kuchen para la once',
    model3d: 'empanada',
    desc: 'Incluye 1 kg de marraquetas o hallullas, 4 empanadas de pino premiadas y 1 kuchen familiar.',
  },
];

const CRITERIA = [
  {
    title: 'Masa delgada, suave y ligeramente quebradiza',
    score: 'Evaluación a ciegas · 2025',
    desc: 'Capas finas que crujen al primer bocado sin resecarse ni desarmarse al sostener el caldo del pino.',
  },
  {
    title: 'Pliegues proporcionados y repulgue firme',
    score: 'Sellado artesanal',
    desc: 'Borde trenzado a mano en el ángulo exacto para conservar la jugosidad interior sin abrirse en el horno.',
  },
  {
    title: 'Pino generoso y equilibrado de carne picada',
    score: 'Sabor curicano',
    desc: 'Carne de vacuno picada con cebolla en cubos cocida a fuego lento, aliño balanceado, aceituna negra y huevo.',
  },
  {
    title: 'Horneado parejo sin partes crudas',
    score: 'Control de piso y dorador',
    desc: 'Base firme, dorado uniforme y salida en tandas frescas desde Av. Freire 647.',
  },
];

let cart = {};
let activeFilter = 'all';
let modality = 'Retiro Sin Fila en Av. Freire 647';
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
  }, 2600);
}

function updateChileClock() {
  const pill = document.getElementById('live-status-pill');
  const textEl = document.getElementById('live-status-text');
  const batchEl = document.getElementById('next-batch-countdown');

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

  if (pill && textEl) {
    pill.classList.toggle('is-closed', !isOpen);
    const hh = String(hour).padStart(2, '0');
    const mm = String(minute).padStart(2, '0');
    const closeLabel = isWeekend ? '20:45' : '21:00';
    textEl.textContent = isOpen
      ? `Abierto en Curicó · ${hh}:${mm} (hasta ${closeLabel})`
      : `Cerrado ahora (${hh}:${mm}) · Abre 07:00`;
  }

  if (batchEl) {
    const minsToNext = 30 - (minute % 30);
    batchEl.textContent = isOpen
      ? `En ${minsToNext} min · Marraquetas y Empanadas`
      : 'Primera tanda fresca desde las 07:00 hrs';
  }
}

function attachTiltEffect(el) {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  if (window.matchMedia('(pointer: coarse)').matches) return;

  el.addEventListener('pointermove', (e) => {
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    const rx = (0.5 - py) * 9;
    const ry = (px - 0.5) * 10;
    el.style.transform = `perspective(900px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) translateY(-4px)`;
    el.style.setProperty('--gx', `${(px * 100).toFixed(1)}%`);
    el.style.setProperty('--gy', `${(py * 100).toFixed(1)}%`);
  });

  el.addEventListener('pointerleave', () => {
    el.style.transform = '';
  });
}

function renderCatalog() {
  const grid = document.getElementById('catalog-grid');
  if (!grid) return;

  const filtered = activeFilter === 'all'
    ? PRODUCTS
    : PRODUCTS.filter((p) => p.category === activeFilter);

  grid.innerHTML = '';

  filtered.forEach((product, idx) => {
    const qty = cart[product.id] || 0;
    const card = document.createElement('article');
    card.className = 'product-card tilt-card';
    card.style.animationDelay = `${idx * 45}ms`;

    card.innerHTML = `
      <div class="tilt-glare" aria-hidden="true"></div>
      <div class="product-media">
        <img src="${product.image}" alt="${product.alt}" />
        <span class="product-badge">${product.badge}</span>
        <button type="button" class="inspect-3d-btn" data-inspect="${product.model3d}">
          Ver en 3D
        </button>
      </div>
      <div class="product-body">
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

    attachTiltEffect(card);
    grid.appendChild(card);
  });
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

function buildWhatsAppMessage(entries, totalAmount) {
  if (!entries.length) return '';
  const nameInput = document.getElementById('customer-name');
  const noteInput = document.getElementById('customer-note');
  const customerName = nameInput && nameInput.value.trim() ? nameInput.value.trim() : 'Cliente web';
  const note = noteInput && noteInput.value.trim() ? noteInput.value.trim() : '';

  const lines = [
    'Hola equipo de Panadería Freire, quisiera confirmar el siguiente encargo:',
    '',
    ...entries.map(
      ({ product, qty }) =>
        `- ${qty}x ${product.name} (${formatCLP(product.price * qty)})`
    ),
    '',
    `Total referencial: ${formatCLP(totalAmount)}`,
    `Modalidad: ${modality}`,
    `Horario estimado: ${timeSlot}`,
    `A nombre de: ${customerName}`,
  ];

  if (note) {
    lines.push(`Nota: ${note}`);
  }
  lines.push('', 'Muchas gracias.');
  return lines.join('\n');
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

function initScrollRevealsAndParallax() {
  const revealEls = document.querySelectorAll('.reveal-on-scroll');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const delay = entry.target.dataset.delay || 0;
            entry.target.style.transitionDelay = `${delay}ms`;
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    revealEls.forEach((el) => observer.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('is-visible'));
  }

  const parallaxImg = document.getElementById('story-parallax-img');
  if (parallaxImg && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    window.addEventListener(
      'scroll',
      () => {
        const rect = parallaxImg.parentElement.getBoundingClientRect();
        const offset = Math.max(-40, Math.min(40, rect.top * -0.08));
        parallaxImg.style.transform = `translate3d(0, ${offset.toFixed(1)}px, 0) scale(1.06)`;
      },
      { passive: true }
    );
  }
}

document.addEventListener('DOMContentLoaded', () => {
  initBakery3D();
  updateChileClock();
  setInterval(updateChileClock, 30000);

  renderCatalog();
  updateCartUI();
  initScrollRevealsAndParallax();

  document.querySelectorAll('.tilt-card').forEach(attachTiltEffect);

  // 3D model switcher buttons
  document.querySelectorAll('.model-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      setBakeryModel(btn.dataset.model);
    });
  });

  // Add currently active 3D piece
  const addActive3dBtn = document.getElementById('add-active-3d-btn');
  if (addActive3dBtn) {
    addActive3dBtn.addEventListener('click', () => {
      const id = getActiveProductForModel();
      const prod = PRODUCTS.find((p) => p.id === id);
      changeCart(id, 1);
      if (prod) showToast(`${prod.name} agregado al encargo`);
    });
  }

  // Jury criteria selector
  document.querySelectorAll('.criterion-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const idx = parseInt(btn.dataset.index, 10);
      const data = CRITERIA[idx];
      if (!data) return;
      document.querySelectorAll('.criterion-btn').forEach((b) => {
        const active = b === btn;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-selected', String(active));
      });
      document.getElementById('criterion-title').textContent = data.title;
      document.getElementById('criterion-score').textContent = data.score;
      document.getElementById('criterion-desc').textContent = data.desc;
    });
  });

  // Catalog filter buttons
  document.querySelectorAll('.filter-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      activeFilter = btn.dataset.filter;
      document.querySelectorAll('.filter-btn').forEach((b) => {
        b.classList.toggle('is-active', b === btn);
      });
      renderCatalog();
    });
  });

  // Catalog + Drawer delegated clicks
  document.body.addEventListener('click', (e) => {
    const addBtn = e.target.closest('[data-add]');
    if (addBtn) {
      const id = addBtn.dataset.add;
      const prod = PRODUCTS.find((p) => p.id === id);
      changeCart(id, 1);
      if (prod) showToast(`${prod.name} agregado al encargo`);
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

  // Drawer open/close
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

  // Modality & Time slot controls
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
        showToast('Resumen de encargo copiado');
      } catch {
        showToast('Selecciona el texto de vista previa para copiar');
      }
    });
  }
});
