export const DEMOS = [
  {
    id: 'panaderia-freire',
    title: 'Panadería Freire',
    city: 'Curicó, Maule',
    category: 'Gastronomía',
    status: 'Demo en vivo',
    path: './panaderia-freire/',
    image: './panaderia-freire/assets/empanada-pino.webp',
    alt: 'Empanada de pino horneada en vitrina interactiva para Panadería Freire',
    summary:
      'Vitrina WebGL 3D interactiva en Three.js (Empanada, Marraqueta, Hallulla y Torta Mil Hojas rotables), sección del 1.er Lugar Mejor Empanada de Curicó 2025 y sistema de encargo Retiro Sin Fila hacia WhatsApp.',
    tags: ['WebGL 3D (Three.js)', 'Retiro Sin Fila', 'WhatsApp Directo'],
  },
];

let currentCategory = 'all';

function attachCardTilt(card) {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  if (window.matchMedia('(pointer: coarse)').matches) return;

  card.addEventListener('pointermove', (e) => {
    const rect = card.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    const rx = (0.5 - py) * 8;
    const ry = (px - 0.5) * 9;
    card.style.transform = `perspective(950px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) translateY(-4px)`;
    card.style.setProperty('--gx', `${(px * 100).toFixed(1)}%`);
    card.style.setProperty('--gy', `${(py * 100).toFixed(1)}%`);
  });

  card.addEventListener('pointerleave', () => {
    card.style.transform = '';
  });
}

function renderDemos() {
  const grid = document.getElementById('demos-grid');
  const counter = document.getElementById('hub-counter');
  if (!grid) return;

  const list =
    currentCategory === 'all'
      ? DEMOS
      : DEMOS.filter((d) => d.category === currentCategory);

  if (counter) {
    counter.textContent =
      list.length === 1 ? '1 demo publicada' : `${list.length} demos publicadas`;
  }

  grid.innerHTML = '';

  if (list.length === 0) {
    const empty = document.createElement('div');
    empty.className = 'empty-state';
    empty.textContent =
      'Próximamente nuevas demos de este rubro. Mientras tanto puedes explorar las demás categorías.';
    grid.appendChild(empty);
    return;
  }

  list.forEach((demo) => {
    const card = document.createElement('article');
    card.className = 'demo-card';
    card.innerHTML = `
      <div class="demo-glare" aria-hidden="true"></div>
      <div class="demo-cover">
        <img src="${demo.image}" alt="${demo.alt}" />
        <span class="demo-city">${demo.city}</span>
      </div>
      <div class="demo-body">
        <span class="demo-kicker">${demo.category} · ${demo.status}</span>
        <h2>${demo.title}</h2>
        <p>${demo.summary}</p>
        <div class="demo-tags">
          ${demo.tags.map((t) => `<span>${t}</span>`).join('')}
        </div>
        <a href="${demo.path}" class="btn btn-open-demo" id="open-demo-${demo.id}">
          Abrir Demo Interactiva
        </a>
      </div>
    `;
    attachCardTilt(card);
    grid.appendChild(card);
  });
}

document.addEventListener('DOMContentLoaded', () => {
  renderDemos();

  document.querySelectorAll('.filter-chip').forEach((btn) => {
    btn.addEventListener('click', () => {
      currentCategory = btn.dataset.category;
      document.querySelectorAll('.filter-chip').forEach((b) => {
        b.classList.toggle('is-active', b === btn);
      });
      renderDemos();
    });
  });
});
