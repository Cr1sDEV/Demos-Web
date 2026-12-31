import { screens } from './pantallas.js?v=6';

// Corte de línea, tamaño óptico y luz ambiente de cada portada.
const art = {
  'vina-san-serafin': ['Viña San', 'Serafín', 9, '#bc652f'],
  'agm-muebles': ['A&GM', 'Muebles', 9, '#cb7136'],
  'mar-y-tierra': ['Mar y', 'Tierra', 10, '#d3643d'],
  'domos-munaq': ['Domos', 'MunaQ', 10, '#be783b'],
  'el-guaton-lizana': ['El Guatón', 'Lizana', 9, '#c77838'],
  'house-fitness': ['House', 'Fitness', 10, '#e34c1b'],
  millahue: ['Sociedad', 'Millahue', 9.5, '#97ad60'],
  'anago-izakaya': ['Anago', 'Izakaya', 10, '#ab3723'],
  'aridos-maule': ['Áridos', 'Maule', 10, '#b67919'],
  'vina-lacre-rojo': ['Viña', 'Lacre Rojo', 9.5, '#8b3924'],
  'panaderia-venecia': ['Panadería', 'Venecia', 9.5, '#b3541f'],
  'farmacia-gaete': ['Farmacia', 'Gaete', 9.5, '#358b77'],
  'fuego-rosa': ['Fuego', 'Rosa', 10, '#b84862'],
  'panaderia-barcelona': ['Panadería', 'Barcelona', 9, '#b2602e'],
  'panaderia-freire': ['Panadería', 'Freire', 9.5, '#ba7525'],
  'detalles-y-delicias': ['Detalles', 'y Delicias', 9, '#aa463c'],
  'espacio-alma-curico': ['Espacio', 'Alma', 10, '#b1997f'],
  'veterinaria-tolwaka': ['Veterinaria', 'Tolwaka', 9, '#977867'],
  'almendra-san-javier': ['Bazar', 'Almendra', 9, '#8a699f'],
};
const number = (n) => String(n).padStart(2, '0');
const clamp = (n, max = 1) => Math.max(-max, Math.min(max, n));
const smooth = (t) => t * t * (3 - 2 * t);
const ease = (t) => 1 - (1 - t) ** 4;

// La demo consume esta imagen una sola vez si no hay transición entre documentos.
export function rememberEntry(href, image) {
  try {
    sessionStorage.setItem(
      'cr1s-entry',
      JSON.stringify({ time: Date.now(), path: new URL(href).pathname, image, gallery: location.href }),
    );
  } catch {
    // La navegación también funciona sin almacenamiento.
  }
}

export function createRoom(demos) {
  const room = document.querySelector('.room');
  const get = (sel) => room.querySelector(sel);
  const stage = get('.stage'),
    canvas = get('canvas'),
    feature = get('.feature');
  const lettering = get('.lettering'),
    film = get('.film'),
    poster = get('.poster');
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const count = demos.length;
  film.style.setProperty('--columns', Math.ceil(count / 2));
  const restored =
    performance.getEntriesByType('navigation')[0]?.type === 'back_forward' ||
    performance.navigation?.type === 2;
  const initial = restored
    ? Math.max(
        0,
        demos.findIndex((d) => d.id === history.state?.demo),
      )
    : 0;
  const wrap = (n) => ((n % count) + count) % count;
  const images = demos.map((demo, i) => {
    const btn = document.createElement('button');
    btn.setAttribute('aria-label', 'Mostrar ' + demo.title);
    const img = new Image();
    img.alt = '';
    img.dataset.focus = { 'vina-san-serafin': 0.31, 'agm-muebles': 0.3, 'mar-y-tierra': 0.31, 'domos-munaq': 0.31, 'el-guaton-lizana': 0.24, 'house-fitness': 0.26, millahue: 0.21, 'anago-izakaya': 0.23, 'aridos-maule': 0.33, 'vina-lacre-rojo': 0.253, 'veterinaria-tolwaka': 0.33, 'panaderia-venecia': -0.09 }[demo.id] || 0;
    img.draggable = false;
    img.fetchPriority = i === initial ? 'high' : 'low';
    img.src = demo.id === 'almendra-san-javier' ? './almendra-san-javier/assets/hero-room.webp' : demo.image;
    img.addEventListener('load', wake);
    img.addEventListener('error', wake);
    btn.append(img);
    btn.onclick = () => move(target + wrap(i - target + Math.floor(count / 2)) - Math.floor(count / 2));
    film.append(btn);
    return img;
  });
  get('.index span').textContent = number(count);
  let current = -1;
  // La ubicación, las dos líneas y el botón entran con un pequeño desfase.
  const lines = [get('.location'), get('.name'), get('.enter')];
  const counter = get('.index strong');
  let reveals = [];
  function reveal(direction) {
    reveals.forEach((animation) => animation.cancel());
    reveals = [];
    if (!poster.animate) return;
    const parts = [lines[0], lines[1].firstElementChild, lines[1].lastElementChild, lines[2], counter];
    parts.forEach((part, index) => {
      const digit = part === counter;
      const shift = motion.matches ? 0 : digit ? direction * 9 : 14 + index * 4;
      reveals.push(
        part.animate(
          [
            { opacity: 0, transform: 'translateY(' + shift + 'px)' },
            { opacity: 1, transform: 'translateY(0)' },
          ],
          {
            duration: digit ? 320 : 530,
            delay: digit ? 0 : index * 52,
            easing: 'cubic-bezier(.18,.78,.22,1)',
            fill: 'backwards',
          },
        ),
      );
    });
  }
  function label(i, direction = 0) {
    if (i === current) return;
    current = i;
    const demo = demos[i];
    const [line, italic, size, tint] = art[demo.id] || [demo.title, '', 7, '#744831'];
    room.style.setProperty('--light', tint);
    counter.textContent = number(i + 1);
    const name = get('.name');
    const first = document.createElement('span');
    first.textContent = line;
    const em = document.createElement('em');
    em.textContent = italic;
    name.replaceChildren(first, ' ', em);
    name.style.setProperty('--size', size + 'cqw');
    get('.location').textContent = demo.city.split(',')[0];
    feature.href = demo.path;
    feature.setAttribute('aria-label', 'Abrir demo de ' + demo.title);
    poster.style.backgroundImage = 'url("' + images[i].src + '")';
    images.forEach((img, n) => img.parentElement.setAttribute('aria-current', n === i));
    if (direction) {
      reveal(direction);
      if (!renderer) {
        // Reiniciar también al invertir rápido el sentido o al perder WebGL.
        poster.classList.remove('changing');
        void poster.offsetWidth;
        poster.classList.add('changing');
      }
    }
  }
  let renderer;
  room.hidden = false;
  label(initial);
  function init() {
    try {
      renderer = screens(canvas, images);
    } catch (error) {
      console.warn('Vista 3D no disponible', error);
      renderer = null;
    }
  }
  init();
  let target = initial,
    position = initial,
    width,
    height,
    mouseX = 0,
    mouseY = 0,
    x = 0,
    y = 0;
  let travel = null,
    speed = 0,
    lastPosition = initial;
  let frame = 0,
    previous = 0,
    visible = false,
    drag = null,
    camera = null;
  const approachMs = 820;
  let navigateTimer, restoreTimer, prefetch, navigateFrame;
  let start = 0,
    entering = !motion.matches && !location.hash && !restored;
  room.classList.toggle('arriving', entering);

  // El carrusel arranca en todos los dispositivos y conserva la pausa manual al volver.
  const interval = 6000;
  const autoplay = get('.autoplay');
  let timer,
    inView = false,
    paused = restored && history.state?.galleryPaused === true;
  function schedule() {
    clearTimeout(timer);
    if (paused || !start || !inView || document.hidden || drag || camera || feature.matches(':focus-visible'))
      return;
    timer = setTimeout(() => move(target + 1, 1040), interval);
  }
  function setPaused(value) {
    paused = value;
    autoplay.title = paused ? 'Reanudar avance automático' : 'Pausar avance automático';
    autoplay.setAttribute('aria-label', autoplay.title);
    autoplay.querySelector('path').setAttribute('d', paused ? 'M7 5l11 7-11 7Z' : 'M8 5v14m8-14v14');
    lettering.setAttribute('aria-live', paused ? 'polite' : 'off');
    schedule();
  }
  setPaused(paused);
  autoplay.onclick = () => setPaused(!paused);
  feature.addEventListener('focus', schedule);
  feature.addEventListener('blur', schedule);
  room.addEventListener('wheel', schedule, { passive: true });
  function resize() {
    width = feature.offsetWidth;
    height = feature.offsetHeight;
    const center = camera ? stage.getBoundingClientRect().top + stage.offsetHeight / 2 : null;
    if (camera) camera.center = center;
    renderer?.resize(width, height, center);
    wake();
  }
  new ResizeObserver(resize).observe(feature);
  new ResizeObserver(resize).observe(stage);
  window.addEventListener('resize', resize);
  resize();
  canvas.addEventListener('webglcontextlost', (e) => {
    e.preventDefault();
    renderer = null;
    room.classList.remove('rendered');
    move(target);
  });
  canvas.addEventListener('webglcontextrestored', () => {
    init();
    resize();
  });
  new IntersectionObserver(
    ([entry]) => {
      visible = entry.isIntersecting;
      inView = entry.intersectionRatio >= 0.5;
      schedule();
      if (!visible) {
        entering = false;
        mouseX = mouseY = 0;
      }
      wake();
    },
    { threshold: [0, 0.5] },
  ).observe(room);
  document.addEventListener('visibilitychange', () => {
    schedule();
    wake();
  });
  motion.addEventListener?.('change', () => {
    if (motion.matches) {
      mouseX = mouseY = 0;
      reveals.forEach((animation) => animation.cancel());
    }
    wake();
  });
  function wake() {
    if (visible && !document.hidden && !frame) frame = requestAnimationFrame(render);
  }
  let preparing = false;
  function prepareNeighbors() {
    preparing = false;
    if (!renderer || !visible || document.hidden || entering || drag || camera || travel) return;
    if (renderer.prepare(target)) queuePreparation();
  }
  function queuePreparation() {
    if (preparing || !renderer) return;
    preparing = true;
    if (window.requestIdleCallback) window.requestIdleCallback(prepareNeighbors, { timeout: 500 });
    else setTimeout(prepareNeighbors, 55);
  }
  function move(n, duration = 840, releaseVelocity = 0) {
    if (camera) return;
    entering = false;
    target = n;
    schedule();
    const distance = Math.abs(n - position);
    if (!renderer || distance < 0.001) {
      travel = null;
      const direction = Math.sign(n - position);
      position = n;
      label(wrap(n), direction);
    } else {
      // Enlazar el giro con la velocidad del gesto o de la transición en curso.
      const velocity = travel?.velocity ?? releaseVelocity;
      const ms = duration * Math.min(1, 0.4 + distance) + Math.max(0, distance - 1) * 145;
      const slope = (velocity * ms) / (n - position);
      travel = {
        from: position,
        last: performance.now(),
        elapsed: 0,
        duration: ms,
        velocity,
        slope: Math.max(-0.5, Math.min(1.85, slope)),
      };
    }
    wake();
  }
  function render(now) {
    frame = 0;
    if (!visible || document.hidden) return;
    const dt = Math.max(0, Math.min(50, now - previous));
    previous = now;
    if (entering && !images[0].complete) return;
    if (camera?.returning) {
      // Esperar a la textura antes de iniciar el movimiento de la cámara.
      const cover = images[current];
      if (!cover.complete) return;
      if (!cover.naturalWidth) resetEntry();
      else if (camera.start === null) camera.start = Math.max(now, camera.notBefore);
    }
    room.classList.remove('arriving');
    if (!images[initial].naturalWidth) entering = false;
    if (!start) {
      start = now;
      if (motion.matches && !restored && !location.hash) {
        stage.animate?.([{ opacity: 0 }, { opacity: 1 }], { duration: 420, easing: 'ease-out' });
      } else if (entering) {
        reveal(1);
        if (!renderer)
          poster.animate?.(
            [
              { opacity: 0.1, transform: 'translate(-50%,-50%) scale(.88)' },
              { opacity: 1, transform: 'translate(-50%,-50%) scale(1)' },
            ],
            { duration: 850, easing: 'cubic-bezier(.16,.77,.26,1)' },
          );
      }
      schedule();
    }
    const entry = entering ? 1 - ease(Math.min(1, (now - start) / 1450)) : 0;
    if (entry === 0) entering = false;
    const still = !renderer;
    if (travel && !drag) {
      // Una tarea larga no debe saltarse un tramo entero de la animación.
      travel.elapsed += Math.max(0, Math.min(now - travel.last, 40));
      travel.last = now;
      const t = still ? 1 : Math.min(1, travel.elapsed / travel.duration);
      const progress = smooth(t) + t * (1 - t) ** 2 * (travel.slope + 1.1 * t);
      position = travel.from + (target - travel.from) * progress;
      travel.velocity = (position - lastPosition) / Math.max(1, dt);
      if (t === 1) {
        position = target;
        travel = null;
      }
    }
    x = still ? 0 : x + (mouseX - x) * (1 - Math.exp(-dt / 115));
    y = still ? 0 : y + (mouseY - y) * (1 - Math.exp(-dt / 115));
    const focus = Math.round(position),
      delta = position - focus;
    const step = position - lastPosition;
    lastPosition = position;
    const velocity = clamp((step * 340) / Math.max(dt, 1));
    speed = still ? 0 : speed + (velocity - speed) * (1 - Math.exp(-dt / 62));
    if (Math.abs(speed) < 0.001) speed = 0;
    // No presentar títulos fugaces al saltar varias miniaturas.
    const passing = travel && focus !== target && focus !== Math.round(travel.from);
    if (!passing) label(wrap(focus), Math.sign(step));
    // Un solo reloj para cámara, iluminación y controles, en ambos sentidos.
    const progress = camera ? Math.max(0, Math.min(1, (now - camera.start) / approachMs)) : 0;
    const phase = camera?.returning ? 1 - progress : progress;
    const zoom = smooth(phase);
    if (camera) {
      if (camera.returning && progress === 1) resetEntry();
      else room.style.setProperty('--settle', 1 - smooth(Math.min(1, phase / .55)));
    }
    if (!renderer && camera) {
      // Conservar el movimiento del encuadre incluso sin una textura WebGL.
      const center = camera.center;
      poster.style.width = width + (innerWidth - width) * zoom + 'px';
      poster.style.height = height + (innerHeight - height) * zoom + 'px';
      poster.style.top = center + (innerHeight / 2 - center) * zoom + 'px';
      poster.style.borderRadius = (1 - zoom) * 14 + 'px';
      poster.style.setProperty('--shade', 1 - zoom);
    }
    const traveling = travel && !drag;
    const steady = 1 - zoom;
    renderer?.draw(position - entry * 0.71, entry, speed * steady, x * steady, y * steady, zoom);
    // Mostrar el plano final antes de que el navegador capture la página.
    if (camera?.visit && progress === 1 && !navigateFrame)
      navigateFrame = requestAnimationFrame(camera.visit);
    room.classList.toggle(
      'rendered',
      !!renderer && images[current].complete && !!images[current].naturalWidth,
    );
    const fade = passing ? 0 : smooth(Math.max(0, 1 - Math.abs(delta) / 0.34));
    lettering.style.opacity = still ? 1 : fade * Math.max(0, 1 - entry * 3) * (1 - zoom);
    // Mantener la tipografía dentro de la pantalla al alejarse la cámara.
    const scale = 1 / (1 + 0.2 * Math.abs(speed) + 0.8 * delta * delta + 0.58 * entry);
    const left = x * 5 - (delta - 0.71 * entry) * width * 0.94 * scale;
    const top = (-(1 - scale) * height) / 2 - y * 4;
    lettering.style.transform = still ? 'none' : `translate3d(${left}px,${top}px,0) scale(${scale})`;
    if (
      entering ||
      traveling ||
      (camera && progress < 1) ||
      speed ||
      (!still && Math.abs(x - mouseX) + Math.abs(y - mouseY) > 0.002)
    )
      wake();
    else if (!camera && !drag) queuePreparation();
  }
  get('.step button:first-child').onclick = () => move(target - 1);
  get('.step button:last-child').onclick = () => move(target + 1);
  document.addEventListener('keydown', (e) => {
    if (camera) {
      if (e.key === 'Escape') resetEntry();
      if (['Tab', ' ', 'ArrowDown', 'ArrowUp', 'PageDown', 'PageUp'].includes(e.key)) e.preventDefault();
      return;
    }
    if (!visible || e.metaKey || e.altKey || e.ctrlKey || e.shiftKey) return;
    if (!room.contains(e.target) && (e.target !== document.body || scrollY > 5)) return;
    if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
      e.preventDefault();
      move(target + (e.key === 'ArrowLeft' ? -1 : 1));
      if (film.contains(e.target)) images[wrap(target)].parentElement.focus({ preventScroll: true });
    }
  });
  // Una muesca de rueda o un gesto de trackpad cambia de pantalla.
  // Al final de la vuelta, la rueda sigue hacia el catálogo.
  let lastWheel = -Infinity,
    deltaWheel = 0;
  stage.addEventListener(
    'wheel',
    (e) => {
      if (camera) {
        e.preventDefault();
        return;
      }
      if (e.ctrlKey || scrollY > 3 || drag) return;
      const vertical = Math.abs(e.deltaY) > Math.abs(e.deltaX);
      const delta = vertical ? e.deltaY : e.deltaX;
      if (!delta) return;
      const now = performance.now();
      if (now - lastWheel < 290) {
        e.preventDefault();
        return;
      }
      if (vertical && delta > 0 && wrap(target) === count - 1) return;
      e.preventDefault();
      if (Math.sign(deltaWheel) !== Math.sign(delta)) deltaWheel = 0;
      deltaWheel += delta * (e.deltaMode ? 35 : 1);
      if (Math.abs(deltaWheel) >= 25) {
        move(target + Math.sign(deltaWheel));
        lastWheel = now;
        deltaWheel = 0;
      }
    },
    { passive: false },
  );
  let suppress = false,
    touch = false;
  stage.addEventListener('pointerdown', (e) => {
    if (camera || !e.isPrimary || e.button !== 0) return;
    suppress = false;
    touch = e.pointerType === 'touch';
    clearTimeout(timer);
    e.target.setPointerCapture(e.pointerId);
    drag = {
      id: e.pointerId,
      start: e.clientX,
      origin: position,
      pressed: e.timeStamp,
      last: e.clientX,
      time: e.timeStamp,
      velocity: 0,
    };
  });
  stage.addEventListener('pointermove', (e) => {
    if (camera || !e.isPrimary) return;
    if (e.pointerType === 'mouse' && !motion.matches) {
      const rect = stage.getBoundingClientRect();
      mouseX = clamp(((e.clientX - rect.left) / rect.width) * 2 - 1);
      mouseY = clamp(1 - ((e.clientY - rect.top) / rect.height) * 2);
      wake();
    }
    if (!drag || e.pointerId !== drag.id) return;
    const dx = drag.start - e.clientX;
    if (!suppress && Math.abs(dx) < 6) return;
    if (!suppress) {
      travel = null;
      room.classList.add('dragging');
      suppress = true;
      entering = false;
    }
    const stride = width * 0.88;
    drag.velocity = (drag.last - e.clientX) / Math.max(8, e.timeStamp - drag.time) / stride;
    drag.last = e.clientX;
    drag.time = e.timeStamp;
    const distance = dx / stride;
    position = drag.origin + distance;
    if (!renderer) position = Math.round(position);
    wake();
  });
  function finish(e) {
    if (!drag || e.pointerId !== drag.id) return;
    if (suppress) {
      const flick = e.timeStamp - drag.time < 100 ? clamp(drag.velocity * 150, 1.25) : 0;
      const distance = (drag.start - e.clientX) / (width * 0.88);
      let end = Math.round(drag.origin + distance + flick);
      if (end === Math.round(drag.origin) && Math.abs(distance) > 0.18) end += Math.sign(distance);
      const canceled = e.type === 'pointercancel';
      move(canceled ? Math.round(position) : end, 580, canceled ? 0 : flick / 150);
    }
    if (!suppress && travel) move(target, 600);
    if (e.timeStamp - drag.pressed > 500) suppress = true;
    drag = null;
    schedule();
    wake();
    room.classList.remove('dragging');
  }
  stage.addEventListener('pointerup', finish);
  stage.addEventListener('pointercancel', finish);
  stage.addEventListener('lostpointercapture', finish);
  stage.addEventListener('pointerleave', () => {
    mouseX = mouseY = 0;
    wake();
  });
  function resetEntry() {
    cancelAnimationFrame(navigateFrame);
    navigateFrame = 0;
    clearTimeout(navigateTimer);
    clearTimeout(restoreTimer);
    prefetch?.remove();
    if (camera) {
      camera = null;
      position = lastPosition = target;
      speed = 0;
      travel = null;
      room.classList.remove('opening-site', 'returning-site');
      document.documentElement.classList.remove('from-demo');
      room.style.removeProperty('--settle');
      for (const name of ['width', 'height', 'top', 'border-radius', '--shade']) poster.style.removeProperty(name);
      resize();
    }
    schedule();
    wake();
  }

  function returnToGallery() {
    const from = window.navigation?.activation?.from?.url;
    const index = demos.findIndex((demo) => demo.id === history.state?.demo);
    if (
      index < 0 ||
      (from && new URL(from).pathname !== new URL(demos[index].path, location.href).pathname)
    ) {
      resetEntry();
      return;
    }

    // En una restauración desde caché siguen vivos los temporizadores de salida.
    cancelAnimationFrame(navigateFrame);
    navigateFrame = 0;
    clearTimeout(navigateTimer);
    clearTimeout(restoreTimer);
    clearTimeout(timer);
    prefetch?.remove();
    entering = false;
    travel = drag = null;
    position = lastPosition = target = index;
    speed = x = y = mouseX = mouseY = 0;
    label(index);
    camera = { returning: true, start: null, notBefore: 0 };
    room.style.setProperty('--settle', 0);
    poster.style.setProperty('--shade', 0);
    document.documentElement.classList.add('from-demo');
    room.classList.remove('opening-site', 'arriving');
    room.classList.add('returning-site');
    resize();
    // Una textura que no termine de cargar no debe bloquear los controles.
    restoreTimer = setTimeout(resetEntry, 3500);
  }

  function enterSite(href) {
    // El viaje y la carga del documento empiezan en paralelo.
    prefetch = document.createElement('link');
    prefetch.rel = 'prefetch';
    prefetch.href = href;
    prefetch.as = 'document';
    document.head.append(prefetch);

    move(Math.round(position), 360);
    poster.classList.remove('changing');
    camera = { start: performance.now(), returning: false, visit };
    clearTimeout(timer);
    mouseX = mouseY = 0;
    room.classList.add('opening-site');
    resize();
    // También salir si la pestaña queda oculta y se suspende la animación.
    navigateTimer = setTimeout(visit, approachMs + 650);
    function visit() {
      if (camera?.visit !== visit) return;
      camera.visit = null;
      clearTimeout(navigateTimer);
      history.replaceState({ ...history.state, demo: demos[current].id, galleryPaused: paused }, '');
      rememberEntry(href, images[current].src);
      location.assign(href);
      // Recuperar los controles si se cancela la navegación en el navegador.
      restoreTimer = setTimeout(resetEntry, 8000);
    }
  }

  stage.addEventListener('click', (e) => {
    if (camera) {
      e.preventDefault();
      return;
    }
    // Tocar la foto deja tiempo para mirarla. El botón sigue abriendo la demo.
    if (e.detail && (suppress || (touch && e.target === feature))) {
      e.preventDefault();
      return;
    }
    if (!feature.contains(e.target)) {
      move(target + (e.clientX < innerWidth / 2 ? -1 : 1));
      return;
    }
    if (travel && wrap(Math.round(position)) !== current) {
      e.preventDefault();
      return;
    }
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    enterSite(feature.href);
  });
  // Un historial reconstruido ejecuta el módulo de nuevo. La caché de páginas
  // conserva la escena anterior y la recuperamos al recibir pageshow.
  if (restored && history.state?.demo) returnToGallery();
  window.addEventListener('pageshow', (event) => {
    if (event.persisted && camera) returnToGallery();
  });
  window.addEventListener('pagereveal', (event) => {
    // La carga de la textura y el fundido nativo se solapan al volver.
    if (camera?.returning && event.viewTransition) camera.notBefore = performance.now() + 145;
  });
}
