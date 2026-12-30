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
  const initialLength = history.length;
  // Las anclas de la demo pueden añadir pasos al historial. Solo retroceder
  // si la entrada anterior a la demo corresponde al computador.
  function stepsBack() {
    const nav = window.navigation;
    if (nav?.currentEntry && nav.currentEntry.index >= 0) {
      const entries = nav.entries();
      const here = nav.currentEntry.index;
      for (let i = here - 1; i >= 0; i--) {
        const url = entries[i].url;
        if (!url) return 0;
        const path = new URL(url).pathname;
        if (path === location.pathname) continue;
        return path === service.pathname && new URL(url).origin === service.origin ? here - i : 0;
      }
      return 0;
    }
    return previous?.monitor &&
      previous.path === location.pathname &&
      history.length === initialLength &&
      initialLength > 1
      ? 1
      : 0;
  }

  function addReturn() {
    const link = document.createElement('a');
    link.id = 'return-to-monitor';
    link.href = service.href;
    link.dataset.project = demo;
    link.innerHTML = `<svg aria-hidden="true" width="30" height="30" viewBox="0 0 24 24">
      <path d="M20 12H4m7-7-7 7 7 7" />
    </svg><span>Volver al computador 3D</span>`;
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

  if (
    !previous ||
    previous.path !== location.pathname ||
    Date.now() - previous.time > 30000 ||
    (previous.monitor && matchMedia('(prefers-reduced-motion: reduce)').matches)
  )
    return;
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
