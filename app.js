import { createRoom, rememberEntry } from './sala.js?v=22';

export const DEMOS = [
  {
    id: 'vina-san-serafin',
    title: 'Viña San Serafín',
    city: 'Melozal, San Javier de Loncomilla, Maule',
    category: 'Gastronomía',
    path: './vina-san-serafin/',
    image: './vina-san-serafin/assets/valle.webp',
    alt: 'Ilustración del atardecer entre viñedos y cerros de Melozal',
    summary: 'Descubre tres vinos del secano de Melozal y combina tus cepas en una caja 3D.',
    highlights: 'Vinos de autor · Caja 3D · Consulta de visitas',
  },
  {
    id: 'agm-muebles',
    title: 'A&GM Muebles',
    city: 'San Javier de Loncomilla, Maule',
    category: 'Servicios',
    path: './agm-muebles/',
    image: './agm-muebles/assets/biblioteca.webp',
    alt: 'Biblioteca de madera a medida con estantes y puertas bajas en un living soleado',
    summary: 'Ajusta las medidas y el acabado de tres muebles en 3D y comparte el diseño para cotizar.',
    highlights: 'Muebles a medida · Diseñador 3D · Cotización por WhatsApp',
  },
  {
    id: 'mar-y-tierra',
    title: 'Mar y Tierra',
    city: 'San Javier de Loncomilla, Maule',
    category: 'Gastronomía',
    path: './mar-y-tierra/',
    image: './mar-y-tierra/assets/portada.webp',
    alt: 'Filete a la parrilla con camarones y puré en un plato de cerámica',
    summary: 'Elige tus platos favoritos, arma una mesa en 3D y consulta por una reserva en WhatsApp.',
    highlights: 'Mariscos y parrilla · Mesa 3D · Consultas por WhatsApp',
  },
  {
    id: 'domos-munaq',
    title: 'Domos MunaQ',
    city: 'San Javier de Loncomilla, Maule',
    category: 'Servicios',
    path: './domos-munaq/',
    image: './domos-munaq/assets/domo.webp',
    alt: 'Domo de madera con terraza y jacuzzi en el bosque al atardecer',
    summary: 'Recorre el domo en 3D, compara los dos alojamientos y consulta tus fechas en Airbnb.',
    highlights: 'Alojamiento · Domo 3D · Fechas de estadía',
  },
  {
    id: 'el-guaton-lizana',
    title: 'El Guatón Lizana',
    city: 'San Javier de Loncomilla, Maule',
    category: 'Gastronomía',
    path: './el-guaton-lizana/',
    image: './el-guaton-lizana/assets/portada.webp',
    alt: 'Cazuela chilena de vacuno en un plato de loza con flores azules',
    summary: 'Arma una mesa en 3D con platos de la cocina criolla y consulta el menú del día por WhatsApp.',
    highlights: 'Carta chilena · Mesa 3D · Consultas por WhatsApp',
  },
  {
    id: 'house-fitness',
    title: 'House Fitness',
    city: 'San Javier de Loncomilla, Maule',
    category: 'Servicios',
    path: './house-fitness/',
    image: './house-fitness/assets/cuerdas.webp',
    alt: 'Atleta en un gimnasio con cuerdas de batalla de color naranja',
    summary: 'Explora entrenamientos, calcula el peso de una barra en 3D y guarda una visita en tu calendario.',
    highlights: 'Barra interactiva · Actividades · Planificador de visitas',
  },
  {
    id: 'millahue',
    title: 'Sociedad Millahue',
    city: 'San Javier de Loncomilla, Maule',
    category: 'Comercio',
    path: './millahue/',
    image: './millahue/assets/pino.webp',
    alt: 'Piezas de pino radiata apiladas al borde de un bosque',
    summary: 'Visualiza tu lote de pino radiata en 3D, calcula los metros cúbicos y prepara una cotización.',
    highlights: 'Madera en 3D · Cubicación · Consulta por correo',
  },
  {
    id: 'anago-izakaya',
    title: 'Anago Izakaya',
    city: 'San Javier de Loncomilla, Maule',
    category: 'Gastronomía',
    path: './anago-izakaya/',
    image: './anago-izakaya/assets/ramen.webp',
    alt: 'Ramen con huevo y cerdo frente a un sol rojo de tinta',
    summary: 'Explora una taberna japonesa en 3D, guarda tus platos favoritos y consulta por una mesa en San Javier.',
    highlights: 'Carta japonesa · Izakaya 3D · Consultas de reserva',
  },
  {
    id: 'aridos-maule',
    title: 'Áridos Maule',
    city: 'San Javier de Loncomilla, Maule',
    category: 'Comercio',
    path: './aridos-maule/',
    image: './aridos-maule/assets/cantera.webp',
    alt: 'Excavadora amarilla descargando áridos en una cantera',
    summary: 'Calcula cuántos metros cúbicos necesitas para tu obra y prepara una solicitud de cotización.',
    highlights: 'Calculadora 3D · Materiales · Consulta por WhatsApp',
  },
  {
    id: 'vina-lacre-rojo',
    title: 'Viña Lacre Rojo',
    city: 'San Javier de Loncomilla, Maule',
    category: 'Gastronomía',
    path: './vina-lacre-rojo/',
    image: './vina-lacre-rojo/assets/merlot.webp',
    alt: 'Botella de Merlot con lacre rojo frente al viñedo de Melozal al atardecer',
    summary: 'Gira las botellas, compara maridajes y prepara una consulta para visitar la viña en Melozal.',
    highlights: 'Botellas 3D · Maridajes · Visitas por WhatsApp',
  },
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

// En el catálogo la cámara parte de la tarjeta elegida, incluso en vista de lista.
const catalogLinks = [...document.querySelectorAll('.demo-card a, .street .spot')];
let flight;
function clearFlight() {
  if (!flight) return;
  clearTimeout(flight.timeout);
  flight.animation.cancel();
  flight.cover.remove();
  flight.prefetch?.remove();
  flight = null;
}
function flyCover(link, image, returning, visit) {
  const source = link.querySelector('.cover, i');
  const rect = source.getBoundingClientRect();
  if (!source.animate || !rect.width || rect.bottom <= 0 || rect.top >= innerHeight) {
    visit?.();
    return;
  }
  const cover = document.createElement('div');
  cover.className = 'catalog-flight';
  cover.setAttribute('aria-hidden', 'true');
  cover.style.backgroundImage = 'url("' + image + '")';
  document.body.append(cover);
  const start = {
    left: rect.left + 'px', top: rect.top + 'px',
    width: rect.width + 'px', height: rect.height + 'px',
    borderRadius: getComputedStyle(source).borderRadius,
  };
  const tilt = matchMedia('(prefers-reduced-motion: reduce)').matches ? 1 : 4;
  const turn = (rect.left + rect.width / 2) / innerWidth - .5;
  const angle = (v) => 'perspective(120vmax) rotateX(' + v + 'deg) rotateY(' + (-2 * turn * v) + 'deg)';
  const animation = cover.animate([
    { ...start, transform: angle(0) },
    { transform: angle(tilt), offset: .42 },
    { left: '0px', top: '0px', width: '100%', height: '100%', borderRadius: '0px', transform: angle(0) },
  ], {
    duration: 590, easing: 'cubic-bezier(.42,0,.18,1)', fill: 'both',
    direction: returning ? 'reverse' : 'normal',
  });
  flight = { cover, animation };
  if (returning) {
    animation.onfinish = clearFlight;
  } else {
    const prefetch = document.createElement('link');
    prefetch.rel = 'prefetch';
    prefetch.href = link.href;
    document.head.append(prefetch);
    flight.prefetch = prefetch;
    animation.onfinish = visit;
  }
  flight.timeout = setTimeout(clearFlight, 8000);
}
catalogLinks.forEach((link, index) => {
  const demo = DEMOS.find((item) => new URL(item.path, location.href).pathname === link.pathname);
  if (!demo) return;
  link.addEventListener('click', (event) => {
    if (event.defaultPrevented || event.button || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey)
      return;
    event.preventDefault();
    if (flight) return;
    const image = new URL(demo.image, location.href).href;
    flyCover(link, image, false, () => {
      const catalog = { index, top: link.getBoundingClientRect().top, width: innerWidth };
      history.replaceState({ ...history.state, demo: null, catalog }, '');
      rememberEntry(link.href, image);
      location.assign(link.href);
    });
  });
});
window.addEventListener('pagehide', clearFlight);
window.addEventListener('pageshow', (event) => {
  if (!event.persisted && performance.getEntriesByType('navigation')[0]?.type !== 'back_forward') return;
  const catalog = history.state?.catalog;
  const link = catalogLinks[catalog?.index];
  if (!link || history.state.demo) return;
  const demo = DEMOS.find((item) => new URL(item.path, location.href).pathname === link.pathname);
  if (!demo) return;
  history.replaceState({ ...history.state, catalog: null }, '');
  requestAnimationFrame(() => {
    // En móvil el ancla #demos puede prevalecer sobre la posición del historial.
    if (catalog.width === innerWidth) {
      const delta = link.getBoundingClientRect().top - catalog.top;
      if (Math.abs(delta) > 1) window.scrollBy({ top: delta, behavior: 'instant' });
    } else link.scrollIntoView({ block: 'center', behavior: 'instant' });
    flyCover(link, new URL(demo.image, location.href).href, true);
  });
});
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') clearFlight();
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
