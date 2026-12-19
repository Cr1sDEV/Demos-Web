import {
  createDogSVG,
  createCatSVG,
  createServiceIconSVG,
  createPawSVG,
  createBoneSVG,
  createHeartSVG,
  createYarnSVG,
  mountPetPlaceholders,
} from './pets.js?v=20261218-2';

const PHONE_E164 = '+56942963241';
const WA_NUMBER = '56942963241';

function buildWaUrl(message) {
  return `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(message)}`;
}

const SERVICES = [
  {
    id: 'consulta',
    icon: 'consulta',
    title: 'Consultas veterinarias',
    short: 'Evaluación médica general, control preventivo y orientación clara ante síntomas o cambios de conducta.',
    includes: [
      'Examen físico completo (auscultación, temperatura, piel y mucosas)',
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
      'Revisión clínica previa para asegurar que esté sano al vacunar',
      'Aplicación de vacunas esenciales según especie y etapa',
      'Actualización de carnet y recordatorio del próximo refuerzo',
      'Orientación sobre desparasitación interna y externa',
    ],
    ideal: 'Cachorros desde las 6–8 semanas, gatitos desde las 8 semanas y adultos que necesitan su refuerzo anual.',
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
    ideal: 'Pacientes con síntomas inespecíficos, chequeos previos a cirugía y controles preventivos en mascotas senior.',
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
      age: '6 – 8 semanas',
      title: 'Primera consulta y dosis inicial',
      desc: 'Control de cachorro, desparasitación y primera vacuna esencial según evaluación.',
    },
    {
      age: '10 – 12 semanas',
      title: 'Segundo refuerzo',
      desc: 'Continuidad del esquema múltiple (séxtuple u óctuple) para consolidar defensas.',
    },
    {
      age: '14 – 16 semanas',
      title: 'Tercera dosis + antirrábica',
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
      age: '8 – 9 semanas',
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
      title: 'Refuerzo anual indoor/outdoor',
      desc: 'Control anual adaptado a si vive 100% en interior o tiene acceso a patio.',
    },
  ],
};

const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const finePointer = window.matchMedia('(pointer: fine)').matches;

/* ---------- 1. Live Chile Open/Closed Status ---------- */
// Horario verificado: Lun–Vie 10:00–13:00 y 15:30–19:00 · Sáb 10:00–13:00 · Dom cerrado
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
      return {
        open: true,
        day,
        shortLabel: 'Abierto ahora',
        detailLabel: 'Abierto ahora · cierra a las 13:00',
      };
    }
    if (mins >= 930 && mins < 1140) {
      return {
        open: true,
        day,
        shortLabel: 'Abierto ahora',
        detailLabel: 'Abierto ahora · cierra a las 19:00',
      };
    }
    if (mins < 600) {
      return {
        open: false,
        day,
        shortLabel: 'Cerrado',
        detailLabel: 'Cerrado · abre hoy a las 10:00',
      };
    }
    if (mins >= 780 && mins < 930) {
      return {
        open: false,
        day,
        shortLabel: 'Cerrado · colación',
        detailLabel: 'Cerrado · abre hoy a las 15:30',
      };
    }
    const nextDay = day === 5 ? 'mañana sábado' : 'mañana';
    return {
      open: false,
      day,
      shortLabel: 'Cerrado',
      detailLabel: `Cerrado · abre ${nextDay} a las 10:00`,
    };
  }

  if (isSaturday) {
    if (mins >= 600 && mins < 780) {
      return {
        open: true,
        day,
        shortLabel: 'Abierto ahora',
        detailLabel: 'Abierto ahora · cierra a las 13:00',
      };
    }
    if (mins < 600) {
      return {
        open: false,
        day,
        shortLabel: 'Cerrado',
        detailLabel: 'Cerrado · abre hoy a las 10:00',
      };
    }
    return {
      open: false,
      day,
      shortLabel: 'Cerrado',
      detailLabel: 'Cerrado · abre el lunes a las 10:00',
    };
  }

  return {
    open: false,
    day,
    shortLabel: 'Cerrado',
    detailLabel: 'Cerrado · abre el lunes a las 10:00',
  };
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

  document.querySelectorAll('.hours-table tr[data-day]').forEach((row) => {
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
    if (header) header.classList.toggle('is-scrolled', window.scrollY > 20);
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

/* ---------- 3. Decorative Props & Particle Bursts ---------- */
function mountDecorativeProps() {
  const bone = document.getElementById('prop-bone');
  const heart = document.getElementById('prop-heart');
  const yarn = document.getElementById('prop-yarn');
  const paw = document.getElementById('prop-paw');
  const ecgHeart = document.getElementById('ecg-heart');

  if (bone) bone.innerHTML = createBoneSVG(46);
  if (heart) heart.innerHTML = createHeartSVG(30, '#FF7A45');
  if (yarn) yarn.innerHTML = createYarnSVG(42);
  if (paw) paw.innerHTML = createPawSVG(32, '#FF7A45');
  if (ecgHeart) ecgHeart.innerHTML = createHeartSVG(24, '#FF7A45');

  document.querySelectorAll('.marquee-paw').forEach((el) => {
    el.innerHTML = createPawSVG(18, '#FF7A45');
  });
}

function spawnBurst(container, kind = 'hearts', count = 7) {
  if (!container || reducedMotion) return;
  const colors = ['#FF7A45', '#FFD36E', '#0F6E64', '#FFC9C0', '#CDB8FF'];
  for (let i = 0; i < count; i += 1) {
    const node = document.createElement('span');
    node.className = 'burst-particle';
    const col = colors[i % colors.length];
    node.innerHTML = kind === 'paws' ? createPawSVG(20, col) : createHeartSVG(20, col);
    container.appendChild(node);

    const angle = ((Math.PI * 2) / count) * i + (Math.random() - 0.5) * 0.4;
    const dist = 46 + Math.random() * 44;
    const tx = Math.cos(angle) * dist;
    const ty = Math.sin(angle) * dist - 26;

    if (window.gsap) {
      window.gsap.fromTo(
        node,
        { x: 0, y: 0, scale: 0.3, opacity: 1, rotation: -18 },
        {
          x: tx,
          y: ty,
          scale: 1.05,
          opacity: 0,
          rotation: (Math.random() - 0.5) * 60,
          duration: 0.85 + Math.random() * 0.25,
          ease: 'power2.out',
          onComplete: () => node.remove(),
        }
      );
    } else {
      window.setTimeout(() => node.remove(), 600);
    }
  }
}

/* ---------- 4. Interactive Pet Eyes, Blinking, Clicks, Trail & Sleep Easter Egg ---------- */
function initPetInteractions() {
  // Eye tracking (mouse + touch)
  const updateEyes = (clientX, clientY) => {
    document.querySelectorAll('.pet-svg:not(.is-sleeping) .pet-eye').forEach((eye) => {
      const pupil = eye.querySelector('.pet-pupil');
      if (!pupil) return;
      const rect = eye.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const dx = clientX - cx;
      const dy = clientY - cy;
      const angle = Math.atan2(dy, dx);
      const maxOffset = 2.2;
      const dist = Math.min(maxOffset, Math.hypot(dx, dy) / 56);
      const ox = Math.cos(angle) * dist;
      const oy = Math.sin(angle) * dist;
      pupil.style.transform = `translate(${ox.toFixed(2)}px, ${oy.toFixed(2)}px)`;
    });
  };

  window.addEventListener(
    'pointermove',
    (e) => {
      updateEyes(e.clientX, e.clientY);
      wakeHeroDog();
    },
    { passive: true }
  );

  window.addEventListener(
    'touchstart',
    (e) => {
      const t = e.touches[0];
      if (t) updateEyes(t.clientX, t.clientY);
      wakeHeroDog();
    },
    { passive: true }
  );

  // Subtle parallax for hero decorative props
  const heroStage = document.getElementById('hero-stage');
  if (heroStage && finePointer && !reducedMotion) {
    heroStage.addEventListener(
      'pointermove',
      (e) => {
        const rect = heroStage.getBoundingClientRect();
        const nx = (e.clientX - rect.left) / rect.width - 0.5;
        const ny = (e.clientY - rect.top) / rect.height - 0.5;
        heroStage.querySelectorAll('[data-parallax]').forEach((el) => {
          const factor = parseFloat(el.dataset.parallax || '12');
          el.style.transform = `translate(${(nx * factor).toFixed(1)}px, ${(ny * factor).toFixed(1)}px)`;
        });
      },
      { passive: true }
    );
  }

  // Random blinking loop
  if (!reducedMotion) {
    const scheduleBlink = () => {
      const delay = 2500 + Math.random() * 3500;
      window.setTimeout(() => {
        const pets = Array.from(document.querySelectorAll('.pet-svg:not(.is-sleeping)'));
        if (pets.length) {
          const chosen = pets[Math.floor(Math.random() * pets.length)];
          chosen.classList.add('blink');
          window.setTimeout(() => chosen.classList.remove('blink'), 150);
        }
        scheduleBlink();
      }, delay);
    };
    scheduleBlink();
  }

  // Click Pancho -> "¡Guau! 🐾" + hearts + jump
  const dogBtn = document.getElementById('hero-dog-btn');
  const dogBubble = document.getElementById('dog-bubble');
  const dogBurst = document.getElementById('dog-burst');
  let dogBubbleTimer = 0;

  if (dogBtn) {
    dogBtn.addEventListener('click', () => {
      wakeHeroDog();
      if (dogBubble) {
        dogBubble.classList.add('is-shown');
        window.clearTimeout(dogBubbleTimer);
        dogBubbleTimer = window.setTimeout(() => dogBubble.classList.remove('is-shown'), 2600);
      }
      spawnBurst(dogBurst, 'hearts', 8);
      if (window.gsap && !reducedMotion) {
        window.gsap.fromTo(
          dogBtn,
          { y: 0, scaleY: 0.94 },
          { y: -18, scaleY: 1.04, duration: 0.24, yoyo: true, repeat: 1, ease: 'power2.out' }
        );
      }
    });
  }

  // Click Mora -> "Miau~" + purr + tail
  const catBtn = document.getElementById('hero-cat-btn');
  const catBubble = document.getElementById('cat-bubble');
  const catBurst = document.getElementById('cat-burst');
  let catBubbleTimer = 0;

  if (catBtn) {
    catBtn.addEventListener('click', () => {
      if (catBubble) {
        catBubble.classList.add('is-shown');
        window.clearTimeout(catBubbleTimer);
        catBubbleTimer = window.setTimeout(() => catBubble.classList.remove('is-shown'), 2600);
      }
      spawnBurst(catBurst, 'hearts', 6);
      const svg = catBtn.querySelector('.pet-svg');
      if (svg && !reducedMotion) {
        svg.classList.remove('is-purring');
        void svg.offsetWidth;
        svg.classList.add('is-purring');
        window.setTimeout(() => svg.classList.remove('is-purring'), 1200);
      }
    });
  }

  // Easter egg: Pancho sleeps after 12s of inactivity
  let sleepTimer = 0;
  function armSleepTimer() {
    if (reducedMotion) return;
    window.clearTimeout(sleepTimer);
    sleepTimer = window.setTimeout(() => {
      const dogSvg = document.querySelector('#hero-dog-btn .pet-dog');
      if (dogSvg) dogSvg.classList.add('is-sleeping');
    }, 12000);
  }

  function wakeHeroDog() {
    const dogSvg = document.querySelector('#hero-dog-btn .pet-dog');
    if (dogSvg && dogSvg.classList.contains('is-sleeping')) {
      dogSvg.classList.remove('is-sleeping');
    }
    armSleepTimer();
  }

  window.addEventListener('scroll', wakeHeroDog, { passive: true });
  armSleepTimer();

  // Pause hero animations when hero is off-screen
  const hero = document.getElementById('inicio');
  if (hero) {
    const io = new IntersectionObserver(
      (entries) => {
        hero.classList.toggle('is-paused', !entries[0]?.isIntersecting);
      },
      { threshold: 0.05 }
    );
    io.observe(hero);
  }

  // Paw trail on cursor inside hero (desktop fine pointer only)
  const trailLayer = document.getElementById('paw-trail-layer');
  if (hero && trailLayer && finePointer && !reducedMotion) {
    let lastX = 0;
    let lastY = 0;
    let stepSide = 1;

    hero.addEventListener(
      'pointermove',
      (e) => {
        const rect = hero.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const dist = Math.hypot(x - lastX, y - lastY);
        if (dist < 64) return;

        const deg = (Math.atan2(y - lastY, x - lastX) * 180) / Math.PI + 90;
        const perpX = Math.cos(((deg) * Math.PI) / 180) * 10 * stepSide;
        const perpY = Math.sin(((deg) * Math.PI) / 180) * 10 * stepSide;
        stepSide *= -1;
        lastX = x;
        lastY = y;

        const paw = document.createElement('span');
        paw.className = 'trail-paw';
        paw.style.left = `${x + perpX}px`;
        paw.style.top = `${y + perpY}px`;
        paw.style.setProperty('--rot', `${deg.toFixed(1)}deg`);
        paw.innerHTML = createPawSVG(20, 'currentColor');
        trailLayer.appendChild(paw);

        while (trailLayer.children.length > 12) {
          trailLayer.firstElementChild.remove();
        }
        window.setTimeout(() => paw.remove(), 1150);
      },
      { passive: true }
    );
  }
}

/* ---------- 5. Prestaciones Sticker Cards ---------- */
function initServices() {
  const grid = document.getElementById('services-grid');
  if (!grid) return;

  SERVICES.forEach((svc, idx) => {
    const card = document.createElement('article');
    card.className = 'sticker-card service-card';
    card.dataset.tilt = idx % 2 === 0 ? '-1.2' : '1.2';

    const waMsg = `Hola Clínica Tolwaka, quisiera información sobre ${svc.title.toLowerCase()} para mi mascota.`;
    card.innerHTML = `
      <button type="button" class="service-toggle-btn" aria-expanded="false" aria-controls="svc-panel-${svc.id}">
        <div class="service-card-head">
          <div>
            <h3>${svc.title}</h3>
          </div>
          <div class="service-icon-wrap">${createServiceIconSVG(svc.icon)}</div>
        </div>
        <p class="service-short">${svc.short}</p>
        <span class="service-more-pill">Ver qué incluye +</span>
      </button>

      <div class="service-details" id="svc-panel-${svc.id}">
        <div class="service-details-inner">
          <div class="service-details-content">
            <h4>Qué incluye</h4>
            <ul>${svc.includes.map((item) => `<li>${item}</li>`).join('')}</ul>
            <p class="service-ideal"><strong>Ideal para:</strong> ${svc.ideal}</p>
            <span class="service-price-tag">Valor según evaluación</span>
            <div class="service-actions">
              <a href="${buildWaUrl(waMsg)}" target="_blank" rel="noopener noreferrer" class="btn btn-tangerine btn-sm">
                Consultar por WhatsApp
              </a>
              <a href="tel:${PHONE_E164}" class="btn btn-outline btn-sm">
                Llamar
              </a>
            </div>
          </div>
        </div>
      </div>
    `;

    const toggleBtn = card.querySelector('.service-toggle-btn');
    const pill = card.querySelector('.service-more-pill');
    toggleBtn.addEventListener('click', () => {
      const expanded = card.classList.toggle('is-expanded');
      toggleBtn.setAttribute('aria-expanded', String(expanded));
      pill.textContent = expanded ? 'Ocultar detalle −' : 'Ver qué incluye +';
    });

    grid.appendChild(card);
  });
}

/* ---------- 6. Interactive Appointment Builder (#agenda) ---------- */
function initAppointmentBuilder() {
  const mount = document.getElementById('builder-pet-mount');
  const nameInput = document.getElementById('pet-name-input');
  const previewText = document.getElementById('wa-preview-text');
  const waCta = document.getElementById('builder-wa-cta');
  const confettiLayer = document.getElementById('builder-confetti');
  if (!mount || !nameInput || !previewText || !waCta) return;

  const state = {
    species: 'perro',
    name: '',
    reason: 'consulta',
    slot: 'mañana',
    celebrated: false,
  };

  function fitTagFont(tagEl, text) {
    if (!tagEl) return;
    tagEl.textContent = text;
    if (text.length <= 5) tagEl.setAttribute('font-size', '9.8');
    else if (text.length <= 7) tagEl.setAttribute('font-size', '8.2');
    else if (text.length <= 9) tagEl.setAttribute('font-size', '7.1');
    else tagEl.setAttribute('font-size', '6.4');
  }

  function renderPet() {
    const label = state.name.trim() || '?';
    mount.innerHTML =
      state.species === 'gato'
        ? createCatSVG({ tag: label, size: 210 })
        : createDogSVG({ tag: label, size: 210 });
    fitTagFont(mount.querySelector('.pet-tag-text'), label);
    if (window.gsap && !reducedMotion) {
      window.gsap.fromTo(mount, { scale: 0.9, opacity: 0.4 }, { scale: 1, opacity: 1, duration: 0.32, ease: 'back.out(1.6)' });
    }
  }

  function updateTagAndMessage() {
    const cleanName = state.name.trim().slice(0, 10);
    const tagEl = mount.querySelector('.pet-tag-text');
    fitTagFont(tagEl, cleanName || '?');

    const petPhrase = cleanName ? `mi ${state.species} ${cleanName}` : `mi ${state.species}`;
    const msg = `Hola Clínica Tolwaka 👋 Quisiera agendar una hora para ${petPhrase}. Motivo: ${state.reason}. Preferencia: ${state.slot}.`;
    previewText.textContent = msg;
    waCta.href = buildWaUrl(msg);

    if (cleanName.length >= 2 && !state.celebrated) {
      state.celebrated = true;
      spawnBurst(confettiLayer, 'paws', 9);
    }
  }

  document.querySelectorAll('.species-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.species = btn.dataset.species;
      document.querySelectorAll('.species-btn').forEach((b) => {
        const active = b === btn;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-pressed', String(active));
      });
      renderPet();
      updateTagAndMessage();
    });
  });

  nameInput.addEventListener('input', () => {
    state.name = nameInput.value.slice(0, 10);
    updateTagAndMessage();
  });

  document.querySelectorAll('#reason-chips .choice-chip').forEach((chip) => {
    chip.addEventListener('click', () => {
      state.reason = chip.dataset.reason;
      document.querySelectorAll('#reason-chips .choice-chip').forEach((c) => {
        const active = c === chip;
        c.classList.toggle('is-active', active);
        c.setAttribute('aria-pressed', String(active));
      });
      updateTagAndMessage();
    });
  });

  document.querySelectorAll('#slot-chips .choice-chip').forEach((chip) => {
    chip.addEventListener('click', () => {
      state.slot = chip.dataset.slot;
      document.querySelectorAll('#slot-chips .choice-chip').forEach((c) => {
        const active = c === chip;
        c.classList.toggle('is-active', active);
        c.setAttribute('aria-pressed', String(active));
      });
      updateTagAndMessage();
    });
  });

  renderPet();
  updateTagAndMessage();
}

/* ---------- 7. Vaccines Tabs & Human Age Calculator ---------- */
function initVaccinesAndAgeCalc() {
  // Vaccines
  const stepsEl = document.getElementById('vax-steps');
  const renderVax = (species) => {
    if (!stepsEl) return;
    const list = VACCINE_SCHEDULES[species] || VACCINE_SCHEDULES.perro;
    stepsEl.innerHTML = list
      .map(
        (step) => `
        <article class="vax-step">
          <span class="vax-step-dot" aria-hidden="true">${createPawSVG(16, '#1E2B2A')}</span>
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

  // Human Age Calculator
  const slider = document.getElementById('age-slider');
  const yearsReadout = document.getElementById('pet-years-readout');
  const humanVal = document.getElementById('human-age-value');
  const stageBadge = document.getElementById('age-stage-badge');
  const careTip = document.getElementById('age-care-tip');
  const ageWaCta = document.getElementById('age-wa-cta');
  const petMount = document.getElementById('age-pet-mount');
  const captionEl = document.getElementById('age-visual-caption');
  if (!slider || !petMount) return;

  let species = 'perro';
  let currentDisplayed = 29;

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
        caption: sp === 'perro' ? 'Etapa cachorro · creciendo rapidísimo' : 'Etapa gatito · descubriendo el mundo',
        tip: 'Prioridad en calendario inicial de vacunas, desparasitación y control de crecimiento.',
        wa: `Hola Clínica Tolwaka, tengo un ${sp} cachorro y quiero consultar por su calendario de vacunas y control.`,
      };
    }
    if (years <= 3) {
      return {
        stage: 'Joven',
        caption: 'Etapa joven · lleno de energía',
        tip: 'Control preventivo anual, vacunas vigentes y revisión dental para mantener su energía al máximo.',
        wa: `Hola Clínica Tolwaka, quiero agendar un control preventivo para mi ${sp} joven de ${years} años.`,
      };
    }
    const seniorCut = sp === 'perro' ? 8 : 10;
    if (years < seniorCut) {
      return {
        stage: 'Adulto',
        caption: 'Etapa adulta · equilibrio y prevención',
        tip: 'Mantén su control anual, cuidado de peso y chequeos preventivos para detectar cambios a tiempo.',
        wa: `Hola Clínica Tolwaka, quisiera agendar un chequeo preventivo para mi ${sp} adulto de ${years} años.`,
      };
    }
    return {
      stage: 'Senior',
      caption: 'Etapa senior · sabiduría con gafas de cuidado',
      tip: 'Chequeo preventivo con exámenes de laboratorio recomendado para cuidar riñones, corazón y articulaciones.',
      wa: `Hola Clínica Tolwaka, tengo un ${sp} senior de ${years} años y me gustaría consultar por un chequeo con laboratorio.`,
    };
  }

  function renderAgePet() {
    petMount.innerHTML =
      species === 'gato'
        ? createCatSVG({ tag: species === 'gato' ? 'Mora' : 'Pancho', size: 220 })
        : createDogSVG({ tag: 'Pancho', size: 220 });
  }

  function updateCalculator(animateNum = true) {
    const years = parseInt(slider.value, 10);
    yearsReadout.textContent = years === 0 ? 'Menos de 1 año' : years === 1 ? '1 año' : `${years} años`;

    const targetHuman = calcHumanAge(species, years);
    const info = getStageInfo(species, years);

    if (animateNum && window.gsap && !reducedMotion) {
      const obj = { val: currentDisplayed };
      window.gsap.to(obj, {
        val: targetHuman,
        duration: 0.4,
        ease: 'power2.out',
        onUpdate: () => {
          humanVal.textContent = String(Math.round(obj.val));
        },
        onComplete: () => {
          currentDisplayed = targetHuman;
        },
      });
    } else {
      humanVal.textContent = String(targetHuman);
      currentDisplayed = targetHuman;
    }

    stageBadge.textContent = info.stage;
    stageBadge.dataset.stage = info.stage;
    careTip.textContent = info.tip;
    captionEl.textContent = info.caption;
    ageWaCta.href = buildWaUrl(info.wa);

    const svg = petMount.querySelector('.pet-svg');
    if (svg) {
      svg.classList.toggle('is-puppy', info.stage === 'Cachorro');
      svg.classList.toggle('is-senior', info.stage === 'Senior');
    }
  }

  document.querySelectorAll('[data-age-species]').forEach((btn) => {
    btn.addEventListener('click', () => {
      species = btn.dataset.ageSpecies;
      document.querySelectorAll('[data-age-species]').forEach((b) => {
        const active = b === btn;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-pressed', String(active));
      });
      renderAgePet();
      updateCalculator(true);
    });
  });

  slider.addEventListener('input', () => updateCalculator(true));
  renderAgePet();
  updateCalculator(false);
}

/* ---------- 8. Pre-visit Checklist & Bone Progress ---------- */
function initVisitChecklist() {
  const list = document.getElementById('visit-checklist');
  const countEl = document.getElementById('checklist-count');
  const boneRect = document.getElementById('bone-fill-rect');
  const celebWrap = document.getElementById('checklist-celebration');
  const celebPill = document.getElementById('celebration-pill');
  const burstLayer = document.getElementById('checklist-burst');
  const dogWrap = document.getElementById('checklist-dog-wrap');
  if (!list) return;

  const boxes = Array.from(list.querySelectorAll('input[type="checkbox"]'));
  let wasComplete = false;

  const update = () => {
    const checked = boxes.filter((b) => b.checked).length;
    const total = boxes.length;
    const ratio = checked / total;

    if (countEl) countEl.textContent = `${checked} / ${total} listos`;
    if (boneRect) boneRect.setAttribute('width', String(Math.round(ratio * 320)));

    const done = checked === total;
    if (celebWrap) celebWrap.classList.toggle('is-complete', done);
    if (celebPill) {
      celebPill.textContent = done
        ? '¡100% listos! Pancho los espera en Av. O\'Higgins 407 🐾'
        : `Te faltan ${total - checked} ${total - checked === 1 ? 'punto' : 'puntos'} para estar 100% listo`;
    }

    if (done && !wasComplete) {
      spawnBurst(burstLayer, 'hearts', 9);
      if (dogWrap && window.gsap && !reducedMotion) {
        window.gsap.fromTo(
          dogWrap,
          { y: 0 },
          { y: -18, duration: 0.25, yoyo: true, repeat: 3, ease: 'power2.out' }
        );
      }
    }
    wasComplete = done;
  };

  boxes.forEach((b) => b.addEventListener('change', update));
  update();
}

/* ---------- 9. GSAP Scroll Animations, Marquee Velocity & Stars ---------- */
function initAnimations() {
  const gsap = window.gsap;
  const ScrollTrigger = window.ScrollTrigger;

  if (gsap && ScrollTrigger) {
    gsap.registerPlugin(ScrollTrigger);
  }

  // Smooth scroll with Lenis on fine-pointer desktop only
  if (!reducedMotion && finePointer && window.Lenis && gsap && ScrollTrigger) {
    const lenis = new window.Lenis({
      duration: 1.0,
      smoothWheel: true,
    });
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add((time) => lenis.raf(time * 1000));
    gsap.ticker.lagSmoothing(0);
  }

  // Stars fill on viewport entry
  const starsRow = document.getElementById('google-stars');
  if (starsRow) {
    const stars = Array.from(starsRow.querySelectorAll('.g-star'));
    if (reducedMotion) {
      stars.forEach((s) => s.classList.add('is-filled'));
    } else {
      const io = new IntersectionObserver(
        (entries, obs) => {
          if (!entries[0]?.isIntersecting) return;
          obs.disconnect();
          stars.forEach((s, i) => window.setTimeout(() => s.classList.add('is-filled'), i * 110));
        },
        { threshold: 0.45 }
      );
      io.observe(starsRow);
    }
  }

  if (!gsap || !ScrollTrigger || reducedMotion) return;

  // Hero word reveal + drawn underline
  const words = document.querySelectorAll('#hero-title .word');
  const fadeEls = document.querySelectorAll('[data-hero-fade]');
  const underline = document.querySelector('.underline-path');

  const tl = gsap.timeline();
  tl.from(words, {
    y: 36,
    opacity: 0,
    rotation: -2,
    duration: 0.72,
    stagger: 0.075,
    ease: 'back.out(1.4)',
  })
    .to(
      underline,
      {
        strokeDashoffset: 0,
        duration: 0.75,
        ease: 'power3.out',
      },
      '-=0.35'
    )
    .from(
      fadeEls,
      {
        y: 18,
        opacity: 0,
        duration: 0.6,
        stagger: 0.08,
        ease: 'power3.out',
      },
      '-=0.45'
    );

  // Marquee reactive to scroll velocity & direction
  const marqueeTrack = document.getElementById('marquee-track');
  if (marqueeTrack) {
    const marqueeTween = gsap.to(marqueeTrack, {
      xPercent: -50,
      duration: 24,
      ease: 'none',
      repeat: -1,
    });

    ScrollTrigger.create({
      onUpdate: (self) => {
        const vel = gsap.utils.clamp(-4, 4, self.getVelocity() / 420);
        const dir = self.direction === -1 ? -1 : 1;
        gsap.to(marqueeTween, {
          timeScale: dir * (1 + Math.abs(vel)),
          duration: 0.35,
          overwrite: true,
          onComplete: () => {
            gsap.to(marqueeTween, { timeScale: dir, duration: 0.8 });
          },
        });
      },
    });
  }

  // Services sticker launch entrance
  const svcCards = document.querySelectorAll('.service-card');
  if (svcCards.length) {
    gsap.from(svcCards, {
      y: 36,
      opacity: 0,
      rotation: (i) => (i % 2 === 0 ? -3 : 3),
      duration: 0.65,
      stagger: 0.08,
      ease: 'back.out(1.3)',
      clearProps: 'transform',
      scrollTrigger: {
        trigger: '#services-grid',
        start: 'top 84%',
        once: true,
      },
    });
  }

  // Vaccines horizontal rail scrub
  const vaxRail = document.getElementById('vax-rail-fill');
  const vaxWrap = document.getElementById('vax-timeline-wrap');
  if (vaxRail && vaxWrap) {
    gsap.fromTo(
      vaxRail,
      { scaleX: 0.12 },
      {
        scaleX: 1,
        ease: 'none',
        scrollTrigger: {
          trigger: vaxWrap,
          start: 'top 80%',
          end: 'bottom 55%',
          scrub: true,
        },
      }
    );
  }

  // Generic section reveals
  document.querySelectorAll('[data-reveal]').forEach((el) => {
    gsap.from(el, {
      y: 26,
      opacity: 0,
      duration: 0.72,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: el,
        start: 'top 88%',
        once: true,
      },
    });
  });
}

/* ---------- Boot ---------- */
document.addEventListener('DOMContentLoaded', () => {
  mountPetPlaceholders();
  mountDecorativeProps();
  updateLiveStatus();
  window.setInterval(updateLiveStatus, 60000);
  initHeaderAndDrawer();
  initServices();
  initAppointmentBuilder();
  initVaccinesAndAgeCalc();
  initVisitChecklist();
  initPetInteractions();
  initAnimations();
});
