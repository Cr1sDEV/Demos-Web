const PHONE_E164 = '+56942963241';
const WA_NUMBER = '56942963241';

function buildWaUrl(message) {
  return `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(message)}`;
}

// Single consistent 18px line icon set (1.5px stroke, inherits text color)
function serviceLineIcon(type) {
  switch (type) {
    case 'consulta':
      return `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4.5 3v6a5.5 5.5 0 0 0 11 0V3"/><path d="M10 14.5V17a4 4 0 0 0 8 0v-3"/><circle cx="18" cy="12" r="2"/></svg>`;
    case 'vacunas':
      return `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 2l4 4"/><path d="M17 7l3-3"/><path d="M19 9L8.7 19.3a1.5 1.5 0 0 1-2.1 0l-1.9-1.9a1.5 1.5 0 0 1 0-2.1L15 5"/><path d="M9 11l4 4"/><path d="M5 19l-3 3"/></svg>`;
    case 'cirugia':
      return `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="8" width="18" height="8" rx="4" transform="rotate(-35 12 12)"/><path d="M10 12h4M12 10v4"/></svg>`;
    case 'laboratorio':
      return `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 3h6"/><path d="M10 3v6.5L5.2 18a2 2 0 0 0 1.7 3h10.2a2 2 0 0 0 1.7-3L14 9.5V3"/><path d="M8.5 15h7"/></svg>`;
    case 'hospitalizacion':
    default:
      return `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 7v11"/><path d="M21 18v-5a4 4 0 0 0-4-4H3"/><path d="M3 14h18"/><circle cx="7" cy="11" r="1.5"/></svg>`;
  }
}

const SERVICES = [
  {
    id: 'consulta',
    icon: 'consulta',
    title: 'Consultas veterinarias',
    short: 'Evaluación médica general, control preventivo y orientación ante síntomas o cambios de conducta.',
    includes: [
      'Examen físico completo: auscultación, temperatura, piel y mucosas',
      'Evaluación preventiva según edad, peso y estilo de vida',
      'Plan de tratamiento, receta e indicaciones paso a paso',
      'Control de seguimiento para evaluar evolución',
    ],
    ideal: 'Chequeos de rutina, síntomas digestivos o respiratorios, cachorros recién adoptados y controles senior.',
  },
  {
    id: 'vacunas',
    icon: 'vacunas',
    title: 'Vacunación',
    short: 'Esquemas de inmunización para cachorros, gatitos y refuerzos anuales con registro al día.',
    includes: [
      'Revisión clínica previa para confirmar que esté sano antes de vacunar',
      'Aplicación de vacunas esenciales según especie y etapa',
      'Actualización de carnet y recordatorio del próximo refuerzo',
      'Orientación sobre desparasitación interna y externa',
    ],
    ideal: 'Cachorros desde las 6 a 8 semanas, gatitos desde las 8 semanas y adultos con refuerzo anual pendiente.',
  },
  {
    id: 'cirugia',
    icon: 'cirugia',
    title: 'Cirugías',
    short: 'Procedimientos quirúrgicos programados con evaluación previa y cuidados postoperatorios guiados.',
    includes: [
      'Evaluación prequirúrgica y coordinación de exámenes previos',
      'Esterilizaciones y cirugías de tejidos blandos según diagnóstico',
      'Manejo del dolor y monitoreo durante la recuperación',
      'Pautas escritas de cuidados en casa y control de puntos',
    ],
    ideal: 'Esterilizaciones preventivas y cirugías indicadas tras evaluación médica veterinaria.',
  },
  {
    id: 'laboratorio',
    icon: 'laboratorio',
    title: 'Laboratorio clínico',
    short: 'Análisis clínicos de apoyo diagnóstico para confirmar causas y prevenir enfermedades a tiempo.',
    includes: [
      'Toma de muestras con manejo respetuoso y tranquilo',
      'Perfiles hematológicos, bioquímicos y exámenes complementarios',
      'Evaluaciones prequirúrgicas y chequeos geriátricos',
      'Interpretación médica clara junto al tutor',
    ],
    ideal: 'Pacientes con síntomas inespecíficos, chequeos previos a cirugía y controles en mascotas senior.',
  },
  {
    id: 'hospitalizacion',
    icon: 'hospitalizacion',
    title: 'Hospitalización',
    short: 'Observación clínica y administración de tratamientos cuando tu mascota necesita cuidados en clínica.',
    includes: [
      'Estancia en ambiente tranquilo con seguimiento médico',
      'Fluidoterapia y medicación controlada según indicación',
      'Monitoreo de signos clínicos y evolución',
      'Comunicación directa con el tutor sobre el alta y cuidados',
    ],
    ideal: 'Recuperación postoperatoria, cuadros que requieren hidratación asistida u observación durante la jornada.',
  },
];

const VACCINE_SCHEDULES = {
  perro: [
    {
      age: '6 a 8 semanas',
      title: 'Primera consulta y dosis inicial',
      desc: 'Control de cachorro, desparasitación y primera vacuna esencial según evaluación.',
    },
    {
      age: '10 a 12 semanas',
      title: 'Segundo refuerzo',
      desc: 'Continuidad del esquema múltiple (séxtuple u óctuple) para consolidar defensas.',
    },
    {
      age: '14 a 16 semanas',
      title: 'Tercera dosis y antirrábica',
      desc: 'Cierre del plan inicial de cachorro e incorporación de vacuna antirrábica.',
    },
    {
      age: 'Cada año',
      title: 'Refuerzo anual y chequeo',
      desc: 'Mantención anual de vacunas, desparasitación y control médico preventivo.',
    },
  ],
  gato: [
    {
      age: '8 a 9 semanas',
      title: 'Primera triple felina',
      desc: 'Evaluación inicial del gatito, control de peso y primera dosis esencial.',
    },
    {
      age: '12 semanas',
      title: 'Segundo refuerzo',
      desc: 'Refuerzo de triple felina y conversación sobre leucemia felina según entorno.',
    },
    {
      age: '16 semanas',
      title: 'Cierre de esquema inicial',
      desc: 'Última dosis de gatito y antirrábica según criterio médico veterinario.',
    },
    {
      age: 'Cada año',
      title: 'Refuerzo anual',
      desc: 'Control anual adaptado a si vive en interior o tiene acceso a exterior.',
    },
  ],
};

/* ---------- 1. Live Chile Open/Closed Status ---------- */
function getOpenStatus(now = new Date()) {
  const parts = new Intl.DateTimeFormat('en-US', {
    timeZone: 'America/Santiago',
    weekday: 'short',
    hour: '2-digit',
    minute: '2-digit',
    hourCycle: 'h23',
  }).formatToParts(now);

  const map = {};
  parts.forEach((p) => {
    map[p.type] = p.value;
  });

  const dayMap = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 };
  const day = dayMap[map.weekday] ?? 1;
  const hour = parseInt(map.hour || '12', 10);
  const minute = parseInt(map.minute || '0', 10);
  const mins = hour * 60 + minute;

  const isWeekday = day >= 1 && day <= 5;
  const isSaturday = day === 6;

  if (isWeekday) {
    if (mins >= 600 && mins < 780) {
      return { open: true, day, shortLabel: 'Abierto ahora', detailLabel: 'Abierto ahora · cierra a las 13:00' };
    }
    if (mins >= 930 && mins < 1140) {
      return { open: true, day, shortLabel: 'Abierto ahora', detailLabel: 'Abierto ahora · cierra a las 19:00' };
    }
    if (mins < 600) {
      return { open: false, day, shortLabel: 'Cerrado', detailLabel: 'Cerrado · abre hoy a las 10:00' };
    }
    if (mins >= 780 && mins < 930) {
      return { open: false, day, shortLabel: 'Cerrado', detailLabel: 'Cerrado · abre hoy a las 15:30' };
    }
    const nextDay = day === 5 ? 'mañana sábado' : 'mañana';
    return { open: false, day, shortLabel: 'Cerrado', detailLabel: `Cerrado · abre ${nextDay} a las 10:00` };
  }

  if (isSaturday) {
    if (mins >= 600 && mins < 780) {
      return { open: true, day, shortLabel: 'Abierto ahora', detailLabel: 'Abierto ahora · cierra a las 13:00' };
    }
    if (mins < 600) {
      return { open: false, day, shortLabel: 'Cerrado', detailLabel: 'Cerrado · abre hoy a las 10:00' };
    }
    return { open: false, day, shortLabel: 'Cerrado', detailLabel: 'Cerrado · abre el lunes a las 10:00' };
  }

  return { open: false, day, shortLabel: 'Cerrado', detailLabel: 'Cerrado · abre el lunes a las 10:00' };
}

function updateLiveStatus() {
  const status = getOpenStatus();
  const headerPill = document.getElementById('header-status-pill');
  const heroPill = document.getElementById('hero-status-pill');
  const banner = document.getElementById('schedule-live-banner');
  const bannerText = document.getElementById('schedule-live-text');

  [headerPill, heroPill, banner].forEach((el) => {
    if (!el) return;
    el.classList.toggle('is-open-now', status.open);
    el.classList.toggle('is-closed-now', !status.open);
  });

  if (headerPill) {
    const t = headerPill.querySelector('.status-text');
    if (t) t.textContent = status.shortLabel;
  }
  if (heroPill) {
    const d = heroPill.querySelector('.status-detail');
    if (d) d.textContent = status.detailLabel;
  }
  if (bannerText) {
    bannerText.textContent = status.detailLabel;
  }

  document.querySelectorAll('.hours-table tbody tr[data-day]').forEach((row) => {
    row.classList.toggle('is-today', parseInt(row.dataset.day, 10) === status.day);
  });
}

/* ---------- 2. Header & Mobile Drawer ---------- */
function initHeaderAndDrawer() {
  const header = document.getElementById('site-header');
  const toggle = document.getElementById('menu-toggle');
  const drawer = document.getElementById('mobile-drawer');
  const closeBtn = document.getElementById('menu-close');

  const onScroll = () => {
    if (header) header.classList.toggle('is-scrolled', window.scrollY > 12);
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

/* ---------- 3. Prestaciones Disclosure List ---------- */
function initServices() {
  const listEl = document.getElementById('services-grid');
  if (!listEl) return;

  SERVICES.forEach((svc, idx) => {
    const row = document.createElement('article');
    row.className = 'service-row';
    if (idx === 0) row.classList.add('is-expanded');

    const waMsg = `Hola Clínica Tolwaka, quisiera información sobre ${svc.title.toLowerCase()} para mi mascota.`;
    row.innerHTML = `
      <button type="button" class="service-trigger" aria-expanded="${idx === 0 ? 'true' : 'false'}" aria-controls="svc-panel-${svc.id}">
        <span class="service-icon">${serviceLineIcon(svc.icon)}</span>
        <span>
          <span class="service-title">${svc.title}</span>
          <span class="service-short">${svc.short}</span>
        </span>
        <svg class="service-chevron" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <path d="M6 9l6 6 6-6" />
        </svg>
      </button>

      <div class="service-panel" id="svc-panel-${svc.id}">
        <div class="service-panel-inner">
          <div class="service-panel-content">
            <p class="service-subhead">Qué incluye</p>
            <ul>${svc.includes.map((item) => `<li>${item}</li>`).join('')}</ul>
            <p class="service-meta-line"><strong>Ideal para:</strong> ${svc.ideal}</p>
            <p class="service-meta-line"><strong>Valor:</strong> según evaluación veterinaria</p>
            <div class="inline-actions">
              <a href="${buildWaUrl(waMsg)}" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-sm">
                Consultar por WhatsApp
              </a>
              <a href="tel:${PHONE_E164}" class="btn btn-secondary btn-sm">
                Llamar
              </a>
            </div>
          </div>
        </div>
      </div>
    `;

    const trigger = row.querySelector('.service-trigger');
    trigger.addEventListener('click', () => {
      const expanded = row.classList.toggle('is-expanded');
      trigger.setAttribute('aria-expanded', String(expanded));
    });

    listEl.appendChild(row);
  });
}

/* ---------- 4. Appointment Builder ---------- */
function initAppointmentBuilder() {
  const nameInput = document.getElementById('pet-name-input');
  const previewText = document.getElementById('wa-preview-text');
  const waCta = document.getElementById('builder-wa-cta');
  const petTag = document.getElementById('builder-pet-tag');
  if (!nameInput || !previewText || !waCta) return;

  const state = {
    species: 'perro',
    name: '',
    reason: 'consulta',
    slot: 'mañana',
  };

  function update() {
    const cleanName = state.name.trim().slice(0, 24);
    const speciesLabel = state.species === 'gato' ? 'Gato' : 'Perro';
    if (petTag) {
      petTag.textContent = cleanName ? `${speciesLabel} · ${cleanName}` : speciesLabel;
    }

    const petPhrase = cleanName ? `mi ${state.species} ${cleanName}` : `mi ${state.species}`;
    const msg = `Hola Clínica Tolwaka, quisiera agendar una hora para ${petPhrase}. Motivo: ${state.reason}. Preferencia: ${state.slot}.`;
    previewText.textContent = msg;
    waCta.href = buildWaUrl(msg);
  }

  document.querySelectorAll('[data-species]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.species = btn.dataset.species;
      document.querySelectorAll('[data-species]').forEach((b) => {
        const active = b === btn;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-pressed', String(active));
      });
      update();
    });
  });

  nameInput.addEventListener('input', () => {
    state.name = nameInput.value;
    update();
  });

  document.querySelectorAll('#reason-chips [data-reason]').forEach((chip) => {
    chip.addEventListener('click', () => {
      state.reason = chip.dataset.reason;
      document.querySelectorAll('#reason-chips [data-reason]').forEach((c) => {
        const active = c === chip;
        c.classList.toggle('is-active', active);
        c.setAttribute('aria-pressed', String(active));
      });
      update();
    });
  });

  document.querySelectorAll('#slot-chips [data-slot]').forEach((chip) => {
    chip.addEventListener('click', () => {
      state.slot = chip.dataset.slot;
      document.querySelectorAll('#slot-chips [data-slot]').forEach((c) => {
        const active = c === chip;
        c.classList.toggle('is-active', active);
        c.setAttribute('aria-pressed', String(active));
      });
      update();
    });
  });

  update();
}

/* ---------- 5. Vaccines Tabs & Human Age Calculator ---------- */
function initVaccinesAndAgeCalc() {
  const stepsEl = document.getElementById('vax-steps');
  const renderVax = (species) => {
    if (!stepsEl) return;
    const list = VACCINE_SCHEDULES[species] || VACCINE_SCHEDULES.perro;
    stepsEl.innerHTML = list
      .map(
        (step) => `
        <article class="vax-step">
          <span class="vax-age">${step.age}</span>
          <h4>${step.title}</h4>
          <p>${step.desc}</p>
        </article>
      `
      )
      .join('');
  };

  document.querySelectorAll('[data-vax-tab]').forEach((tab) => {
    tab.addEventListener('click', () => {
      document.querySelectorAll('[data-vax-tab]').forEach((t) => {
        const active = t === tab;
        t.classList.toggle('is-active', active);
        t.setAttribute('aria-selected', String(active));
      });
      renderVax(tab.dataset.vaxTab);
    });
  });
  renderVax('perro');

  const slider = document.getElementById('age-slider');
  const yearsReadout = document.getElementById('pet-years-readout');
  const humanVal = document.getElementById('human-age-value');
  const stageBadge = document.getElementById('age-stage-badge');
  const careTip = document.getElementById('age-care-tip');
  const ageWaCta = document.getElementById('age-wa-cta');
  if (!slider || !humanVal) return;

  let species = 'perro';

  function calcHumanAge(sp, years) {
    if (years === 0) return 8;
    if (years === 1) return 15;
    if (years === 2) return 24;
    return 24 + (years - 2) * (sp === 'perro' ? 5 : 4);
  }

  function getStageInfo(sp, years) {
    if (years <= 1) {
      return {
        stage: 'Cachorro',
        tip: 'Prioridad en calendario inicial de vacunas, desparasitación y control de crecimiento.',
        wa: `Hola Clínica Tolwaka, tengo un ${sp} cachorro y quiero consultar por su calendario de vacunas y control.`,
      };
    }
    if (years <= 3) {
      return {
        stage: 'Joven',
        tip: 'Control preventivo anual, vacunas vigentes y revisión dental para mantener su bienestar.',
        wa: `Hola Clínica Tolwaka, quiero agendar un control preventivo para mi ${sp} joven de ${years} años.`,
      };
    }
    const seniorCut = sp === 'perro' ? 8 : 10;
    if (years < seniorCut) {
      return {
        stage: 'Adulto',
        tip: 'Control anual, seguimiento de peso y chequeos preventivos para detectar cambios a tiempo.',
        wa: `Hola Clínica Tolwaka, quisiera agendar un chequeo preventivo para mi ${sp} adulto de ${years} años.`,
      };
    }
    return {
      stage: 'Senior',
      tip: 'Chequeo preventivo con exámenes de laboratorio recomendado para cuidar función renal, cardíaca y articular.',
      wa: `Hola Clínica Tolwaka, tengo un ${sp} senior de ${years} años y me gustaría consultar por un chequeo con laboratorio.`,
    };
  }

  function updateCalculator() {
    const years = parseInt(slider.value, 10);
    yearsReadout.textContent = years === 0 ? 'Menos de 1 año' : years === 1 ? '1 año' : `${years} años`;
    humanVal.textContent = String(calcHumanAge(species, years));

    const info = getStageInfo(species, years);
    stageBadge.textContent = info.stage;
    stageBadge.dataset.stage = info.stage;
    careTip.textContent = info.tip;
    ageWaCta.href = buildWaUrl(info.wa);
  }

  document.querySelectorAll('[data-age-species]').forEach((btn) => {
    btn.addEventListener('click', () => {
      species = btn.dataset.ageSpecies;
      document.querySelectorAll('[data-age-species]').forEach((b) => {
        const active = b === btn;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-pressed', String(active));
      });
      updateCalculator();
    });
  });

  slider.addEventListener('input', updateCalculator);
  updateCalculator();
}

/* ---------- 6. Pre-visit Checklist ---------- */
function initVisitChecklist() {
  const list = document.getElementById('visit-checklist');
  const countEl = document.getElementById('checklist-count');
  const fillEl = document.getElementById('checklist-progress-fill');
  const noteEl = document.getElementById('checklist-status-note');
  if (!list) return;

  const boxes = Array.from(list.querySelectorAll('input[type="checkbox"]'));

  const update = () => {
    const checked = boxes.filter((b) => b.checked).length;
    const total = boxes.length;
    const ratio = checked / total;

    if (countEl) countEl.textContent = `${checked} de ${total} listos`;
    if (fillEl) fillEl.style.transform = `scaleX(${ratio.toFixed(3)})`;
    if (noteEl) {
      noteEl.textContent =
        checked === total
          ? 'Todo listo para tu visita en Av. O\'Higgins 407.'
          : checked === 0
            ? 'Marca cada punto cuando lo tengas preparado.'
            : `Faltan ${total - checked} ${total - checked === 1 ? 'punto' : 'puntos'} para completar tu lista.`;
    }
  };

  boxes.forEach((b) => b.addEventListener('change', update));
  update();
}

/* ---------- Boot ---------- */
document.addEventListener('DOMContentLoaded', () => {
  updateLiveStatus();
  window.setInterval(updateLiveStatus, 60000);
  initHeaderAndDrawer();
  initServices();
  initAppointmentBuilder();
  initVaccinesAndAgeCalc();
  initVisitChecklist();
});
