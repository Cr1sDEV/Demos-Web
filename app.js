import { createRoom, rememberEntry } from './sala.js?v=10';

export const DEMOS = [
  {
    id: 'panaderia-venecia',
    title: 'Panadería Venecia',
    city: 'San Javier de Loncomilla, Maule',
    category: 'Gastronomía',
    path: './panaderia-venecia/',
    image: './panaderia-venecia/assets/portada.webp',
    alt: 'Pan de corteza dorada con una espiga marcada en harina',
    summary: 'Recorre la panadería, gira los panes y pasteles y prepara una lista para la once.',
    highlights: 'Portada 3D · Bolsa guardada · Lista para copiar',
  },
  {
    id: 'farmacia-gaete',
    title: 'Farmacia Gaete',
    city: 'San Javier de Loncomilla, Maule',
    category: 'Comercio',
    path: './farmacia-gaete/',
    image: './farmacia-gaete/assets/portada.webp',
    alt: 'Maqueta ilustrativa de Farmacia Gaete con toldo verde y bicicleta amarilla',
    summary: 'Explora la maqueta de la farmacia, compara 16 productos y descarga tu lista de consulta.',
    highlights: 'Maqueta 3D · Lista descargable · Cómo llegar',
  },
  {
    id: 'fuego-rosa',
    title: 'Fuego Rosa',
    city: 'San Javier de Loncomilla, Maule',
    category: 'Comercio',
    path: './fuego-rosa/',
    image: './fuego-rosa/assets/portada.webp',
    alt: 'Labial, gloss y rubor de Flamenco sobre una cinta rosa',
    summary:
      'Prueba los tonos de maquillaje y uñas, guarda tus favoritos y arma una lista para la tienda.',
    highlights: '24 productos en 3D · Favoritos · Lista descargable',
  },
  {
    id: 'panaderia-barcelona',
    title: 'Panadería Barcelona',
    city: 'San Javier de Loncomilla, Maule',
    category: 'Gastronomía',
    path: './panaderia-barcelona/?v=letrero-2',
    image: './panaderia-barcelona/assets/portada.webp',
    alt: 'Marraquetas doradas sobre lino y madera',
    summary: 'Gira las marraquetas, mira las capas de la torta y calcula el total de tu bolsa.',
    highlights: 'Vitrina 3D · Bolsa guardada · Mapa del local',
  },
  {
    id: 'panaderia-freire',
    title: 'Panadería Freire',
    city: 'Curicó, Maule',
    category: 'Gastronomía',
    path: './panaderia-freire/?v=20261218-4',
    image: './panaderia-freire/assets/marraqueta-pan.webp',
    alt: 'Marraquetas horneadas de Panadería Freire en Curicó',
    summary: 'Revisa la carta de la panadería y prepara un pedido para compartir por WhatsApp.',
    highlights: 'Vitrina 3D · Horario del local · Pedidos por WhatsApp',
  },
  {
    id: 'detalles-y-delicias',
    title: 'Detalles y Delicias',
    city: 'Curicó, Maule',
    category: 'Gastronomía',
    path: './detalles-y-delicias/?v=20261218-1',
    image: './detalles-y-delicias/assets/hub-cover.png',
    alt: 'Torta artesanal de chocolate sin azúcar de Detalles y Delicias en Curicó',
    summary: 'Busca pasteles sin gluten, lactosa o azúcar y prepara tu pedido para la pastelería.',
    highlights: 'Repostería en 3D · Filtros alimentarios · WhatsApp',
  },
  {
    id: 'espacio-alma-curico',
    title: 'Espacio Alma Curicó',
    city: 'Curicó, Maule',
    category: 'Servicios',
    path: './espacio-alma-curico/?v=20261218-1',
    image: './espacio-alma-curico/assets/hub-cover.webp',
    alt: 'Centro de estética y medicina estética Espacio Alma en Curicó',
    summary:
      'Consulta los tratamientos, elige una zona de depilación láser y accede a la agenda del centro.',
    highlights: 'Tratamientos · Selector de zonas · Reserva de horas',
  },
  {
    id: 'veterinaria-tolwaka',
    title: 'Clínica Veterinaria Tolwaka',
    city: 'Curicó, Maule',
    category: 'Servicios',
    path: './veterinaria-tolwaka/?v=20261218-3',
    image: './veterinaria-tolwaka/assets/hub-cover.webp',
    alt: 'Perro mestizo y gato descansando sobre una manta de lino para Clínica Veterinaria Tolwaka en Curicó',
    summary: 'Consulta los servicios veterinarios y revisa el calendario de vacunas para tu mascota.',
    highlights: 'Calendario de vacunas · Calculadora de edad · WhatsApp',
  },
  {
    id: 'almendra-san-javier',
    title: 'Almendra',
    city: 'San Javier y Linares, Maule',
    category: 'Comercio',
    path: './almendra-san-javier/?v=20261220-7',
    image: './almendra-san-javier/assets/portada-almendra.webp',
    alt: 'Portada oficial de Almendra en San Javier y Linares',
    summary: 'Explora los artículos del bazar y consulta precios y horarios de sus dos sucursales.',
    highlights: 'Vitrina 3D · Tarifas para cursos · Horarios',
  },
];

const grid = document.querySelector('#demos-grid');
const counter = document.querySelector('#hub-counter');
const filters = [...document.querySelectorAll('[data-category]')];
const views = [...document.querySelectorAll('[data-view]')];
const icon = (name) => `<svg class="icon" aria-hidden="true"><use href="#${name}"/></svg>`;

// Mantener los mismos enlaces y las imágenes ya cargadas al cambiar de vista.
const cards = DEMOS.map((demo, index) => {
  const card = document.createElement('article');
  card.className = 'demo-card';
  card.innerHTML = `
    <a href="${demo.path}" id="open-demo-${demo.id}" aria-label="Abrir demo de ${demo.title}">
      <div class="cover">
        <img src="${demo.image}" alt="${demo.alt}" width="800" height="540"
          loading="${index < 3 ? 'eager' : 'lazy'}" decoding="async">
        <span class="visit">${icon('up-right')}</span>
      </div>
      <div class="caption">
        <div class="meta">${demo.category}<span>${demo.city}</span></div>
        <h2>${demo.title}</h2>
        <p>${demo.summary}</p>
        <div class="highlights">${demo.highlights}</div>
      </div>
    </a>`;
  grid.append(card);
  return card;
});

function updateGallery() {
  const params = new URLSearchParams(location.search);
  const filter = filters.find((btn) => btn.dataset.category === params.get('rubro')) || filters[0];
  const mode = params.get('vista') === 'lista' ? 'list' : 'grid';
  filters.forEach((btn) => btn.setAttribute('aria-pressed', btn === filter));
  views.forEach((btn) => btn.setAttribute('aria-pressed', btn.dataset.view === mode));
  grid.classList.toggle('list', mode === 'list');
  grid.classList.toggle('filtered', filter !== filters[0]);
  let count = 0;
  cards.forEach((card, i) => {
    card.hidden = filter !== filters[0] && DEMOS[i].category !== filter.dataset.category;
    if (!card.hidden) count++;
  });
  counter.textContent = count + (count === 1 ? ' demo' : ' demos');
}

function select(key, value) {
  const url = new URL(location.href);
  if (value) url.searchParams.set(key, value);
  else url.searchParams.delete(key);
  history.replaceState(null, '', url);
  updateGallery();
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  grid.animate?.(
    [
      { opacity: 0.5, transform: reduced ? 'none' : 'translateY(6px)' },
      { opacity: 1, transform: 'none' },
    ],
    { duration: 235, easing: 'ease-out' },
  );
}

filters.forEach(
  (btn) => (btn.onclick = () => select('rubro', btn === filters[0] ? null : btn.dataset.category)),
);
views.forEach(
  (btn) => (btn.onclick = () => select('vista', btn.dataset.view === 'grid' ? null : 'lista')),
);
window.addEventListener('popstate', updateGallery);
updateGallery();

createRoom(DEMOS);

// Los enlaces del catálogo conservan la navegación normal, incluso en otra pestaña.
document.querySelectorAll('.demo-card a, .street .spot').forEach((link) => {
  const demo = DEMOS.find((item) => new URL(item.path, location.href).pathname === link.pathname);
  if (!demo) return;
  link.addEventListener('click', (event) => {
    if (event.defaultPrevented || event.button || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey)
      return;
    if (history.state?.demo) history.replaceState({ ...history.state, demo: null }, '');
    rememberEntry(link.href, new URL(demo.image, location.href).href);
  });
});

const header = document.querySelector('header');
const menu = document.querySelector('.menu');
function toggleMenu(open) {
  menu.setAttribute('aria-expanded', open);
  menu.querySelector('use').setAttribute('href', open ? '#close' : '#menu');
  header.classList.toggle('expanded', open);
  if (open) document.querySelector('nav a').focus({ preventScroll: true });
}
menu.onclick = () => toggleMenu(!header.classList.contains('expanded'));
document.addEventListener('click', (e) => {
  if (!menu.contains(e.target) && header.classList.contains('expanded')) toggleMenu(false);
});
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && header.classList.contains('expanded')) {
    toggleMenu(false);
    menu.focus();
  }
});
header.addEventListener('focusout', (e) => {
  if (e.relatedTarget && !header.contains(e.relatedTarget)) toggleMenu(false);
});
matchMedia('(max-width: 760px)').addEventListener('change', () => toggleMenu(false));
