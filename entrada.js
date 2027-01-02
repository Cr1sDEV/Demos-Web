// Conservar el último encuadre cuando el navegador no hace el fundido
// entre documentos. La marca es de esta pestaña y vale para una sola visita.
(() => {
  let previous;
  try {
    previous = JSON.parse(sessionStorage.getItem('cr1s-entry'));
    sessionStorage.removeItem('cr1s-entry');
  } catch {
    // El enlace directo también funciona si se bloquea sessionStorage.
  }
  const demo = document.currentScript.dataset.monitor;
  const service = new URL('/my-services/', location.origin);
  service.searchParams.set('volver', demo);
  const fresh = previous?.path === location.pathname && Date.now() - previous.time < 30000;
  const parent = new URL('../', location.href);
  let gallery;
  if (fresh && previous.gallery && !previous.monitor) {
    const source = new URL(previous.gallery, parent);
    if (source.origin === parent.origin && source.pathname === parent.pathname) gallery = source;
  }
  const destination = gallery || service;
  const initialLength = history.length;
  // Las anclas de la demo pueden añadir pasos al historial. Solo retroceder
  // si la entrada anterior corresponde a la galería o al computador de origen.
  function stepsBack() {
    const nav = window.navigation;
    if (nav?.currentEntry && nav.currentEntry.index >= 0) {
      const entries = nav.entries();
      const here = nav.currentEntry.index;
      for (let i = here - 1; i >= 0; i--) {
        const url = entries[i].url;
        if (!url) return 0;
        const entry = new URL(url);
        if (entry.origin !== destination.origin) return 0;
        if (entry.pathname === location.pathname) continue;
        return entry.pathname === destination.pathname ? here - i : 0;
      }
      return 0;
    }
    return (gallery || previous?.monitor) &&
      fresh &&
      history.length === initialLength &&
      initialLength > 1
      ? 1
      : 0;
  }

  function addReturn() {
    const link = document.createElement('a');
    link.id = 'return-to-monitor';
    link.href = destination.href;
    link.dataset.project = demo;
    link.innerHTML = `<svg aria-hidden="true" width="30" height="30" viewBox="0 0 24 24">
      <path d="M20 12H4m7-7-7 7 7 7" />
    </svg><span>${gallery ? 'Volver a la galería' : 'Volver al computador 3D'}</span>`;
    let pending = false;
    link.addEventListener('click', (event) => {
      if (
        event.defaultPrevented ||
        event.button !== 0 ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey
      )
        return;
      if (pending) {
        event.preventDefault();
        return;
      }
      const steps = stepsBack();
      if (!steps) return;
      event.preventDefault();
      pending = true;
      history.go(-steps);
    });
    window.addEventListener('pageshow', () => {
      pending = false;
    });
    document.body.append(link);
  }
  document.addEventListener('DOMContentLoaded', addReturn, { once: true });

  // Almendra, Espacio Alma y Venecia fijan la cabecera a la ventana. Se baja
  // mientras el aviso está a la vista para que no lo tape.
  function clearNotice() {
    const notice = document.querySelector('#aviso-demo.sobre-cabecera');
    if (!notice) return;
    let last;
    const place = () => {
      const visible = Math.min(
        notice.offsetHeight,
        Math.max(0, notice.getBoundingClientRect().bottom),
      );
      if (visible === last) return;
      last = visible;
      document.documentElement.style.setProperty('--aviso-visible', `${visible}px`);
    };
    new ResizeObserver(place).observe(notice);
    window.addEventListener('scroll', place, { passive: true });
    place();
  }
  document.addEventListener('DOMContentLoaded', clearNotice, { once: true });

  if (!fresh || (previous.monitor && matchMedia('(prefers-reduced-motion: reduce)').matches)) return;
  const image = new URL(previous.image, location.href);
  if (image.origin !== location.origin || !/\.(webp|png)$/i.test(image.pathname)) return;
  const root = document.documentElement;
  root.style.setProperty('--entry-image', 'url("' + image.href + '")');
  root.classList.add(previous.monitor ? 'entry-monitor' : 'entry-gallery');
  function clear() {
    root.classList.remove('entry-monitor', 'entry-gallery', 'gallery-transition');
    root.style.removeProperty('--entry-image');
  }
  window.addEventListener(
    'pagereveal',
    (e) => {
      if (!e.viewTransition) return;
      clear();
      if (!previous.monitor) root.classList.add('gallery-transition');
    },
    { once: true },
  );
  window.addEventListener('pagehide', clear, { once: true });
  setTimeout(clear, 2200);
})();
