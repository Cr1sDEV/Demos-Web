import { selectFeatured3D, FEATURED_3D } from './scene3d.js?v=20261218-2';

const PRODUCTS = [
  {
    id: 'camion-mixer',
    name: 'Camión Mixer RC',
    category: 'juguetes',
    categoryLabel: 'Juguetes y novedades',
    price: 13990,
    image: './assets/camion-mixer.webp',
    desc: 'Camión mezclador a control remoto 2.4 GHz. Disponible también en la vitrina 3D principal.',
    featured3d: 'camion',
  },
  {
    id: 'tren-spray',
    name: 'Tren Spray con luces',
    category: 'juguetes',
    categoryLabel: 'Juguetes y novedades',
    price: 7990,
    image: './assets/tren-spray.webp',
    desc: 'Tren de juguete con luces, sonido y efecto de vapor. Disponible también en la vitrina 3D principal.',
    featured3d: 'tren',
  },
  {
    id: 'olla-presion',
    name: 'Olla a presión 7 litros',
    category: 'hogar',
    categoryLabel: 'Hogar e iluminación',
    price: 21990,
    image: './assets/olla-presion.webp',
    desc: 'Olla a presión familiar de 7 litros en acero con cierre superior de arco. Disponible también en 3D.',
    featured3d: 'olla',
  },
  {
    id: 'box-squishy',
    name: 'Box Squishy Sorpresa',
    category: 'juguetes',
    categoryLabel: 'Juguetes y novedades',
    price: 10990,
    image: './assets/box-squishy.webp',
    desc: 'Incluye 5 squishis grandes no tóxicos, 1 dumpling sorpresa y 12 masitas foami.',
  },
  {
    id: 'especiero-9',
    name: 'Especiero giratorio 9 frascos',
    category: 'hogar',
    categoryLabel: 'Hogar e iluminación',
    price: 6990,
    image: './assets/especiero-9.webp',
    desc: 'Base giratoria compacta con 9 frascos de vidrio. También en versión de 12 frascos a $7.990.',
  },
  {
    id: 'bobbie-goods',
    name: 'Cuaderno Bobbie Goods tapa dura',
    category: 'libreria',
    categoryLabel: 'Librería y papelería',
    price: 1990,
    oldPrice: 3500,
    image: './assets/bobbie-goods.webp',
    desc: 'Cuaderno para colorear tapa extra dura de 48 hojas en precio rebajado.',
  },
  {
    id: 'puzzle-24',
    name: 'Puzzle 24 piezas grandes',
    category: 'juguetes',
    categoryLabel: 'Juguetes y novedades',
    price: 2500,
    coursePrice: 1990,
    image: './assets/puzzle-24.webp',
    desc: 'Rompecabezas infantil de 24 piezas grandes con tarifa rebajada para compras de curso.',
  },
  {
    id: 'ventilador-ampolleta',
    name: 'Ventilador con ampolleta',
    category: 'hogar',
    categoryLabel: 'Hogar e iluminación',
    price: 5990,
    image: './assets/ventilador-ampolleta.webp',
    desc: 'Ventilador compacto con luz LED integrada que se conecta directo al soquete tradicional.',
  },
  {
    id: 'bloques-magneticos',
    name: 'Bloques magnéticos 66 piezas',
    category: 'juguetes',
    categoryLabel: 'Juguetes y novedades',
    price: 21990,
    image: './assets/bloques-magneticos.webp',
    desc: 'Set de construcción magnética de 66 piezas traslúcidas para armar figuras 3D.',
  },
  {
    id: 'capibara-accesorios',
    name: 'Capibara con accesorios',
    category: 'juguetes',
    categoryLabel: 'Juguetes y novedades',
    price: 11990,
    image: './assets/capibara-accesorios.webp',
    desc: 'Set de juego de capibara con mini accesorios y figuras para niños.',
  },
  {
    id: 'lapices-bicolors',
    name: 'Set 30 lápices (60 colores)',
    category: 'libreria',
    categoryLabel: 'Librería y papelería',
    price: 3990,
    image: './assets/lapices-bicolors.webp',
    desc: 'Caja de 30 lápices doble punta Bicolors que rinden 60 tonos distintos.',
  },
  {
    id: 'antorcha-solar',
    name: 'Luz antorcha solar exterior',
    category: 'hogar',
    categoryLabel: 'Hogar e iluminación',
    price: 2500,
    image: './assets/antorcha-solar.webp',
    desc: 'Luminaria solar con efecto llama cálida para jardín o entrada, precio por unidad.',
  },
  {
    id: 'rodillo-pelusas',
    name: 'Rodillo quita pelusas + 3 repuestos',
    category: 'hogar',
    categoryLabel: 'Hogar e iluminación',
    price: 1200,
    image: './assets/rodillo-pelusas.webp',
    desc: 'Rodillo adhesivo para ropa y tapices con 3 rollos de repuesto incluidos.',
  },
  {
    id: 'squishy-paletas',
    name: 'Squishy de paletas',
    category: 'juguetes',
    categoryLabel: 'Juguetes y novedades',
    price: 1990,
    coursePrice: 1590,
    image: './assets/squishy-paletas.webp',
    desc: 'Squishies blandos con forma de paletas de helado en varios diseños.',
  },
  {
    id: 'burbujas-disenos',
    name: 'Burbujas con diseños 200 ml',
    category: 'libreria',
    categoryLabel: 'Librería y papelería',
    price: 1990,
    coursePrice: 1590,
    image: './assets/burbujas-disenos.webp',
    desc: 'Tubos de burbujas de 200 ml con figuras en la tapa, varios modelos.',
  },
  {
    id: 'pistola-agua',
    name: 'Pistola de agua Water Gun',
    category: 'juguetes',
    categoryLabel: 'Juguetes y novedades',
    price: 1500,
    image: './assets/pistola-agua.webp',
    desc: 'Pistola de agua liviana para verano, disponible en varios colores.',
  },
];

const BRANCHES = {
  'san-javier': {
    name: 'San Javier',
    address: 'Miraflores 1380, San Javier (cerca de BancoEstado)',
    mapQuery: 'Miraflores 1380, San Javier, Chile',
    schedule: [
      { day: 1, label: 'Lunes', blocks: [[570, 1100]], text: '09:30 a 18:20' },
      { day: 2, label: 'Martes', blocks: [[570, 1100]], text: '09:30 a 18:20' },
      { day: 3, label: 'Miércoles', blocks: [[570, 1100]], text: '09:30 a 18:20' },
      { day: 4, label: 'Jueves', blocks: [[570, 1100]], text: '09:30 a 18:20' },
      { day: 5, label: 'Viernes', blocks: [[570, 1100]], text: '09:30 a 18:20' },
      { day: 6, label: 'Sábado', blocks: [[600, 950]], text: '10:00 a 15:50' },
      { day: 0, label: 'Domingo', blocks: [], text: 'Cerrado' },
    ],
  },
  linares: {
    name: 'Linares',
    address: 'Independencia 699-B, Linares (cerca de esquina Yumbel)',
    mapQuery: 'Independencia 699, Linares, Chile',
    schedule: [
      { day: 1, label: 'Lunes', blocks: [[570, 810], [870, 1080]], text: '09:30 a 13:30 · 14:30 a 18:00' },
      { day: 2, label: 'Martes', blocks: [[570, 810], [870, 1080]], text: '09:30 a 13:30 · 14:30 a 18:00' },
      { day: 3, label: 'Miércoles', blocks: [[570, 810], [870, 1080]], text: '09:30 a 13:30 · 14:30 a 18:00' },
      { day: 4, label: 'Jueves', blocks: [[570, 810], [870, 1080]], text: '09:30 a 13:30 · 14:30 a 18:00' },
      { day: 5, label: 'Viernes', blocks: [[570, 810], [870, 1105]], text: '09:30 a 13:30 · 14:30 a 18:25' },
      { day: 6, label: 'Sábado', blocks: [[600, 950]], text: '10:00 a 15:50' },
      { day: 0, label: 'Domingo', blocks: [], text: 'Cerrado' },
    ],
  },
};

function formatCLP(amount) {
  return '$' + amount.toLocaleString('es-CL');
}

function formatMins(m) {
  const hh = String(Math.floor(m / 60)).padStart(2, '0');
  const mm = String(m % 60).padStart(2, '0');
  return `${hh}:${mm}`;
}

function getChileNow() {
  const parts = new Intl.DateTimeFormat('en-US', {
    timeZone: 'America/Santiago',
    weekday: 'short',
    hour: '2-digit',
    minute: '2-digit',
    hourCycle: 'h23',
  }).formatToParts(new Date());
  const map = {};
  parts.forEach((p) => {
    map[p.type] = p.value;
  });
  const dayMap = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 };
  return {
    day: dayMap[map.weekday] ?? 1,
    mins: parseInt(map.hour || '12', 10) * 60 + parseInt(map.minute || '0', 10),
  };
}

function getBranchStatus(branchKey) {
  const branch = BRANCHES[branchKey] || BRANCHES['san-javier'];
  const { day, mins } = getChileNow();
  const today = branch.schedule.find((d) => d.day === day);

  if (today && today.blocks.length) {
    for (const [start, end] of today.blocks) {
      if (mins >= start && mins < end) {
        return {
          open: true,
          day,
          shortText: `${branch.name} · Abierto`,
          detailText: `${branch.name}: abierto ahora · cierra a las ${formatMins(end)}`,
        };
      }
      if (mins < start) {
        return {
          open: false,
          day,
          shortText: `${branch.name} · Cerrado`,
          detailText: `${branch.name}: cerrado · abre hoy a las ${formatMins(start)}`,
        };
      }
    }
  }

  for (let offset = 1; offset <= 7; offset += 1) {
    const nextDay = (day + offset) % 7;
    const entry = branch.schedule.find((d) => d.day === nextDay);
    if (entry && entry.blocks.length) {
      const dayWord = offset === 1 ? `mañana ${entry.label.toLowerCase()}` : `el ${entry.label.toLowerCase()}`;
      return {
        open: false,
        day,
        shortText: `${branch.name} · Cerrado`,
        detailText: `${branch.name}: cerrado · abre ${dayWord} a las ${formatMins(entry.blocks[0][0])}`,
      };
    }
  }
  return { open: false, day, shortText: 'Cerrado', detailText: 'Horario referencial' };
}

/* ---------- Modern Web Guidance: Dialog Light-Dismiss Fallback (Safari) ---------- */
function attachLightDismissFallback(dialog) {
  if (!dialog || 'closedBy' in HTMLDialogElement.prototype) return;
  dialog.addEventListener('click', (event) => {
    if (event.target !== dialog) return;
    const rect = dialog.getBoundingClientRect();
    const inside =
      rect.top <= event.clientY &&
      event.clientY <= rect.top + rect.height &&
      rect.left <= event.clientX &&
      event.clientX <= rect.left + rect.width;
    if (!inside) dialog.close();
  });
}

/* ---------- State ---------- */
let activeFeaturedKey = 'camion';
let activeCategory = 'all';
let searchQuery = '';
let activeBranch = 'san-javier';
const listMap = new Map();
let lastDialogTrigger = null;

function updateListBadges() {
  let totalQty = 0;
  listMap.forEach((q) => {
    totalQty += q;
  });
  const headerCount = document.getElementById('header-list-count');
  const mobileCount = document.getElementById('mobile-list-count');
  if (headerCount) headerCount.textContent = String(totalQty);
  if (mobileCount) mobileCount.textContent = String(totalQty);
}

function addToList(productId) {
  listMap.set(productId, (listMap.get(productId) || 0) + 1);
  updateListBadges();
}

function buildListSummaryText() {
  if (listMap.size === 0) return 'Hola Almendra, quisiera consultar disponibilidad de productos.';
  const lines = ['Hola Almendra, quisiera consultar disponibilidad de esta lista:'];
  let total = 0;
  listMap.forEach((qty, id) => {
    const p = PRODUCTS.find((item) => item.id === id);
    if (!p) return;
    total += p.price * qty;
    lines.push(`- ${qty}x ${p.name} (${formatCLP(p.price)})`);
  });
  lines.push(`Total referencial: ${formatCLP(total)}`);
  lines.push(`Sucursal de interés: ${BRANCHES[activeBranch].name}`);
  return lines.join('\n');
}

function renderListDialog() {
  const container = document.getElementById('list-items-container');
  const totalEl = document.getElementById('list-total-amount');
  const emailBtn = document.getElementById('email-list-btn');
  if (!container || !totalEl) return;

  if (listMap.size === 0) {
    container.innerHTML = '<p class="panel-note">Aún no agregas productos a tu lista.</p>';
    totalEl.textContent = '$0';
  } else {
    container.innerHTML = '';
    let total = 0;
    listMap.forEach((qty, id) => {
      const p = PRODUCTS.find((item) => item.id === id);
      if (!p) return;
      total += p.price * qty;
      const row = document.createElement('div');
      row.className = 'list-item-row';
      row.innerHTML = `
        <div>
          <div class="list-item-name">${p.name}</div>
          <div class="list-item-sub tabular-num">${formatCLP(p.price)} c/u</div>
        </div>
        <div class="list-qty-controls">
          <button type="button" class="qty-btn" data-qty-dec="${p.id}" aria-label="Quitar uno de ${p.name}">-</button>
          <span class="tabular-num">${qty}</span>
          <button type="button" class="qty-btn" data-qty-inc="${p.id}" aria-label="Sumar uno de ${p.name}">+</button>
        </div>
      `;
      container.appendChild(row);
    });
    totalEl.textContent = formatCLP(total);

    container.querySelectorAll('[data-qty-dec]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.dataset.qtyDec;
        const next = (listMap.get(id) || 1) - 1;
        if (next <= 0) listMap.delete(id);
        else listMap.set(id, next);
        updateListBadges();
        renderListDialog();
      });
    });
    container.querySelectorAll('[data-qty-inc]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.dataset.qtyInc;
        listMap.set(id, (listMap.get(id) || 0) + 1);
        updateListBadges();
        renderListDialog();
      });
    });
  }

  if (emailBtn) {
    const subject = encodeURIComponent('Consulta de lista de productos - Almendra');
    const body = encodeURIComponent(buildListSummaryText());
    emailBtn.href = `mailto:leandravega@hotmail.com?subject=${subject}&body=${body}`;
  }
}

/* ---------- Featured 3D Picker ---------- */
function initFeaturedPicker() {
  document.querySelectorAll('#featured-picker .featured-tab').forEach((tab) => {
    tab.addEventListener('click', () => {
      activeFeaturedKey = tab.dataset.model;
      document.querySelectorAll('#featured-picker .featured-tab').forEach((t) => {
        const active = t === tab;
        t.classList.toggle('is-active', active);
        t.setAttribute('aria-selected', String(active));
      });
      selectFeatured3D(activeFeaturedKey);
    });
  });

  const addHeroBtn = document.getElementById('hero-add-featured');
  if (addHeroBtn) {
    addHeroBtn.addEventListener('click', () => {
      const prodId = FEATURED_3D[activeFeaturedKey]?.id || 'camion-mixer';
      addToList(prodId);
      const orig = addHeroBtn.textContent;
      addHeroBtn.textContent = 'Agregado a tu lista';
      window.setTimeout(() => {
        addHeroBtn.textContent = orig;
      }, 1300);
    });
  }
}

/* ---------- Catalog Grid & Product Dialog ---------- */
function openProductDialog(productId) {
  const p = PRODUCTS.find((item) => item.id === productId);
  const dialog = document.getElementById('product-dialog');
  if (!p || !dialog) return;

  document.getElementById('dialog-title').textContent = p.name;
  const img = document.getElementById('dialog-img');
  img.src = p.image;
  img.alt = p.name;
  document.getElementById('dialog-cat').textContent = p.categoryLabel;
  document.getElementById('dialog-price').textContent = formatCLP(p.price);
  const courseEl = document.getElementById('dialog-course-price');
  courseEl.textContent = p.coursePrice ? `Precio Cursos: ${formatCLP(p.coursePrice)}` : '';
  courseEl.style.display = p.coursePrice ? 'block' : 'none';
  document.getElementById('dialog-desc').textContent = p.desc;

  const addBtn = document.getElementById('dialog-add-btn');
  addBtn.onclick = () => {
    addToList(p.id);
    dialog.close();
  };

  dialog.showModal();
  document.getElementById('product-dialog-close')?.focus();
}

function renderCatalog() {
  const grid = document.getElementById('catalog-grid');
  if (!grid) return;

  const q = searchQuery.trim().toLowerCase();
  const list = PRODUCTS.filter((p) => {
    const matchCat =
      activeCategory === 'all'
        ? true
        : activeCategory === 'cursos'
          ? Boolean(p.coursePrice)
          : p.category === activeCategory;
    const matchQ = !q || p.name.toLowerCase().includes(q) || p.desc.toLowerCase().includes(q);
    return matchCat && matchQ;
  });

  grid.innerHTML = '';

  if (list.length === 0) {
    const empty = document.createElement('div');
    empty.className = 'catalog-empty';
    empty.textContent = 'No encontramos productos con ese filtro. Prueba otra categoría o borra la búsqueda.';
    grid.appendChild(empty);
    return;
  }

  list.forEach((p) => {
    const card = document.createElement('article');
    card.className = 'product-card';
    card.innerHTML = `
      <img src="${p.image}" alt="${p.name}" width="640" height="480" loading="lazy" />
      <header>
        <span class="product-cat">${p.categoryLabel}</span>
        <h3><button type="button" class="card-trigger" data-view-product="${p.id}">${p.name}</button></h3>
      </header>
      <footer>
        <div class="product-prices">
          <div class="price-row">
            <span class="price-main tabular-num">${formatCLP(p.price)}</span>
            ${p.oldPrice ? `<span class="price-old tabular-num">${formatCLP(p.oldPrice)}</span>` : ''}
          </div>
          ${p.coursePrice ? `<span class="price-course tabular-num">Cursos ${formatCLP(p.coursePrice)}</span>` : ''}
        </div>
        <button type="button" class="btn-add-tile" data-add-product="${p.id}" aria-label="Agregar ${p.name} a mi lista">+ Lista</button>
      </footer>
    `;
    grid.appendChild(card);
  });

  grid.querySelectorAll('[data-view-product]').forEach((btn) => {
    btn.addEventListener('click', () => {
      lastDialogTrigger = btn;
      openProductDialog(btn.dataset.viewProduct);
    });
  });

  grid.querySelectorAll('[data-add-product]').forEach((btn) => {
    btn.addEventListener('click', () => {
      addToList(btn.dataset.addProduct);
      const prev = btn.textContent;
      btn.textContent = 'Agregado';
      btn.classList.add('is-added');
      window.setTimeout(() => {
        btn.textContent = prev;
        btn.classList.remove('is-added');
      }, 1000);
    });
  });
}

function initCatalogControls() {
  const counts = {
    all: PRODUCTS.length,
    juguetes: PRODUCTS.filter((p) => p.category === 'juguetes').length,
    hogar: PRODUCTS.filter((p) => p.category === 'hogar').length,
    libreria: PRODUCTS.filter((p) => p.category === 'libreria').length,
    cursos: PRODUCTS.filter((p) => Boolean(p.coursePrice)).length,
  };
  document.querySelectorAll('[data-cat-count]').forEach((el) => {
    const k = el.dataset.catCount;
    if (counts[k] !== undefined) el.textContent = String(counts[k]);
  });

  const setCategory = (cat) => {
    activeCategory = cat;
    document.querySelectorAll('#category-filters .filter-btn').forEach((b) => {
      const active = b.dataset.category === cat;
      b.classList.toggle('is-active', active);
      b.setAttribute('aria-pressed', String(active));
    });
    renderCatalog();
  };

  document.querySelectorAll('#category-filters .filter-btn').forEach((btn) => {
    btn.addEventListener('click', () => setCategory(btn.dataset.category));
  });

  const searchInput = document.getElementById('catalog-search');
  if (searchInput) {
    searchInput.addEventListener('input', () => {
      searchQuery = searchInput.value;
      renderCatalog();
    });
  }

  const coursesCta = document.getElementById('filter-courses-cta');
  if (coursesCta) {
    coursesCta.addEventListener('click', () => {
      setCategory('cursos');
      document.getElementById('catalogo')?.scrollIntoView({ behavior: 'smooth' });
    });
  }

  renderCatalog();
}

/* ---------- Branches & Live Chile Schedule ---------- */
function renderBranch() {
  const branch = BRANCHES[activeBranch] || BRANCHES['san-javier'];
  const status = getBranchStatus(activeBranch);

  const headerStatus = document.getElementById('header-status');
  const branchBanner = document.getElementById('branch-live-banner');
  const branchText = document.getElementById('branch-live-text');
  const addrEl = document.getElementById('branch-address');
  const tbody = document.getElementById('branch-hours-body');
  const mapFrame = document.getElementById('branch-map-frame');
  const mapsCta = document.getElementById('branch-maps-cta');

  [headerStatus, branchBanner].forEach((el) => {
    if (!el) return;
    el.classList.toggle('is-open-now', status.open);
    el.classList.toggle('is-closed-now', !status.open);
  });

  if (headerStatus) {
    const s = headerStatus.querySelector('.status-text');
    if (s) s.textContent = status.shortText;
  }
  if (branchText) branchText.textContent = status.detailText;
  if (addrEl) addrEl.textContent = branch.address;

  if (tbody) {
    tbody.innerHTML = branch.schedule
      .map(
        (d) => `
        <tr class="${d.day === status.day ? 'is-today' : ''}">
          <th scope="row">${d.label}</th>
          <td class="tabular-num">${d.text}</td>
        </tr>
      `
      )
      .join('');
  }

  if (mapFrame) {
    const nextSrc = `https://maps.google.com/maps?q=${encodeURIComponent(branch.mapQuery)}&z=16&output=embed`;
    if (mapFrame.src !== nextSrc) mapFrame.src = nextSrc;
  }
  if (mapsCta) {
    mapsCta.href = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(branch.mapQuery)}`;
  }
}

function initBranches() {
  document.querySelectorAll('[data-branch]').forEach((tab) => {
    tab.addEventListener('click', () => {
      activeBranch = tab.dataset.branch;
      document.querySelectorAll('[data-branch]').forEach((t) => {
        const active = t === tab;
        t.classList.toggle('is-active', active);
        t.setAttribute('aria-selected', String(active));
      });
      renderBranch();
    });
  });
  renderBranch();
  window.setInterval(renderBranch, 60000);
}

/* ---------- Header, Drawer & Dialogs ---------- */
function initChromeAndDialogs() {
  const header = document.getElementById('site-header');
  const onScroll = () => {
    if (header) header.classList.toggle('is-scrolled', window.scrollY > 12);
  };
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  const toggle = document.getElementById('menu-toggle');
  const drawer = document.getElementById('mobile-drawer');
  const closeMenuBtn = document.getElementById('menu-close');
  if (toggle && drawer) {
    const setOpen = (open) => {
      drawer.classList.toggle('is-open', open);
      drawer.setAttribute('aria-hidden', String(!open));
      toggle.setAttribute('aria-expanded', String(open));
      document.body.style.overflow = open ? 'hidden' : '';
      if (open && closeMenuBtn) closeMenuBtn.focus();
      if (!open) toggle.focus();
    };
    toggle.addEventListener('click', () => setOpen(true));
    closeMenuBtn?.addEventListener('click', () => setOpen(false));
    drawer.querySelectorAll('[data-close-drawer]').forEach((el) => el.addEventListener('click', () => setOpen(false)));
    window.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && drawer.classList.contains('is-open')) setOpen(false);
    });
  }

  const productDialog = document.getElementById('product-dialog');
  const listDialog = document.getElementById('list-dialog');
  attachLightDismissFallback(productDialog);
  attachLightDismissFallback(listDialog);

  document.getElementById('product-dialog-close')?.addEventListener('click', () => productDialog?.close());
  productDialog?.addEventListener('close', () => lastDialogTrigger?.focus());

  const openList = (trigger) => {
    lastDialogTrigger = trigger;
    renderListDialog();
    listDialog?.showModal();
    document.getElementById('list-dialog-close')?.focus();
  };

  document.getElementById('open-list-btn')?.addEventListener('click', (e) => openList(e.currentTarget));
  document.getElementById('mobile-open-list')?.addEventListener('click', (e) => openList(e.currentTarget));
  document.getElementById('list-dialog-close')?.addEventListener('click', () => listDialog?.close());
  listDialog?.addEventListener('close', () => lastDialogTrigger?.focus());

  const copyBtn = document.getElementById('copy-list-btn');
  copyBtn?.addEventListener('click', async () => {
    const text = buildListSummaryText();
    try {
      await navigator.clipboard.writeText(text);
      copyBtn.textContent = 'Lista copiada';
    } catch {
      copyBtn.textContent = 'Copia no disponible';
    }
    window.setTimeout(() => {
      copyBtn.textContent = 'Copiar lista';
    }, 1500);
  });

  document.getElementById('clear-list-btn')?.addEventListener('click', () => {
    listMap.clear();
    updateListBadges();
    renderListDialog();
  });
}

document.addEventListener('DOMContentLoaded', () => {
  initChromeAndDialogs();
  initFeaturedPicker();
  initCatalogControls();
  initBranches();
  updateListBadges();
});
