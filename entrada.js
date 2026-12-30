// Conservar el último encuadre cuando el navegador no hace el fundido
// entre documentos. La marca es de esta pestaña y vale para una sola visita.
(() => {
  let previous;
  try {
    previous = JSON.parse(sessionStorage.getItem('cr1s-entry'));
    sessionStorage.removeItem('cr1s-entry');
  } catch {
    return;
  }
  if (
    !previous ||
    previous.path !== location.pathname ||
    Date.now() - previous.time > 30000 ||
    matchMedia('(prefers-reduced-motion: reduce)').matches
  )
    return;
  const image = new URL(previous.image, location.href);
  if (image.origin !== location.origin || !image.pathname.endsWith('.webp')) return;
  const root = document.documentElement;
  root.style.setProperty('--entry-image', 'url("' + image.href + '")');
  root.classList.add(previous.monitor ? 'entry-monitor' : 'entry-gallery');
  function clear() {
    root.classList.remove('entry-monitor', 'entry-gallery');
    root.style.removeProperty('--entry-image');
  }
  window.addEventListener(
    'pagereveal',
    (e) => {
      if (e.viewTransition) clear();
    },
    { once: true },
  );
  window.addEventListener('pagehide', clear, { once: true });
  setTimeout(clear, 2200);
})();
