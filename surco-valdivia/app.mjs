// SURCO Austro 04 — Application Controller integrating 3DWEB skill modules + Universal WebGL PBR viewer
import { mountParkaViewer, FINISHES, FINISH_ORDER, PART_SPECS, STEPS } from './parka-gl.mjs';
import { stepScene } from './assets/3dweb/step-scene.mjs';
import {
  scrollHeader,
  rubberSegment,
  beforeAfter,
  accordionGallery,
  spotlightGrid,
  inViewPause,
  localBag,
  dialogLightDismiss,
  foldSend,
  tearTicket,
  stickyDock,
} from './assets/3dweb/ui-kit.mjs';

const formatClp = (amount) => `$${Math.round(Number(amount) || 0).toLocaleString('es-CL')} CLP`;
const formatClpFromCents = (cents) => formatClp(Math.round((Number(cents) || 0) / 100));

const state = {
  finish: 'obsidiana',
  size: 'M',
  explode: false,
  spin: false,
  activePart: null,
  warrantyCode: '',
};

const els = {
  scrollProgress: document.getElementById('scroll-progress'),
  header: document.getElementById('site-header'),
  heroPhoto: document.getElementById('hero-photo'),
  heroPhotoCode: document.getElementById('hero-photo-code'),
  heroPhotoRoll: document.getElementById('hero-photo-roll'),
  heroPrice: document.getElementById('hero-price'),
  heroStock: document.getElementById('hero-stock'),
  finishReadout: document.getElementById('finish-readout'),
  finishSegment: document.getElementById('finish-segment'),
  sizeReadout: document.getElementById('size-readout'),
  sizeButtons: [...document.querySelectorAll('[data-size]')],
  labSwatchButtons: [...document.querySelectorAll('[data-lab-finish]')],
  addToBagBtn: document.getElementById('add-to-bag-btn'),
  dock: document.getElementById('sticky-dock'),
  dockTitle: document.getElementById('dock-title'),
  dockPrice: document.getElementById('dock-price'),
  dockAddBtn: document.getElementById('dock-add-btn'),
  stageFrame: document.getElementById('stage-frame'),
  canvas: document.getElementById('parka-canvas'),
  anchorLayer: document.getElementById('anchor-layer'),
  anchorPins: [...document.querySelectorAll('.anchor-pin')],
  stageTools: document.getElementById('stage-tools'),
  stageFallback: document.getElementById('stage-fallback'),
  fallbackShell: document.getElementById('fallback-shell-fill'),
  fallbackTrim: document.getElementById('fallback-trim-fill'),
  stageStatus: document.getElementById('stage-status'),
  stageSizeBadge: document.getElementById('stage-size-badge'),
  stagePerf: document.getElementById('stage-perf-readout'),
  stageCaptionTitle: document.getElementById('stage-caption-title'),
  stageCaptionBody: document.getElementById('stage-caption-body'),
  explodeBtn: document.getElementById('explode-btn'),
  spinBtn: document.getElementById('spin-btn'),
  resetViewBtn: document.getElementById('reset-view-btn'),
  stepRoot: document.getElementById('step-scene-root'),
  stepKicker: document.getElementById('step-kicker'),
  stepPanel: document.getElementById('step-panel'),
  stepHeading: document.getElementById('step-heading'),
  stepCopy: document.getElementById('step-copy'),
  baStage: document.getElementById('ba-stage'),
  baRange: document.getElementById('ba-range'),
  baReadout: document.getElementById('ba-readout'),
  lookbook: document.getElementById('lookbook-gallery'),
  dossierDeck: document.getElementById('dossier-deck'),
  dossierCards: [...document.querySelectorAll('[data-spotlight]')],
  fitHeight: document.getElementById('fit-height'),
  fitChest: document.getElementById('fit-chest'),
  fitLayering: document.getElementById('fit-layering'),
  fitRecTitle: document.getElementById('fit-rec-title'),
  fitRecNote: document.getElementById('fit-rec-note'),
  applyFitBtn: document.getElementById('apply-fit-btn'),
  sizeRows: [...document.querySelectorAll('[data-size-row]')],
  warrantyTicket: document.getElementById('warranty-ticket'),
  ticketStatus: document.getElementById('ticket-status'),
  ticketSerial: document.getElementById('ticket-serial'),
  openBagBtn: document.getElementById('open-bag-btn'),
  headerBagCount: document.getElementById('header-bag-count'),
  bagDialog: document.getElementById('bag-dialog'),
  closeBagBtn: document.getElementById('close-bag-btn'),
  bagItems: document.getElementById('bag-items'),
  bagTotal: document.getElementById('bag-total'),
  bagUndoBanner: document.getElementById('bag-undo-banner'),
  bagUndoBtn: document.getElementById('bag-undo-btn'),
  exportBagBtn: document.getElementById('export-bag-btn'),
  reserveBagBtn: document.getElementById('reserve-bag-btn'),
  announcer: document.getElementById('live-announcer'),
};

function announce(msg) {
  if (!els.announcer) return;
  els.announcer.textContent = '';
  requestAnimationFrame(() => { els.announcer.textContent = msg; });
}

// 1. Hairline top scroll progress bar
function syncScrollProgress() {
  if (!els.scrollProgress) return;
  const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
  const ratio = Math.max(0, Math.min(1, window.scrollY / maxScroll));
  els.scrollProgress.style.setProperty('--scroll-progress', ratio.toFixed(4));
}
window.addEventListener('scroll', syncScrollProgress, { passive: true });
window.addEventListener('resize', syncScrollProgress, { passive: true });
syncScrollProgress();

// 2. Progressive scroll header with live light <-> dark section inversion
if (els.header) {
  scrollHeader(els.header, {
    offset: 24,
    themeSections: 'main [data-header-theme]',
  });
}

// 3. Safe-area sticky dock (never overlaps hero, 3D anatomy lab, fit CTA, or footer)
if (els.dock) {
  stickyDock(els.dock, {
    hideNear: ['#top', '#laboratorio-3d', '#fit-result', '#site-footer'],
    threshold: 0.02,
  });
}

// 4. Universal WebGL 1 + WebGL 2 PBR Parka Viewer + SVG Fallback
let viewer = null;

function enableFallback(reason = 'no-webgl') {
  if (els.canvas) els.canvas.hidden = true;
  if (els.anchorLayer) els.anchorLayer.hidden = true;
  if (els.stageTools) els.stageTools.hidden = true;
  if (els.stageFallback) els.stageFallback.hidden = false;
  const f = FINISHES[state.finish];
  if (els.stageStatus) els.stageStatus.textContent = `${f.code} · Plano 2D`;
  if (els.stagePerf) {
    els.stagePerf.textContent = reason === 'context-lost'
      ? 'Contexto 3D pausado · Vista técnica 2D activa'
      : 'Sin WebGL · Plano técnico frontal activo';
  }
}

if (els.canvas && els.stageFrame) {
  viewer = mountParkaViewer(els.canvas, els.stageFrame, {
    finish: state.finish,
    size: state.size,
    anchorEls: els.anchorPins,
    onReady({ glVersion, drawCalls, triangles }) {
      const f = FINISHES[state.finish];
      if (els.stageStatus) els.stageStatus.textContent = `${f.code} · 3L · WebGL ${glVersion}`;
      if (els.stagePerf) els.stagePerf.textContent = `${drawCalls} draw calls · ${triangles.toLocaleString('es-CL')} triángulos · PBR`;
    },
    onFallback(reason) {
      enableFallback(reason);
    },
  });
}

// Pause 3D loop cleanly when off-screen / hidden tab, resume on visibility
let pauseGuard = null;
if (viewer && els.stageFrame) {
  pauseGuard = inViewPause(els.stageFrame, (visible) => {
    viewer.setPaused(!visible);
  }, { threshold: 0.02 });
}

// 5. Step-guided 3D anatomy tour (stepScene from 3dweb skill)
let sceneCtrl = null;
let lastStepIndex = 0;

function replayStepPanelAnimation() {
  if (!els.stepPanel) return;
  els.stepPanel.style.animation = 'none';
  void els.stepPanel.offsetWidth;
  els.stepPanel.style.animation = '';
}

function updateCaption(title, body) {
  if (els.stageCaptionTitle) els.stageCaptionTitle.textContent = title;
  if (els.stageCaptionBody) els.stageCaptionBody.textContent = body;
}

function setActivePartPin(partId) {
  state.activePart = partId || null;
  for (const pin of els.anchorPins) {
    pin.setAttribute('aria-pressed', pin.dataset.part === state.activePart ? 'true' : 'false');
  }
  viewer?.setHighlight(state.activePart);
}

sceneCtrl = stepScene(
  STEPS,
  ({ index, step, pose, focus }) => {
    if (viewer) {
      viewer.setPaused(false);
      if (focus && PART_SPECS[focus]) {
        const p = PART_SPECS[focus].pose;
        viewer.setPose(p, false);
      } else {
        viewer.setPose(
          {
            az: pose.az,
            el: pose.el,
            zoom: pose.zoom,
            target: pose.target,
            explode: state.explode ? Math.max(pose.explode, 0.92) : pose.explode,
          },
          false,
        );
      }
    }
    if (index !== lastStepIndex && !focus) {
      lastStepIndex = index;
      replayStepPanelAnimation();
    }
    if (els.stepKicker) els.stepKicker.textContent = step.kicker;
    if (els.stepHeading) els.stepHeading.textContent = step.heading;
    if (els.stepCopy) els.stepCopy.textContent = step.copy;
    if (!focus) {
      updateCaption(step.captionTitle, step.captionBody);
    }
  },
  { initial: 0, duration: 0.72 },
);

if (els.stepRoot) {
  sceneCtrl.bind(els.stepRoot, {
    formatStatus: (i, n) => `Paso ${i + 1} de ${n}`,
    onChange({ step }) {
      setActivePartPin(null);
      if (step.id === 'membrana') {
        state.explode = true;
        els.explodeBtn?.setAttribute('aria-pressed', 'true');
      } else if (state.explode) {
        state.explode = false;
        els.explodeBtn?.setAttribute('aria-pressed', 'false');
      }
      viewer?.setPaused(false);
    },
  });
}

// 3D Stage Controls: Despiece 3L, Girar, Vista inicial, and 5 projected pins
els.explodeBtn?.addEventListener('click', () => {
  state.explode = !state.explode;
  els.explodeBtn.setAttribute('aria-pressed', state.explode ? 'true' : 'false');
  viewer?.setPaused(false);
  const cur = sceneCtrl.current().step;
  viewer?.setPose({ explode: state.explode ? 0.94 : cur.explode }, false);
  announce(state.explode ? 'Despiece de membrana 3L activado' : 'Vista cerrada de la parka restaurada');
});

els.spinBtn?.addEventListener('click', () => {
  state.spin = !state.spin;
  els.spinBtn.setAttribute('aria-pressed', state.spin ? 'true' : 'false');
  viewer?.setPaused(false);
  viewer?.setSpin(state.spin);
  announce(state.spin ? 'Rotación continua activada' : 'Rotación continua detenida');
});

els.resetViewBtn?.addEventListener('click', () => {
  state.explode = false;
  state.spin = false;
  els.explodeBtn?.setAttribute('aria-pressed', 'false');
  els.spinBtn?.setAttribute('aria-pressed', 'false');
  setActivePartPin(null);
  viewer?.setPaused(false);
  viewer?.setSpin(false);
  sceneCtrl.go(0);
  viewer?.setPose(STEPS[0], false);
  updateCaption(STEPS[0].captionTitle, STEPS[0].captionBody);
  announce('Vista inicial restablecida');
});

function focusPart(partId, scrollIntoLab = false) {
  const spec = PART_SPECS[partId];
  if (!spec) return;
  if (scrollIntoLab && els.stageFrame) {
    const lab = document.getElementById('laboratorio-3d');
    lab?.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' });
  }
  setActivePartPin(partId);
  viewer?.setPaused(false);
  viewer?.setPose(spec.pose, false);
  updateCaption(spec.title, spec.summary);
  announce(`Inspeccionando ${spec.title}`);
}

for (const pin of els.anchorPins) {
  pin.addEventListener('click', () => {
    const id = pin.dataset.part;
    if (state.activePart === id) {
      setActivePartPin(null);
      const cur = sceneCtrl.current().step;
      viewer?.setPose(cur, false);
      updateCaption(cur.captionTitle, cur.captionBody);
    } else {
      focusPart(id, false);
    }
  });
}

// Hero campaign hotspots jump straight into the dark 3D Anatomy Lab
for (const btn of document.querySelectorAll('[data-jump-part]')) {
  btn.addEventListener('click', () => {
    focusPart(btn.dataset.jumpPart, true);
  });
}

// 6. Colorway synchronization (Hero photo + Rubber Segment + Dark Lab Swatches + 3D Viewer + SVG + Dock)
let finishSegCtrl = null;

function applyFinish(finishId, { fromSegment = false } = {}) {
  const f = FINISHES[finishId];
  if (!f) return;
  state.finish = finishId;

  if (els.heroPhoto) {
    els.heroPhoto.src = f.photo;
    els.heroPhoto.alt = f.photoAlt;
  }
  if (els.heroPhotoCode) els.heroPhotoCode.textContent = `${f.code} · ${f.name}`;
  if (els.heroPhotoRoll) els.heroPhotoRoll.textContent = f.roll;
  if (els.heroPrice) els.heroPrice.textContent = formatClp(f.priceClp);
  if (els.heroStock) els.heroStock.textContent = `${f.name} · ${f.stock} unid. en lote`;
  if (els.finishReadout) els.finishReadout.textContent = `${f.code} · ${f.name}`;

  for (const btn of els.labSwatchButtons) {
    btn.setAttribute('aria-pressed', btn.dataset.labFinish === finishId ? 'true' : 'false');
  }

  if (!fromSegment && finishSegCtrl) {
    const idx = FINISH_ORDER.indexOf(finishId);
    if (idx >= 0 && finishSegCtrl.state().index !== idx) {
      finishSegCtrl.select(idx, false);
    }
  }

  if (els.fallbackShell) els.fallbackShell.setAttribute('fill', f.hex);
  if (els.fallbackTrim) els.fallbackTrim.setAttribute('fill', f.trimHex);

  if (viewer) {
    viewer.setPaused(false);
    viewer.setFinish(finishId);
  }
  if (els.stageStatus) {
    const suffix = viewer ? (els.stageStatus.textContent.includes('WebGL 1') ? 'WebGL 1' : 'WebGL 2') : 'Plano 2D';
    els.stageStatus.textContent = `${f.code} · 3L · ${suffix}`;
  }

  syncDockSummary();
}

if (els.finishSegment) {
  finishSegCtrl = rubberSegment(els.finishSegment, {
    initial: 0,
    onChange({ index }) {
      const next = FINISH_ORDER[index];
      if (next && next !== state.finish) {
        applyFinish(next, { fromSegment: true });
        announce(`Color cambiado a ${FINISHES[next].name}`);
      }
    },
  });
}

for (const btn of els.labSwatchButtons) {
  btn.addEventListener('click', () => {
    const next = btn.dataset.labFinish;
    if (next && FINISHES[next]) {
      applyFinish(next);
      announce(`Color 3D cambiado a ${FINISHES[next].name}`);
    }
  });
}

// 7. Size selector + size table highlight
function applySize(nextSize) {
  const clean = String(nextSize || 'M').toUpperCase();
  state.size = clean;
  if (els.sizeReadout) els.sizeReadout.textContent = clean;
  if (els.stageSizeBadge) els.stageSizeBadge.textContent = `Talla ${clean}`;
  for (const btn of els.sizeButtons) {
    btn.setAttribute('aria-pressed', btn.dataset.size === clean ? 'true' : 'false');
  }
  for (const row of els.sizeRows) {
    row.style.background = row.dataset.sizeRow === clean ? 'color-mix(in srgb, var(--craft-accent) 9%, transparent)' : '';
  }
  viewer?.setSize(clean);
  syncDockSummary();
}

for (const btn of els.sizeButtons) {
  btn.addEventListener('click', () => {
    applySize(btn.dataset.size);
    announce(`Talla ${btn.dataset.size} seleccionada`);
  });
}

function syncDockSummary() {
  const f = FINISHES[state.finish];
  if (els.dockTitle) els.dockTitle.textContent = `Austro 04 · ${f.shortName} · ${state.size}`;
  if (els.dockPrice) els.dockPrice.textContent = formatClp(f.priceClp);
}

// 8. Real Macro Photography Before/After Comparator (ui-kit beforeAfter + synced precision range)
if (els.baStage) {
  const updateBaReadout = (pos) => {
    const leftPct = Math.round(pos);
    const rightPct = 100 - leftPct;
    if (els.baRange && Number(els.baRange.value) !== leftPct) {
      els.baRange.value = String(leftPct);
    }
    if (els.baReadout) {
      els.baReadout.textContent = `${leftPct}% DWR / ${rightPct}% 3L`;
    }
  };
  const baCtrl = beforeAfter(els.baStage, {
    initial: 54,
    step: 6,
    onChange({ pos }) {
      updateBaReadout(pos);
    },
  });
  els.baRange?.addEventListener('input', (e) => {
    baCtrl.set(Number(e.target.value));
  });
  updateBaReadout(54);
}

// 9. Editorial Lookbook Accordion Gallery (4 real Leica photographs)
if (els.lookbook) {
  accordionGallery(els.lookbook, {
    initial: 0,
    expandRatio: 0.54,
    tilt: 5,
    trigger: 'hover',
  });
}

// 10. Fanned Material Dossier + Pointer Spotlight Grid
if (els.dossierDeck && els.dossierCards.length) {
  const spot = spotlightGrid(els.dossierCards, { proximity: 110 });
  spot.bind(els.dossierDeck);
}

// 11. Fit & Layering Calculator
let recommendedSize = 'M';
const FIT_NOTES = {
  XS: 'Calce contenido para hombros estrechos; largo espalda 76 cm.',
  S: 'Ajuste ágil para uso urbano y capas livianas; largo espalda 78,5 cm.',
  M: 'Holgura limpia para polar medio; largo espalda 81 cm.',
  L: 'Espacio cómodo para capas térmicas o chaqueta ligera; largo espalda 83,5 cm.',
  XL: 'Volumen generoso para capas de invierno austral; largo espalda 86 cm.',
};

function computeFit() {
  const h = Number(els.fitHeight?.value) || 176;
  const c = Number(els.fitChest?.value) || 98;
  const layer = Number(els.fitLayering?.value) || 0;
  let score = 0;
  if (h >= 186 || c >= 108) score = 4;
  else if (h >= 179 || c >= 101) score = 3;
  else if (h >= 171 || c >= 94) score = 2;
  else if (h >= 163 || c >= 88) score = 1;
  else score = 0;
  if (layer === 2 && score < 4) score += 1;
  const sizes = ['XS', 'S', 'M', 'L', 'XL'];
  recommendedSize = sizes[Math.max(0, Math.min(4, score))];
  if (els.fitRecTitle) els.fitRecTitle.textContent = `Talla recomendada: ${recommendedSize}`;
  if (els.fitRecNote) els.fitRecNote.textContent = FIT_NOTES[recommendedSize];
  if (els.applyFitBtn) {
    els.applyFitBtn.textContent = `Usar talla ${recommendedSize}`;
    els.applyFitBtn.setAttribute('aria-label', `Aplicar talla recomendada ${recommendedSize} al configurador principal`);
  }
}

els.fitHeight?.addEventListener('input', computeFit);
els.fitChest?.addEventListener('input', computeFit);
els.fitLayering?.addEventListener('change', computeFit);
els.applyFitBtn?.addEventListener('click', () => {
  applySize(recommendedSize);
  announce(`Talla recomendada ${recommendedSize} aplicada`);
});
computeFit();

// 12. Tearable Lifetime Valdivia Workshop Repair Pass (ui-kit tearTicket)
if (els.warrantyTicket) {
  tearTicket(els.warrantyTicket, {
    threshold: 0.7,
    pullDistance: 130,
    onTear() {
      const code = `VAL-L04-${FINISHES[state.finish].code.slice(0, 2)}087`;
      state.warrantyCode = code;
      if (els.ticketSerial) els.ticketSerial.textContent = `ACTIVO · ${code}`;
      if (els.ticketStatus) {
        els.ticketStatus.textContent = 'Pase registrado para tu reserva actual. Se incluirá automáticamente al exportar tu resumen.';
      }
      announce(`Pase de reparación vitalicia activado con código ${code}`);
    },
  });
}

// 13. Local Bag Drawer + dialogLightDismiss + foldSend + .txt Export
const bag = localBag({
  key: 'surco-austro-04-bag-v3',
  onChange: renderBag,
});

function renderBag(snap = bag.snapshot()) {
  if (els.headerBagCount) els.headerBagCount.textContent = String(snap.count);
  if (els.bagTotal) els.bagTotal.textContent = formatClpFromCents(snap.totalCents);
  if (els.bagUndoBanner) els.bagUndoBanner.hidden = !snap.canUndo;

  if (!els.bagItems) return;
  if (!snap.items.length) {
    els.bagItems.innerHTML = '<p class="bag-empty">Tu bolsa está vacía. Selecciona un color de lote y talla para agregar la Parka Austro 04.</p>';
    return;
  }

  els.bagItems.innerHTML = '';
  for (const item of snap.items) {
    const row = document.createElement('div');
    row.className = 'bag-item';
    row.innerHTML = `
      <div>
        <p class="bag-item-title">${item.name}</p>
        <p class="bag-item-meta">${item.variant} · ${formatClpFromCents(item.priceCents * item.qty)}</p>
      </div>
      <div class="bag-qty-row">
        <button type="button" class="qty-btn" data-bag-dec aria-label="Disminuir cantidad de ${item.variant}">−</button>
        <span data-craft-num style="min-width: 24px; text-align: center;">${item.qty}</span>
        <button type="button" class="qty-btn" data-bag-inc aria-label="Aumentar cantidad de ${item.variant}">+</button>
      </div>
    `;
    row.querySelector('[data-bag-dec]')?.addEventListener('click', () => {
      bag.setQty(item, item.qty - 1);
    });
    row.querySelector('[data-bag-inc]')?.addEventListener('click', () => {
      bag.setQty(item, item.qty + 1);
    });
    els.bagItems.appendChild(row);
  }
}

function addCurrentSelectionToBag() {
  const f = FINISHES[state.finish];
  bag.add({
    id: `austro-04-${f.id}`,
    name: 'Parka Austro 04 · 3L',
    variant: `${f.name} · Talla ${state.size}`,
    priceCents: f.priceClp * 100,
  }, 1);
  if (els.bagDialog && !els.bagDialog.open) {
    els.bagDialog.showModal();
  }
  announce(`Parka Austro 04 ${f.name} talla ${state.size} agregada a la bolsa`);
}

els.addToBagBtn?.addEventListener('click', addCurrentSelectionToBag);
els.dockAddBtn?.addEventListener('click', addCurrentSelectionToBag);
els.openBagBtn?.addEventListener('click', () => {
  if (els.bagDialog && !els.bagDialog.open) els.bagDialog.showModal();
});
els.closeBagBtn?.addEventListener('click', () => {
  els.bagDialog?.close();
});
els.bagUndoBtn?.addEventListener('click', () => {
  bag.undo();
});

if (els.bagDialog) {
  dialogLightDismiss(els.bagDialog);
}

els.exportBagBtn?.addEventListener('click', () => {
  const noteParts = ['Taller Isla Teja, Valdivia · Reserva referencial de demostración (sin cobro).'];
  if (state.warrantyCode) noteParts.push(`Pase de reparación vitalicia activado: ${state.warrantyCode}`);
  const txt = bag.toText({
    title: 'SURCO · Parka Austro 04 — Resumen de reserva',
    note: noteParts.join('\n'),
    formatPrice: formatClpFromCents,
  });
  const blob = new Blob([txt], { type: 'text/plain;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'surco-austro-04-reserva.txt';
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
  announce('Resumen de reserva descargado en texto plano');
});

if (els.reserveBagBtn) {
  foldSend(
    els.reserveBagBtn,
    async () => {
      await new Promise((r) => setTimeout(r, 420));
      if (!bag.count()) addCurrentSelectionToBag();
    },
    {
      resetMs: 2200,
      labels: {
        idle: 'Confirmar reserva demo',
        pending: 'Preparando orden…',
        success: 'Reserva demo lista',
        error: 'Reintentar',
      },
    },
  );
}

// Initial state hydration
applyFinish(state.finish);
applySize(state.size);
renderBag();
