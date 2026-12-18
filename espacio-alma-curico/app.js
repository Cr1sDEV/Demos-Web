const WHATSAPP_NUMBER = '56978041153';
const AGENDA_URL = 'https://espacioalmacurico.site.agendapro.com/';

function buildWhatsAppUrl(message) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

const TREATMENTS = [
  {
    id: 'acido-hialuronico-labios',
    category: 'medicina',
    categoryLabel: 'Medicina estética',
    name: 'Ácido hialurónico — Labios',
    short: 'Perfilado, hidratación profunda y volumen armónico respetando la anatomía labial.',
    image: './assets/inyectables.webp',
    alt: 'Instrumental clínico de ácido hialurónico sobre bandeja de travertino',
    medical: true,
    performer: 'Realiza: médica estética',
    what: 'Procedimiento médico mínimamente invasivo con ácido hialurónico reticulado de grado clínico para definir el contorno, equilibrar asimetrías e hidratar o aportar volumen natural a los labios.',
    ideal: 'Quienes desean labios más definidos, hidratados y proporcionados sin perder naturalidad ni expresión.',
    duration: '30 – 45 min',
    sessions: '1 sesión + control',
    results: 'Inmediatos (definitivos a los 14 días)',
    recovery: 'Inflamación leve por 48 a 72 horas',
    preCare: [
      'Asistir sin maquillaje labial el día del procedimiento.',
      'Evitar alcohol 24 horas antes de la cita.',
      'Informar en evaluación si tomas anticoagulantes o tienes antecedentes de herpes labial.',
    ],
    postCare: [
      'No masajear ni presionar la zona salvo indicación médica.',
      'Evitar calor intenso, sauna y ejercicio exigente por 24–48 horas.',
      'Aplicar frío local suave envuelto en paño limpio si existe hinchazón.',
    ],
  },
  {
    id: 'acido-hialuronico-ojeras',
    category: 'medicina',
    categoryLabel: 'Medicina estética',
    name: 'Ácido hialurónico — Ojeras',
    short: 'Atenúa el surco bajo los ojos para devolver una mirada descansada y luminosa.',
    image: './assets/inyectables.webp',
    alt: 'Protocolo médico para relleno de ojeras con ácido hialurónico',
    medical: true,
    performer: 'Realiza: médica estética',
    what: 'Aplicación médica de ácido hialurónico específico para el surco lagrimal, diseñada para suavizar el hundimiento que genera sombra y aspecto de cansancio.',
    ideal: 'Pacientes con ojera hundida que buscan refrescar la mirada manteniendo total naturalidad.',
    duration: '30 – 40 min',
    sessions: '1 sesión (según evaluación)',
    results: 'Progresivos, óptimos a las 2–3 semanas',
    recovery: 'Mínima; posible edema leve transitorio',
    preCare: [
      'Acudir con el rostro limpio y bien descansado.',
      'Evitar consumo de alcohol el día previo.',
      'Evaluar previamente si la ojera es por surco, pigmento o retención.',
    ],
    postCare: [
      'Dormir boca arriba con la cabeza levemente elevada la primera noche.',
      'No frotar la zona periocular ni aplicar maquillaje las primeras 12 horas.',
      'Evitar ejercicio intenso y exposición solar directa por 48 horas.',
    ],
  },
  {
    id: 'rinomodelacion',
    category: 'medicina',
    categoryLabel: 'Medicina estética',
    name: 'Rinomodelación sin cirugía',
    short: 'Armoniza el perfil nasal y proyecta sutilmente la punta sin pasar por pabellón.',
    image: './assets/inyectables.webp',
    alt: 'Estética clínica de precisión para rinomodelación con ácido hialurónico',
    medical: true,
    performer: 'Realiza: médica estética',
    what: 'Técnica médica no quirúrgica con ácido hialurónico de alta cohesividad para suavizar irregularidades del dorso nasal y mejorar el ángulo nasolabial.',
    ideal: 'Quienes buscan rectificar pequeñas gibas o elevar discretamente la punta nasal sin cirugía.',
    duration: '30 – 45 min',
    sessions: '1 sesión + control médico',
    results: 'Inmediatos',
    recovery: 'Retorno rápido a actividades habituales',
    preCare: [
      'Evaluación médica previa indispensable para confirmar candidatura.',
      'Informar cirugías nasales o rellenos previos.',
      'Asistir con piel limpia, sin bloqueador ni maquillaje en la zona.',
    ],
    postCare: [
      'Evitar usar lentes apoyados sobre el dorso nasal durante 7 a 10 días.',
      'No manipular, apretar ni apoyar el rostro boca abajo.',
      'Evitar saunas, vapor y deportes de contacto las primeras 2 semanas.',
    ],
  },
  {
    id: 'proyeccion-menton',
    category: 'medicina',
    categoryLabel: 'Medicina estética',
    name: 'Proyección de mentón',
    short: 'Equilibra el tercio inferior del rostro y estiliza el perfil con precisión anatómica.',
    image: './assets/inyectables.webp',
    alt: 'Tratamiento médico de proyección de mentón con ácido hialurónico',
    medical: true,
    performer: 'Realiza: médica estética',
    what: 'Armonización del mentón mediante ácido hialurónico estructural para mejorar la proporción facial, definir el contorno mandibular y equilibrar el perfil.',
    ideal: 'Pacientes con mentón retraído o asimetría leve que desean mayor armonía facial.',
    duration: '30 – 45 min',
    sessions: '1 sesión (ajustable en control)',
    results: 'Inmediatos, integración en 2 semanas',
    recovery: 'Leve sensibilidad local por 2–3 días',
    preCare: [
      'Acudir sin maquillaje en el tercio inferior del rostro.',
      'Evitar alcohol 24 horas antes del procedimiento.',
      'Comentar antecedentes odontológicos recientes en evaluación.',
    ],
    postCare: [
      'Evitar apoyar el mentón sobre las manos o dormir boca abajo los primeros días.',
      'No realizar masajes faciales ni tratamientos con calor por 7 días.',
      'Seguir pautas de control indicadas por la médica.',
    ],
  },
  {
    id: 'toxina-botulinica',
    category: 'medicina',
    categoryLabel: 'Medicina estética',
    name: 'Toxina botulínica',
    short: 'Suaviza líneas de expresión en frente, entrecejo y patas de gallo sin rigidez.',
    image: './assets/facial.webp',
    alt: 'Aplicación facial delicada con enfoque médico en Espacio Alma Curicó',
    medical: true,
    performer: 'Realiza: médica estética',
    what: 'Aplicación médica dosificada para relajar de forma selectiva los músculos responsables de arrugas dinámicas, previniendo su profundización y manteniendo una expresión fresca.',
    ideal: 'Quienes desean suavizar arrugas de expresión y prevenir marcas permanentes con efecto natural.',
    duration: '20 – 30 min',
    sessions: '1 sesión (mantención cada 4–6 meses aprox.)',
    results: 'Inicio al 4.º día, máximo a los 14 días',
    recovery: 'Inmediata; sin incapacidad laboral',
    preCare: [
      'Asistir con la piel limpia y sin maquillaje.',
      'Evitar antiinflamatorios no recetados y alcohol 24 horas antes.',
      'Confirmar en evaluación que no exista embarazo ni lactancia.',
    ],
    postCare: [
      'No recostarse ni inclinar la cabeza prolongadamente durante las primeras 4 horas.',
      'No masajear las zonas tratadas ni usar gorros apretados el primer día.',
      'Evitar ejercicio intenso y calor excesivo por 24 horas.',
    ],
  },
  {
    id: 'bioestimuladores-colageno',
    category: 'medicina',
    categoryLabel: 'Medicina estética',
    name: 'Bioestimuladores de colágeno',
    short: 'Estimulación progresiva de colágeno propio (tipo Sculptra) para firmeza y calidad cutánea.',
    image: './assets/inyectables.webp',
    alt: 'Viales de bioestimulación dérmica de colágeno en consulta estética',
    medical: true,
    performer: 'Realiza: médica estética',
    what: 'Protocolo médico regenerativo que reactiva la producción natural de colágeno en capas profundas, mejorando firmeza, densidad y textura de la piel de forma gradual y duradera.',
    ideal: 'Pacientes que notan flacidez incipiente o pérdida de densidad y prefieren resultados progresivos sin volumen artificial.',
    duration: '40 – 50 min',
    sessions: '1 a 3 sesiones según evaluación',
    results: 'Progresivos entre semanas 4 y 12',
    recovery: 'Leve sensibilidad o hematomas puntuales',
    preCare: [
      'Evaluación médica previa para diseñar número de viales y áreas.',
      'Evitar alcohol 24 horas antes de la cita.',
      'Mantener buena hidratación previa.',
    ],
    postCare: [
      'Seguir estrictamente la pauta de masaje post procedimiento si la médica lo indica.',
      'Evitar sauna, sol directo y ejercicio intenso durante 48 horas.',
      'Usar fotoprotección diaria SPF 50+.',
    ],
  },
  {
    id: 'depilacion-laser',
    category: 'laser',
    categoryLabel: 'Láser',
    name: 'Depilación láser',
    short: 'Reducción progresiva y duradera del vello con tecnología láser certificada por zona.',
    image: './assets/laser.webp',
    alt: 'Equipo de depilación láser en cabina clínica de Espacio Alma Curicó',
    medical: false,
    performer: 'Realiza: especialista en láser',
    what: 'Sesiones personalizadas de depilación láser adaptadas a tu fototipo de piel y zona corporal o facial, buscando una piel suave con sesiones cómodas y seguras.',
    ideal: 'Quienes desean reducir vello, foliculitis e irritación por rasurado en rostro, axilas, bikini, piernas o cuerpo completo.',
    duration: '15 – 60 min (según zonas)',
    sessions: '6 a 10 sesiones orientativas',
    results: 'Reducción visible desde las primeras sesiones',
    recovery: 'Inmediata; posible enrojecimiento leve pasajero',
    preCare: [
      'Rasurar la zona con rasuradora 24 horas antes (no depilar con cera ni pinzas).',
      'Evitar exposición solar intensa o autobronceantes 7 a 10 días previos.',
      'Acudir con la piel limpia, sin cremas, aceites ni desodorante en la zona.',
    ],
    postCare: [
      'Aplicar gel calmante o crema hidratante suave según indicación.',
      'Evitar sol directo, piscinas, sauna y agua muy caliente por 48 horas.',
      'Usar protector solar diario en zonas expuestas.',
    ],
  },
  {
    id: 'faciales-avanzados',
    category: 'facial',
    categoryLabel: 'Facial',
    name: 'Faciales avanzados y limpieza profunda',
    short: 'Renovación, desincrustación e hidratación intensiva según las necesidades de tu piel.',
    image: './assets/facial.webp',
    alt: 'Tratamiento facial clínico de hidratación y limpieza profunda',
    medical: false,
    performer: 'Realiza: cosmetóloga / esteticista',
    what: 'Protocolo facial clínico personalizado que combina higienización profunda, renovación suave, activos hidratantes o calmantes y sellado para devolver luminosidad y equilibrio.',
    ideal: 'Pieles congestionadas, opacas, deshidratadas o como preparación antes de procedimientos médicos.',
    duration: '50 – 60 min',
    sessions: 'Mensual o según plan cutáneo',
    results: 'Piel más limpia, luminosa y uniforme al instante',
    recovery: 'Inmediata; leve rubor por algunas horas',
    preCare: [
      'Suspender retinoides o exfoliantes ácidos fuertes 48 horas antes.',
      'Asistir idealmente sin maquillaje.',
      'Comentar alergias cosméticas o tratamientos dermatológicos activos.',
    ],
    postCare: [
      'Usar protector solar diario desde el día siguiente.',
      'Evitar maquillaje pesado y exfoliantes físicos por 24 horas.',
      'Mantener hidratación constante.',
    ],
  },
  {
    id: 'drenaje-linfatico',
    category: 'corporal',
    categoryLabel: 'Corporal & bienestar',
    name: 'Drenaje linfático',
    short: 'Maniobras suaves y rítmicas que favorecen la descongestión y alivian la retención de líquidos.',
    image: './assets/corporal.webp',
    alt: 'Sesión de drenaje linfático manual en ambiente clínico cálido',
    medical: false,
    performer: 'Realiza: especialista en bienestar corporal',
    what: 'Técnica manual suave orientada a estimular el sistema linfático, disminuir sensación de pesadez e inflamación y apoyar procesos de bienestar o recuperación.',
    ideal: 'Personas con retención de líquidos, piernas cansadas o que buscan desinflamar suavemente su cuerpo.',
    duration: '50 – 60 min',
    sessions: 'Sesión individual o ciclos de 4–8 sesiones',
    results: 'Sensación de ligereza desde la primera sesión',
    recovery: 'Inmediata',
    preCare: [
      'Llegar bien hidratada y evitar comidas muy abundantes justo antes.',
      'Informar si existe embarazo, cirugía reciente o condición vascular.',
    ],
    postCare: [
      'Aumentar el consumo de agua durante las siguientes 24 horas.',
      'Evitar excesos de sodio ese día para potenciar el efecto drenante.',
    ],
  },
  {
    id: 'masaje-relajante',
    category: 'corporal',
    categoryLabel: 'Corporal & bienestar',
    name: 'Masaje relajante',
    short: 'Pausa terapéutica enfocada en liberar tensión muscular y restaurar el descanso.',
    image: './assets/corporal.webp',
    alt: 'Ambiente sereno con lino y aceites botánicos para masaje relajante',
    medical: false,
    performer: 'Realiza: especialista en bienestar corporal',
    what: 'Sesión manual de presión regulada en cabina privada y cálida para aliviar sobrecarga cervical, dorsal y estrés acumulado.',
    ideal: 'Quienes buscan desconexión, alivio de contracturas leves y un momento de cuidado integral.',
    duration: '50 – 60 min',
    sessions: 'A demanda o quincenal',
    results: 'Relajación muscular y descanso inmediato',
    recovery: 'Inmediata',
    preCare: [
      'Comentar zonas de mayor tensión o sensibilidad al inicio de la sesión.',
      'Llegar 5 a 10 minutos antes para comenzar sin apuro.',
    ],
    postCare: [
      'Beber agua y darse unos minutos tranquilos después de la sesión.',
      'Evitar esfuerzos físicos intensos el resto de la jornada.',
    ],
  },
  {
    id: 'reductivos-corporales',
    category: 'corporal',
    categoryLabel: 'Corporal & bienestar',
    name: 'Tratamientos reductivos corporales',
    short: 'Protocolos moldeadores orientados a mejorar contorno, textura y tonicidad corporal.',
    image: './assets/corporal.webp',
    alt: 'Protocolos corporales reductivos y reafirmantes en Espacio Alma Curicó',
    medical: false,
    performer: 'Realiza: especialista en estética corporal',
    what: 'Plan corporal personalizado orientado a trabajar zonas localizadas mediante maniobras moldeadoras y aparatología estética según evaluación.',
    ideal: 'Personas que complementan alimentación saludable y movimiento con protocolos estéticos para moldear contorno.',
    duration: '45 – 60 min',
    sessions: 'Ciclos orientativos de 6 a 10 sesiones',
    results: 'Progresivos a lo largo del plan',
    recovery: 'Inmediata',
    preCare: [
      'Evaluación inicial para definir zonas y frecuencia semanal.',
      'Mantener buena hidratación previa a cada cita.',
    ],
    postCare: [
      'Beber abundante agua y favorecer caminata ligera tras la sesión.',
      'Mantener constancia en las sesiones programadas.',
    ],
  },
];

const LASER_ZONES = [
  { id: 'rostro', label: 'Rostro', minutes: 15, sessions: '6 a 10 sesiones', interval: 'Cada 4 semanas' },
  { id: 'axilas', label: 'Axilas', minutes: 15, sessions: '6 a 8 sesiones', interval: 'Cada 4 a 6 semanas' },
  { id: 'brazos', label: 'Brazos', minutes: 25, sessions: '6 a 8 sesiones', interval: 'Cada 5 a 6 semanas' },
  { id: 'bikini', label: 'Bikini', minutes: 25, sessions: '6 a 10 sesiones', interval: 'Cada 4 a 6 semanas' },
  { id: 'piernas', label: 'Piernas', minutes: 35, sessions: '6 a 8 sesiones', interval: 'Cada 6 semanas' },
  { id: 'espalda', label: 'Espalda', minutes: 30, sessions: '6 a 10 sesiones', interval: 'Cada 5 a 6 semanas' },
  { id: 'abdomen', label: 'Abdomen', minutes: 20, sessions: '6 a 8 sesiones', interval: 'Cada 5 a 6 semanas' },
  { id: 'cuerpo-completo', label: 'Cuerpo completo', minutes: 75, sessions: '6 a 10 sesiones', interval: 'Cada 5 a 6 semanas' },
];

const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const finePointer = window.matchMedia('(pointer: fine)').matches;

/* ---------- 1. Header Scroll & Mobile Drawer ---------- */
function initHeaderAndDrawer() {
  const header = document.getElementById('site-header');
  const toggle = document.getElementById('menu-toggle');
  const drawer = document.getElementById('mobile-nav-drawer');
  const closeBtn = document.getElementById('menu-close');

  const onScroll = () => {
    if (!header) return;
    header.classList.toggle('is-scrolled', window.scrollY > 24);
  };
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  if (!toggle || !drawer) return;

  function setOpen(open) {
    drawer.classList.toggle('is-open', open);
    drawer.setAttribute('aria-hidden', String(!open));
    toggle.setAttribute('aria-expanded', String(open));
    document.body.style.overflow = open ? 'hidden' : '';
    if (open && closeBtn) closeBtn.focus();
    if (!open) toggle.focus();
  }

  toggle.addEventListener('click', () => setOpen(true));
  if (closeBtn) closeBtn.addEventListener('click', () => setOpen(false));
  drawer.querySelectorAll('[data-close-drawer]').forEach((el) => {
    el.addEventListener('click', () => setOpen(false));
  });
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && drawer.classList.contains('is-open')) setOpen(false);
  });
}

/* ---------- 2. Treatments Grid & Protocol Dialog ---------- */
let activeFilter = 'all';
let lastTriggerBtn = null;

function renderTreatments() {
  const grid = document.getElementById('treatments-grid');
  if (!grid) return;

  const list =
    activeFilter === 'all'
      ? TREATMENTS
      : TREATMENTS.filter((item) => item.category === activeFilter);

  grid.innerHTML = '';

  list.forEach((item) => {
    const card = document.createElement('article');
    card.className = 'treatment-card tilt-card';
    card.innerHTML = `
      <div class="treatment-thumb">
        <img src="${item.image}" alt="${item.alt}" width="640" height="400" loading="lazy" />
        ${item.medical ? '<span class="medical-badge">Realiza: médica</span>' : ''}
      </div>
      <div class="treatment-body">
        <span class="treatment-cat">${item.categoryLabel}</span>
        <h3>${item.name}</h3>
        <p class="treatment-desc">${item.short}</p>
        <div class="treatment-footer">
          <span class="treatment-price-note">Valor según evaluación</span>
          <button type="button" class="btn-protocol" data-protocol-id="${item.id}">
            Ver protocolo
            <svg viewBox="0 0 20 20" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true">
              <path d="M4 10h12M11 5l5 5-5 5" stroke-linecap="round" stroke-linejoin="round" />
            </svg>
          </button>
        </div>
      </div>
    `;
    grid.appendChild(card);
  });

  grid.querySelectorAll('[data-protocol-id]').forEach((btn) => {
    btn.addEventListener('click', () => {
      lastTriggerBtn = btn;
      openProtocolDialog(btn.dataset.protocolId);
    });
  });

  if (finePointer && !reducedMotion) {
    bindTiltCards(grid.querySelectorAll('.tilt-card'));
  }

  if (window.gsap && !reducedMotion) {
    window.gsap.fromTo(
      grid.children,
      { opacity: 0, y: 20 },
      { opacity: 1, y: 0, duration: 0.5, stagger: 0.05, ease: 'power3.out', clearProps: 'transform' }
    );
  }
}

function openProtocolDialog(id) {
  const item = TREATMENTS.find((t) => t.id === id);
  const dialog = document.getElementById('protocol-dialog');
  if (!item || !dialog) return;

  document.getElementById('protocol-dialog-cat').textContent = item.categoryLabel;
  document.getElementById('protocol-dialog-title').textContent = item.name;
  document.getElementById('protocol-dialog-what').textContent = item.what;
  document.getElementById('protocol-dialog-performer').textContent = item.performer;
  document.getElementById('protocol-dialog-ideal').textContent = item.ideal;
  document.getElementById('protocol-dialog-duration').textContent = item.duration;
  document.getElementById('protocol-dialog-sessions').textContent = item.sessions;
  document.getElementById('protocol-dialog-results').textContent = item.results;
  document.getElementById('protocol-dialog-recovery').textContent = item.recovery;

  const preList = document.getElementById('protocol-dialog-pre');
  const postList = document.getElementById('protocol-dialog-post');
  preList.innerHTML = item.preCare.map((c) => `<li>${c}</li>`).join('');
  postList.innerHTML = item.postCare.map((c) => `<li>${c}</li>`).join('');

  const agendaCta = document.getElementById('protocol-agenda-cta');
  const waCta = document.getElementById('protocol-wa-cta');
  agendaCta.href = AGENDA_URL;
  waCta.href = buildWhatsAppUrl(`Hola Espacio Alma, quisiera información sobre ${item.name}.`);

  dialog.showModal();
  const closeBtn = document.getElementById('protocol-close');
  if (closeBtn) closeBtn.focus();
}

function initTreatmentsAndDialog() {
  const counts = {
    all: TREATMENTS.length,
    medicina: TREATMENTS.filter((t) => t.category === 'medicina').length,
    laser: TREATMENTS.filter((t) => t.category === 'laser').length,
    facial: TREATMENTS.filter((t) => t.category === 'facial').length,
    corporal: TREATMENTS.filter((t) => t.category === 'corporal').length,
  };
  document.querySelectorAll('[data-count]').forEach((el) => {
    const key = el.dataset.count;
    if (counts[key] !== undefined) el.textContent = String(counts[key]);
  });

  document.querySelectorAll('.filter-chip').forEach((chip) => {
    chip.addEventListener('click', () => {
      activeFilter = chip.dataset.filter;
      document.querySelectorAll('.filter-chip').forEach((c) => {
        const active = c === chip;
        c.classList.toggle('is-active', active);
        c.setAttribute('aria-pressed', String(active));
      });
      renderTreatments();
    });
  });

  const dialog = document.getElementById('protocol-dialog');
  const closeBtn = document.getElementById('protocol-close');
  if (dialog && closeBtn) {
    closeBtn.addEventListener('click', () => dialog.close());
    dialog.addEventListener('click', (e) => {
      if (e.target === dialog) dialog.close();
    });
    dialog.addEventListener('close', () => {
      if (lastTriggerBtn) lastTriggerBtn.focus();
    });
  }

  renderTreatments();
}

/* ---------- 3. Interactive Laser Zone Selector ---------- */
function initLaserSelector() {
  const container = document.getElementById('laser-zones');
  const labelEl = document.getElementById('laser-selected-label');
  const durationEl = document.getElementById('laser-duration');
  const sessionsEl = document.getElementById('laser-sessions');
  const intervalEl = document.getElementById('laser-interval');
  const waBtn = document.getElementById('laser-wa-cta');
  const clearBtn = document.getElementById('laser-clear');
  if (!container) return;

  const selected = new Set(['axilas']);

  function updateSummary() {
    const activeZones = LASER_ZONES.filter((z) => selected.has(z.id));

    if (activeZones.length === 0) {
      labelEl.textContent = 'Selecciona una o más zonas arriba';
      durationEl.textContent = 'Según zonas';
      sessionsEl.textContent = '6 a 10 sesiones';
      intervalEl.textContent = 'Cada 4 a 6 semanas';
      waBtn.href = buildWhatsAppUrl('Hola, quiero evaluar depilación láser en Espacio Alma Curicó.');
      return;
    }

    const names = activeZones.map((z) => z.label);
    labelEl.textContent = names.join(' · ');

    if (selected.has('cuerpo-completo')) {
      durationEl.textContent = '70 – 90 min';
      sessionsEl.textContent = '6 a 10 sesiones';
      intervalEl.textContent = 'Cada 5 a 6 semanas';
    } else {
      const totalMin = activeZones.reduce((acc, z) => acc + z.minutes, 0);
      const minLow = Math.max(15, totalMin);
      const minHigh = Math.min(95, totalMin + 10);
      durationEl.textContent = `${minLow} – ${minHigh} min`;
      sessionsEl.textContent = activeZones.length === 1 ? activeZones[0].sessions : '6 a 10 sesiones';
      intervalEl.textContent = activeZones.length === 1 ? activeZones[0].interval : 'Cada 4 a 6 semanas';
    }

    const msgList = names.map((n) => n.toLowerCase()).join(', ');
    waBtn.href = buildWhatsAppUrl(`Hola, quiero evaluar depilación láser en: ${msgList}.`);
  }

  LASER_ZONES.forEach((zone) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'zone-chip';
    btn.dataset.zoneId = zone.id;
    btn.textContent = zone.label;
    const isSel = selected.has(zone.id);
    btn.classList.toggle('is-selected', isSel);
    btn.setAttribute('aria-pressed', String(isSel));

    btn.addEventListener('click', () => {
      if (zone.id === 'cuerpo-completo') {
        if (selected.has('cuerpo-completo')) {
          selected.delete('cuerpo-completo');
        } else {
          selected.clear();
          selected.add('cuerpo-completo');
        }
      } else {
        selected.delete('cuerpo-completo');
        if (selected.has(zone.id)) {
          selected.delete(zone.id);
        } else {
          selected.add(zone.id);
        }
      }

      container.querySelectorAll('.zone-chip').forEach((chip) => {
        const active = selected.has(chip.dataset.zoneId);
        chip.classList.toggle('is-selected', active);
        chip.setAttribute('aria-pressed', String(active));
      });
      updateSummary();
    });

    container.appendChild(btn);
  });

  if (clearBtn) {
    clearBtn.addEventListener('click', () => {
      selected.clear();
      container.querySelectorAll('.zone-chip').forEach((chip) => {
        chip.classList.remove('is-selected');
        chip.setAttribute('aria-pressed', 'false');
      });
      updateSummary();
    });
  }

  updateSummary();
}

/* ---------- 4. Micro-interactions (Magnetic buttons & Soft Tilt) ---------- */
function bindTiltCards(nodes) {
  nodes.forEach((card) => {
    if (card.dataset.tiltBound) return;
    card.dataset.tiltBound = '1';
    card.addEventListener('pointermove', (e) => {
      const rect = card.getBoundingClientRect();
      const rx = ((e.clientY - rect.top) / rect.height - 0.5) * -5;
      const ry = ((e.clientX - rect.left) / rect.width - 0.5) * 5;
      card.style.transform = `perspective(900px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) translateY(-3px)`;
    });
    card.addEventListener('pointerleave', () => {
      card.style.transform = '';
    });
  });
}

function initMagneticButtons() {
  if (!finePointer || reducedMotion) return;
  document.querySelectorAll('.magnetic').forEach((btn) => {
    btn.addEventListener('pointermove', (e) => {
      const rect = btn.getBoundingClientRect();
      const x = (e.clientX - rect.left - rect.width / 2) * 0.16;
      const y = (e.clientY - rect.top - rect.height / 2) * 0.22;
      btn.style.transform = `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px)`;
    });
    btn.addEventListener('pointerleave', () => {
      btn.style.transform = '';
    });
  });
}

/* ---------- 5. Intro Loader, Lenis & GSAP Scroll Animations ---------- */
function finishLoader(onComplete) {
  const loader = document.getElementById('intro-loader');
  if (!loader || reducedMotion) {
    if (loader) loader.remove();
    onComplete();
    return;
  }

  const delay = 820;
  window.setTimeout(() => {
    loader.classList.add('is-done');
    onComplete();
    window.setTimeout(() => loader.remove(), 800);
  }, delay);
}

function animateCounters() {
  document.querySelectorAll('.counter').forEach((el) => {
    const target = parseFloat(el.dataset.target || '0');
    const decimals = parseInt(el.dataset.decimals || '0', 10);

    const setFormatted = (val) => {
      el.textContent = decimals > 0 ? val.toFixed(decimals).replace('.', ',') : String(Math.round(val));
    };

    if (reducedMotion) {
      setFormatted(target);
      return;
    }

    const observer = new IntersectionObserver(
      (entries, obs) => {
        if (!entries[0]?.isIntersecting) return;
        obs.disconnect();
        const obj = { val: 0 };
        if (window.gsap) {
          window.gsap.to(obj, {
            val: target,
            duration: 1.35,
            ease: 'power3.out',
            onUpdate: () => setFormatted(obj.val),
          });
        } else {
          setFormatted(target);
        }
      },
      { threshold: 0.35 }
    );
    observer.observe(el);
  });
}

function animateReviewStars() {
  const row = document.getElementById('reviews-stars');
  if (!row) return;
  const stars = Array.from(row.querySelectorAll('.star-icon'));

  if (reducedMotion) {
    stars.forEach((s) => s.classList.add('is-filled'));
    return;
  }

  const observer = new IntersectionObserver(
    (entries, obs) => {
      if (!entries[0]?.isIntersecting) return;
      obs.disconnect();
      stars.forEach((star, idx) => {
        window.setTimeout(() => star.classList.add('is-filled'), idx * 110);
      });
    },
    { threshold: 0.45 }
  );
  observer.observe(row);
}

function initAnimations() {
  const gsap = window.gsap;
  const ScrollTrigger = window.ScrollTrigger;

  if (gsap && ScrollTrigger) {
    gsap.registerPlugin(ScrollTrigger);
  }

  // Smooth scroll with Lenis on desktop fine-pointer devices only
  if (!reducedMotion && finePointer && window.Lenis && gsap && ScrollTrigger) {
    const lenis = new window.Lenis({
      duration: 1.05,
      smoothWheel: true,
      touchMultiplier: 1,
    });
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add((time) => {
      lenis.raf(time * 1000);
    });
    gsap.ticker.lagSmoothing(0);
  }

  // Hero word reveal
  const heroWords = document.querySelectorAll('#hero-title .word');
  const heroFade = document.querySelectorAll('[data-hero-fade]');
  if (gsap && !reducedMotion && heroWords.length) {
    gsap.set(heroWords, { yPercent: 115, opacity: 0 });
    gsap.set(heroFade, { y: 18, opacity: 0 });
  }

  finishLoader(() => {
    if (gsap && !reducedMotion) {
      const tl = gsap.timeline();
      tl.to(heroWords, {
        yPercent: 0,
        opacity: 1,
        duration: 0.85,
        stagger: 0.075,
        ease: 'power4.out',
      }).to(
        heroFade,
        {
          y: 0,
          opacity: 1,
          duration: 0.7,
          stagger: 0.08,
          ease: 'power3.out',
        },
        '-=0.42'
      );
    }
  });

  if (!gsap || !ScrollTrigger || reducedMotion) {
    animateCounters();
    animateReviewStars();
    return;
  }

  // Generic section reveals
  document.querySelectorAll('[data-reveal]').forEach((el) => {
    gsap.from(el, {
      y: 28,
      opacity: 0,
      duration: 0.8,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: el,
        start: 'top 88%',
        once: true,
      },
    });
  });

  // Image clip-path reveal
  document.querySelectorAll('[data-clip-reveal]').forEach((el) => {
    gsap.fromTo(
      el,
      { clipPath: 'inset(14% 0% 0% 0% round 28px)' },
      {
        clipPath: 'inset(0% 0% 0% 0% round 28px)',
        duration: 1.05,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: el,
          start: 'top 86%',
          once: true,
        },
      }
    );
  });

  // Subtle parallax on images
  document.querySelectorAll('[data-parallax]').forEach((el) => {
    const strength = parseFloat(el.dataset.parallax || '0.06') * 180;
    gsap.to(el, {
      y: -strength,
      ease: 'none',
      scrollTrigger: {
        trigger: el,
        start: 'top bottom',
        end: 'bottom top',
        scrub: true,
      },
    });
  });

  // Protocol Alma vertical rail scrub
  const timeline = document.getElementById('protocol-timeline');
  const progress = document.getElementById('timeline-progress');
  if (timeline && progress) {
    gsap.fromTo(
      progress,
      { scaleY: 0.08 },
      {
        scaleY: 1,
        ease: 'none',
        scrollTrigger: {
          trigger: timeline,
          start: 'top 72%',
          end: 'bottom 62%',
          scrub: true,
        },
      }
    );
  }

  animateCounters();
  animateReviewStars();
}

/* ---------- Boot ---------- */
document.addEventListener('DOMContentLoaded', () => {
  initHeaderAndDrawer();
  initTreatmentsAndDialog();
  initLaserSelector();
  initMagneticButtons();
  if (finePointer && !reducedMotion) {
    bindTiltCards(document.querySelectorAll('.team-card.tilt-card'));
  }
  initAnimations();
});
