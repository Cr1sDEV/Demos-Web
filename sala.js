import { screens } from './pantallas.js?v=2';

// Corte de línea, tamaño óptico y luz ambiente de cada portada.
const art = {
  'panaderia-venecia': ['Panadería', 'Venecia', 9.5, '#b3541f'],
  'farmacia-gaete': ['Farmacia', 'Gaete', 9.5, '#358b77'],
  'fuego-rosa': ['Fuego', 'Rosa', 10, '#b84862'],
  'panaderia-barcelona': ['Panadería', 'Barcelona', 9, '#b2602e'],
  'panaderia-freire': ['Panadería', 'Freire', 9.5, '#ba7525'],
  'detalles-y-delicias': ['Detalles', 'y Delicias', 9, '#aa463c'],
  'espacio-alma-curico': ['Espacio', 'Alma', 10, '#b1997f'],
  'veterinaria-tolwaka': ['Veterinaria', 'Tolwaka', 9, '#977867'],
  'almendra-san-javier': ['Bazar', 'Almendra', 9, '#8a699f'],
  'surco-valdivia': ['SURCO', 'Austro 04', 9, '#517688'],
};
const number = (n) => String(n).padStart(2, '0');
const clamp = (n, max = 1) => Math.max(-max, Math.min(max, n));
const ease = (t) => 1 - (1 - t) ** 4;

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
  const restored = performance.getEntriesByType('navigation')[0]?.type === 'back_forward';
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
    img.dataset.focus =
      { 'veterinaria-tolwaka': 0.33, 'surco-valdivia': -0.05, 'panaderia-venecia': -0.09 }[demo.id] || 0;
    img.draggable = false;
    img.fetchPriority = i === initial ? 'high' : 'low';
    img.src =
      demo.id === 'almendra-san-javier' ? './almendra-san-javier/assets/hero-room.webp' : demo.image;
    img.addEventListener('load', wake);
    img.addEventListener('error', wake);
    btn.append(img);
    btn.onclick = () => move(target + wrap(i - target + Math.floor(count / 2)) - Math.floor(count / 2));
    film.append(btn);
    return img;
  });
  get('.index span').textContent = number(count);
  let current = -1;
  function label(i) {
    if (i === current) return;
    current = i;
    const demo = demos[i];
    const [line, italic, size, tint] = art[demo.id] || [demo.title, '', 7, '#744831'];
    room.style.setProperty('--light', tint);
    get('.index strong').textContent = number(i + 1);
    const name = get('.name');
    const em = document.createElement('em');
    em.textContent = italic;
    name.replaceChildren(line, ' ', em);
    name.style.setProperty('--size', size + 'cqw');
    get('.location').textContent = demo.city.split(',')[0];
    feature.href = demo.path;
    feature.setAttribute('aria-label', 'Abrir demo de ' + demo.title);
    poster.style.backgroundImage =
      'linear-gradient(35deg, #120903dd, transparent 75%),url("' + images[i].src + '")';
    images.forEach((img, n) => img.parentElement.setAttribute('aria-current', n === i));
  }
  room.hidden = false;
  label(initial);
  let renderer;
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
  let frame = 0,
    previous = 0,
    visible = false,
    drag = null,
    opening = 0;
  let start = 0,
    entering = !!renderer && !motion.matches && !location.hash && !restored;
  room.classList.toggle('arriving', entering);

  // Un único plazo de seis segundos desde el último cambio o gesto.
  const interval = 6000;
  const autoplay = get('.autoplay');
  let timer,
    inView = false,
    paused = motion.matches,
    manualPlay = false;
  function schedule() {
    clearTimeout(timer);
    if (
      paused ||
      !start ||
      !inView ||
      document.hidden ||
      drag ||
      opening ||
      feature.matches(':focus-visible')
    )
      return;
    timer = setTimeout(() => {
      // Algunos navegadores aplican la preferencia antes de emitir el evento de cambio.
      if (motion.matches && !manualPlay) setPaused(true);
      else move(target + 1);
    }, interval);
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
  autoplay.onclick = () => {
    manualPlay = paused && motion.matches;
    setPaused(!paused);
  };
  feature.addEventListener('focus', schedule);
  feature.addEventListener('blur', schedule);
  room.addEventListener('pointermove', schedule, { passive: true });
  room.addEventListener('wheel', schedule, { passive: true });
  function resize() {
    width = feature.offsetWidth;
    height = feature.offsetHeight;
    renderer?.resize(width, height);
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
  motion.addEventListener('change', () => {
    manualPlay = false;
    if (motion.matches) setPaused(true);
    move(target);
  });
  function wake() {
    if (visible && !document.hidden && !frame) frame = requestAnimationFrame(render);
  }
  function move(n) {
    entering = false;
    target = n;
    schedule();
    if (!renderer || motion.matches) {
      position = n;
      label(wrap(n));
    }
    wake();
  }
  function render(now) {
    frame = 0;
    if (!visible || document.hidden) return;
    const dt = Math.min(50, now - previous);
    previous = now;
    if (entering && !images[0].complete) return;
    room.classList.remove('arriving');
    if (!images[initial].naturalWidth) entering = false;
    if (!start) {
      start = now;
      schedule();
    }
    const entry = entering ? 1 - ease(Math.min(1, (now - start) / 1450)) : 0;
    if (entry === 0) entering = false;
    const still = motion.matches || !renderer;
    const last = position;
    if (!drag) {
      position += (target - position) * (still ? 1 : 1 - Math.exp(-dt / 108));
      if (Math.abs(target - position) < 0.0004) position = target;
    }
    x = still ? 0 : x + (mouseX - x) * (1 - Math.exp(-dt / 115));
    y = still ? 0 : y + (mouseY - y) * (1 - Math.exp(-dt / 115));
    const focus = Math.round(position),
      delta = position - focus;
    label(wrap(focus));
    const speed = still ? 0 : clamp(((position - last) * 120) / Math.max(dt, 1));
    const zoom = opening ? ease(Math.min(1, (now - opening) / 360)) : 0;
    const traveling = position !== target && !drag;
    renderer?.draw(position - entry * 0.71, entry, speed, x, y, zoom);
    room.classList.toggle(
      'rendered',
      !!renderer && images[current].complete && !!images[current].naturalWidth,
    );
    const fade = Math.max(0, 1 - Math.abs(delta) * 3);
    lettering.style.opacity = still ? 1 : fade * Math.max(0, 1 - entry * 3) * (1 - zoom);
    lettering.style.transform = still
      ? 'none'
      : `translate3d(${x * 5 - delta * width * 0.68}px,${entry * 100 - y * 4 + 24 * (1 - fade)}px,0)`;
    if (
      entering ||
      traveling ||
      (opening && zoom < 1) ||
      speed ||
      (!still && Math.abs(x - mouseX) + Math.abs(y - mouseY) > 0.002)
    )
      wake();
  }
  get('.step button:first-child').onclick = () => move(target - 1);
  get('.step button:last-child').onclick = () => move(target + 1);
  document.addEventListener('keydown', (e) => {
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
    if (!e.isPrimary || e.button !== 0) return;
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
    if (!e.isPrimary) return;
    if (e.pointerType === 'mouse') {
      const rect = stage.getBoundingClientRect();
      mouseX = clamp(((e.clientX - rect.left) / rect.width) * 2 - 1);
      mouseY = clamp(1 - ((e.clientY - rect.top) / rect.height) * 2);
      wake();
    }
    if (!drag || e.pointerId !== drag.id) return;
    const dx = drag.start - e.clientX;
    if (!suppress && Math.abs(dx) < 6) return;
    if (!suppress) {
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
    if (motion.matches || !renderer) position = Math.round(position);
    wake();
  });
  function finish(e) {
    if (!drag || e.pointerId !== drag.id) return;
    if (suppress) {
      const flick = e.timeStamp - drag.time < 100 ? clamp(drag.velocity * 150, 1.25) : 0;
      const distance = (drag.start - e.clientX) / (width * 0.88);
      let end = Math.round(drag.origin + distance + flick);
      if (end === Math.round(drag.origin) && Math.abs(distance) > 0.18) end += Math.sign(distance);
      move(e.type === 'pointercancel' ? Math.round(position) : end);
    }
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
  stage.addEventListener('click', (e) => {
    // Tocar la foto deja tiempo para mirarla. El botón sigue abriendo la demo.
    if (e.detail && (suppress || (touch && e.target === feature))) {
      e.preventDefault();
      return;
    }
    if (!feature.contains(e.target)) {
      move(target + (e.clientX < innerWidth / 2 ? -1 : 1));
      return;
    }
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    history.replaceState({ ...history.state, demo: demos[current].id }, '');
    if (motion.matches || !renderer) return;
    e.preventDefault();
    if (opening) return;
    move(Math.round(position));
    const href = feature.href;
    opening = performance.now();
    clearTimeout(timer);
    wake();
    setTimeout(() => location.assign(href), 310);
  });
  window.addEventListener('pageshow', (event) => {
    if (event.persisted && opening) position = target;
    opening = 0;
    schedule();
    wake();
  });
}
