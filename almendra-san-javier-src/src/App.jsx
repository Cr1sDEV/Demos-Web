import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import {
  BRANCHES,
  FEATURED_3D,
  FEATURED_KEYS,
  PRODUCTS,
  formatCLP,
  getBranchStatus,
} from './data/almendraData.js';
import Stage3D from './components/Stage3D.jsx';
import SplitText from './components/reactbits/SplitText.jsx';
import ClickSpark from './components/reactbits/ClickSpark.jsx';
import SpotlightCard from './components/reactbits/SpotlightCard.jsx';
import LogoLoop from './components/reactbits/LogoLoop.jsx';

const CATEGORIES = [
  { key: 'all', label: 'Todos' },
  { key: 'juguetes', label: 'Juguetes y novedades' },
  { key: 'hogar', label: 'Hogar e iluminación' },
  { key: 'libreria', label: 'Librería y papelería' },
  { key: 'cursos', label: 'Con precio Cursos', isOffer: true },
];

const FOOTER_MARQUEE = [
  'Siempre los mejores precios',
  'San Javier · Miraflores 1380',
  'Linares · Independencia 699-B',
  'Precios especiales Cursos',
  'Juguetes, librería y hogar',
];

function attachLightDismissFallback(dialog) {
  if (!dialog || 'closedBy' in HTMLDialogElement.prototype) return undefined;
  const onClick = (event) => {
    if (event.target !== dialog) return;
    const rect = dialog.getBoundingClientRect();
    const inside =
      rect.top <= event.clientY &&
      event.clientY <= rect.top + rect.height &&
      rect.left <= event.clientX &&
      event.clientX <= rect.left + rect.width;
    if (!inside) dialog.close();
  };
  dialog.addEventListener('click', onClick);
  return () => dialog.removeEventListener('click', onClick);
}

export default function App() {
  const prefersReduced = useReducedMotion();
  const [featuredIndex, setFeaturedIndex] = useState(0);
  const [slideDir, setSlideDir] = useState(1);
  const [isDragging3D, setIsDragging3D] = useState(false);
  const [isHoveringNav, setIsHoveringNav] = useState(false);
  const [activeCategory, setActiveCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeBranch, setActiveBranch] = useState('san-javier');
  const [branchStatus, setBranchStatus] = useState(() => getBranchStatus('san-javier'));
  const [listMap, setListMap] = useState(() => new Map());
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [scrolled, setScrolled] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [heroAdded, setHeroAdded] = useState(false);
  const [addedIds, setAddedIds] = useState(() => ({}));
  const [copyLabel, setCopyLabel] = useState('Copiar lista');

  const productDialogRef = useRef(null);
  const listDialogRef = useRef(null);
  const searchInputRef = useRef(null);
  const lastTriggerRef = useRef(null);
  const menuToggleRef = useRef(null);
  const menuCloseRef = useRef(null);

  const activeFeaturedKey = FEATURED_KEYS[featuredIndex] || 'camion';
  const activeFeatured = FEATURED_3D[activeFeaturedKey] || FEATURED_3D.camion;
  const activeFeaturedProduct = useMemo(
    () => PRODUCTS.find((p) => p.id === activeFeatured.id) || PRODUCTS[0],
    [activeFeatured.id]
  );

  const totalItems = useMemo(() => {
    let sum = 0;
    listMap.forEach((qty) => {
      sum += qty;
    });
    return sum;
  }, [listMap]);

  const listEntries = useMemo(() => {
    const out = [];
    let total = 0;
    listMap.forEach((qty, id) => {
      const p = PRODUCTS.find((item) => item.id === id);
      if (!p) return;
      total += p.price * qty;
      out.push({ product: p, qty });
    });
    return { items: out, total };
  }, [listMap]);

  const categoryCounts = useMemo(
    () => ({
      all: PRODUCTS.length,
      juguetes: PRODUCTS.filter((p) => p.category === 'juguetes').length,
      hogar: PRODUCTS.filter((p) => p.category === 'hogar').length,
      libreria: PRODUCTS.filter((p) => p.category === 'libreria').length,
      cursos: PRODUCTS.filter((p) => Boolean(p.coursePrice)).length,
    }),
    []
  );

  const courseProducts = useMemo(
    () => PRODUCTS.filter((p) => Boolean(p.coursePrice)),
    []
  );

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return PRODUCTS.filter((p) => {
      const matchCat =
        activeCategory === 'all'
          ? true
          : activeCategory === 'cursos'
            ? Boolean(p.coursePrice)
            : p.category === activeCategory;
      const matchQ =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.desc.toLowerCase().includes(q);
      return matchCat && matchQ;
    });
  }, [activeCategory, searchQuery]);

  const branch = BRANCHES[activeBranch] || BRANCHES['san-javier'];

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setBranchStatus(getBranchStatus(activeBranch));
    const id = window.setInterval(() => {
      setBranchStatus(getBranchStatus(activeBranch));
    }, 60000);
    return () => window.clearInterval(id);
  }, [activeBranch]);

  // Modern Web Guidance: Dialog light-dismiss fallback for Safari
  useEffect(() => {
    const clean1 = attachLightDismissFallback(productDialogRef.current);
    const clean2 = attachLightDismissFallback(listDialogRef.current);
    return () => {
      if (clean1) clean1();
      if (clean2) clean2();
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = drawerOpen ? 'hidden' : '';
    if (drawerOpen) menuCloseRef.current?.focus();
    const onKeyDown = (e) => {
      if (e.key === 'Escape' && drawerOpen) {
        setDrawerOpen(false);
        menuToggleRef.current?.focus();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [drawerOpen]);

  const scrollToSection = useCallback((id) => {
    const el = document.getElementById(id);
    if (!el) return;
    const y = el.getBoundingClientRect().top + window.scrollY - 76;
    window.scrollTo({ top: Math.max(0, y), behavior: 'smooth' });
  }, []);

  const focusCatalogSearch = () => {
    scrollToSection('catalogo');
    window.setTimeout(() => searchInputRef.current?.focus({ preventScroll: true }), 420);
  };

  const cycleFeatured = (dir) => {
    setSlideDir(dir >= 0 ? 1 : -1);
    setFeaturedIndex((prev) => (prev + dir + FEATURED_KEYS.length) % FEATURED_KEYS.length);
  };

  const selectFeatured = (idx) => {
    if (idx === featuredIndex) return;
    setSlideDir(idx > featuredIndex ? 1 : -1);
    setFeaturedIndex(idx);
  };

  // Auto-cycle the 3 featured 3D products every 5.5s (pauses while dragging, hovering nav, or modal open)
  useEffect(() => {
    if (isDragging3D || isHoveringNav || drawerOpen) return undefined;
    const id = window.setTimeout(() => {
      if (
        !document.hidden &&
        !productDialogRef.current?.open &&
        !listDialogRef.current?.open
      ) {
        setSlideDir(1);
        setFeaturedIndex((prev) => (prev + 1) % FEATURED_KEYS.length);
      }
    }, 5500);
    return () => window.clearTimeout(id);
  }, [featuredIndex, isDragging3D, isHoveringNav, drawerOpen]);

  const addToList = useCallback((productId) => {
    setListMap((prev) => {
      const next = new Map(prev);
      next.set(productId, (next.get(productId) || 0) + 1);
      return next;
    });
  }, []);

  const changeQty = useCallback((productId, delta) => {
    setListMap((prev) => {
      const next = new Map(prev);
      const val = (next.get(productId) || 0) + delta;
      if (val <= 0) next.delete(productId);
      else next.set(productId, val);
      return next;
    });
  }, []);

  const clearList = useCallback(() => {
    setListMap(new Map());
  }, []);

  const handleHeroAdd = () => {
    addToList(activeFeatured.id);
    setHeroAdded(true);
    window.setTimeout(() => setHeroAdded(false), 1200);
  };

  const handleTileAdd = (productId) => {
    addToList(productId);
    setAddedIds((prev) => ({ ...prev, [productId]: true }));
    window.setTimeout(() => {
      setAddedIds((prev) => {
        const next = { ...prev };
        delete next[productId];
        return next;
      });
    }, 1000);
  };

  const openProductDialog = (product, trigger) => {
    lastTriggerRef.current = trigger || null;
    setSelectedProduct(product);
    productDialogRef.current?.showModal();
  };

  const openListDialog = (trigger) => {
    lastTriggerRef.current = trigger || null;
    listDialogRef.current?.showModal();
  };

  const handleDialogClose = () => {
    lastTriggerRef.current?.focus();
  };

  const buildListSummaryText = useCallback(() => {
    if (listEntries.items.length === 0) {
      return 'Hola Almendra, quisiera consultar disponibilidad de productos.';
    }
    const lines = ['Hola Almendra, quisiera consultar disponibilidad de esta lista:'];
    listEntries.items.forEach(({ product, qty }) => {
      lines.push(`- ${qty}x ${product.name} (${formatCLP(product.price)})`);
    });
    lines.push(`Total referencial: ${formatCLP(listEntries.total)}`);
    lines.push(`Sucursal de interés: ${branch.name}`);
    return lines.join('\n');
  }, [listEntries, branch.name]);

  const handleCopyList = async () => {
    try {
      await navigator.clipboard.writeText(buildListSummaryText());
      setCopyLabel('Lista copiada');
    } catch {
      setCopyLabel('Copia no disponible');
    }
    window.setTimeout(() => setCopyLabel('Copiar lista'), 1500);
  };

  const mailtoHref = useMemo(() => {
    const subject = encodeURIComponent('Consulta de lista de productos - Almendra');
    const body = encodeURIComponent(buildListSummaryText());
    return `mailto:leandravega@hotmail.com?subject=${subject}&body=${body}`;
  }, [buildListSummaryText]);

  const jumpToCategory = (catKey) => {
    setActiveCategory(catKey);
    scrollToSection('catalogo');
  };

  return (
    <>
      <a className="skip-link" href="#contenido-principal">
        Ir al contenido principal
      </a>

      {/* Header transparente sobre Hero → sólido oscuro al hacer scroll (estilo Essentio) */}
      <header className={`site-header${scrolled ? ' is-scrolled' : ''}`} id="site-header">
        <div className="container header-inner">
          <a href="#destacados" className="brand" aria-label="Almendra, volver al inicio">
            <img
              src="./assets/logo-almendra.webp"
              alt=""
              width="38"
              height="38"
              className="brand-logo"
            />
            <span className="brand-wordmark">Almendra</span>
          </a>

          <nav className="site-nav" aria-label="Navegación principal">
            <a href="#destacados" className="is-current">Inicio</a>
            <a href="#nosotros">Tiendas</a>
            <a href="#cursos">Cursos</a>
            <a href="#catalogo">Catálogo</a>
            <a href="#sucursales">Horarios</a>
          </nav>

          <div className="header-actions">
            <button
              type="button"
              className="search-circle-btn"
              aria-label="Buscar producto en el catálogo"
              onClick={focusCatalogSearch}
            >
              <svg
                viewBox="0 0 24 24"
                width="17"
                height="17"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                aria-hidden="true"
              >
                <circle cx="11" cy="11" r="7" />
                <path d="M20 20l-3.5-3.5" />
              </svg>
            </button>

            <button
              type="button"
              className="btn-cart-pill"
              id="open-list-btn"
              aria-haspopup="dialog"
              onClick={(e) => openListDialog(e.currentTarget)}
            >
              <svg
                viewBox="0 0 24 24"
                width="16"
                height="16"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.9"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M6 6h15l-1.5 9h-12z" />
                <circle cx="9" cy="20" r="1.2" />
                <circle cx="18" cy="20" r="1.2" />
                <path d="M6 6L5 3H2" />
              </svg>
              <span>Mi lista</span>
              <span className="cart-badge tabular-num" id="header-list-count">
                {totalItems}
              </span>
            </button>

            <button
              ref={menuToggleRef}
              type="button"
              className="menu-toggle"
              id="menu-toggle"
              aria-label="Abrir menú de navegación"
              aria-expanded={drawerOpen}
              aria-controls="mobile-drawer"
              onClick={() => setDrawerOpen(true)}
            >
              <svg
                viewBox="0 0 24 24"
                width="18"
                height="18"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.9"
                strokeLinecap="round"
                aria-hidden="true"
              >
                <path d="M4 7h16M4 12h16M4 17h16" />
              </svg>
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer */}
      <div
        className={`mobile-drawer${drawerOpen ? ' is-open' : ''}`}
        id="mobile-drawer"
        aria-hidden={!drawerOpen}
      >
        <button
          type="button"
          className="mobile-drawer-backdrop"
          aria-label="Cerrar menú"
          onClick={() => {
            setDrawerOpen(false);
            menuToggleRef.current?.focus();
          }}
        />
        <div className="mobile-drawer-panel" role="dialog" aria-modal="true" aria-label="Menú principal">
          <div className="mobile-drawer-top">
            <span className="drawer-brand-row">
              <img
                src="./assets/logo-almendra.webp"
                alt=""
                width="32"
                height="32"
                className="brand-logo brand-logo--sm"
              />
              <span className="drawer-brand">Almendra</span>
            </span>
            <button
              ref={menuCloseRef}
              type="button"
              className="icon-btn"
              id="menu-close"
              aria-label="Cerrar menú"
              onClick={() => {
                setDrawerOpen(false);
                menuToggleRef.current?.focus();
              }}
            >
              <svg
                viewBox="0 0 24 24"
                width="18"
                height="18"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.9"
                strokeLinecap="round"
                aria-hidden="true"
              >
                <path d="M6 6l12 12M18 6L6 18" />
              </svg>
            </button>
          </div>

          <nav className="mobile-drawer-links" aria-label="Enlaces móviles">
            <a href="#destacados" onClick={() => setDrawerOpen(false)}>Inicio</a>
            <a href="#nosotros" onClick={() => setDrawerOpen(false)}>Nuestras tiendas</a>
            <a href="#cursos" onClick={() => setDrawerOpen(false)}>Precios para cursos</a>
            <a href="#catalogo" onClick={() => setDrawerOpen(false)}>Catálogo completo</a>
            <a href="#sucursales" onClick={() => setDrawerOpen(false)}>Sucursales y horarios</a>
          </nav>

          <div className="mobile-drawer-footer">
            <a
              href="https://www.facebook.com/AlmendraSanJavier/"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary btn-full"
            >
              Abrir Facebook de Almendra
            </a>
            <a href="mailto:leandravega@hotmail.com" className="btn btn-dark btn-full">
              Escribir por correo
            </a>
            <p className="drawer-address">San Javier · Linares, Maule</p>
          </div>
        </div>
      </div>

      <main id="contenido-principal">
        {/* 1. HERO FULL-BLEED ESTILO ESSENTIO CON 3D LIBRE SOBRE LA ESCENA (SIN PANCARTAS) */}
        <section className="hero" id="destacados">
          <div className="hero-scrim" aria-hidden="true" />

          <div className="container hero-inner">
            <div className="hero-copy">
              <SplitText
                text="Siempre los mejores precios"
                className="hero-title"
                delay={50}
                duration={0.42}
                splitBy="words"
                as="h1"
              />

              <p className="hero-subtitle">
                Juguetes, librería y hogar en San Javier y Linares. Gira los productos destacados en 3D directamente sobre la escena y arma tu lista antes de visitar la tienda.
              </p>

              <div className="hero-actions">
                <button
                  type="button"
                  className="btn btn-primary btn-lg"
                  onClick={() => scrollToSection('catalogo')}
                >
                  <svg
                    viewBox="0 0 24 24"
                    width="17"
                    height="17"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
                    <path d="M3 6h18" />
                    <path d="M16 10a4 4 0 0 1-8 0" />
                  </svg>
                  <span>Explorar catálogo</span>
                </button>

                <ClickSpark sparkColor="#FFEA8F" sparkRadius={26} sparkCount={8}>
                  <button
                    type="button"
                    className="btn btn-hero-ghost btn-lg"
                    id="hero-add-featured"
                    onClick={handleHeroAdd}
                  >
                    {heroAdded ? 'Agregado a tu lista' : 'Agregar destacado'}
                  </button>
                </ClickSpark>
              </div>
            </div>

            {/* Selector minimalista sin caja ni pancarta */}
            <div
              className="hero-product-nav"
              aria-label="Cambiar producto 3D destacado"
              onPointerEnter={() => setIsHoveringNav(true)}
              onPointerLeave={() => setIsHoveringNav(false)}
              onFocus={() => setIsHoveringNav(true)}
              onBlur={(e) => {
                if (!e.currentTarget.contains(e.relatedTarget)) {
                  setIsHoveringNav(false);
                }
              }}
            >
              <div className="hero-arrows">
                <button
                  type="button"
                  className="hero-arrow-btn"
                  aria-label="Producto 3D anterior"
                  onClick={() => cycleFeatured(-1)}
                >
                  <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M15 18l-6-6 6-6" />
                  </svg>
                </button>
                <button
                  type="button"
                  className="hero-arrow-btn"
                  aria-label="Siguiente producto 3D"
                  onClick={() => cycleFeatured(1)}
                >
                  <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M9 18l6-6-6-6" />
                  </svg>
                </button>
              </div>

              <div className="hero-active-wrap">
                <AnimatePresence mode="wait" initial={false}>
                  <motion.div
                    key={activeFeaturedKey}
                    className="hero-active-meta"
                    initial={{ opacity: 0, x: slideDir * 18 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -slideDir * 18 }}
                    transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <button
                      type="button"
                      className="hero-active-title"
                      id="hero-view-detail"
                      onClick={(e) => openProductDialog(activeFeaturedProduct, e.currentTarget)}
                    >
                      {activeFeatured.shortName}
                    </button>
                    <div className="hero-active-sub tabular-num">
                      <span className="hero-active-price">{activeFeatured.price}</span>
                      <span>Arrastra para girar 360°</span>
                    </div>
                  </motion.div>
                </AnimatePresence>

                <div className="hero-dots" role="tablist" aria-label="Elegir producto destacado">
                  {FEATURED_KEYS.map((key, idx) => {
                    const active = idx === featuredIndex;
                    return (
                      <button
                        key={key}
                        type="button"
                        role="tab"
                        aria-selected={active}
                        aria-label={`Ver ${FEATURED_3D[key].shortName}`}
                        className={`hero-dot${active ? ' is-active' : ''}`}
                        onClick={() => selectFeatured(idx)}
                      />
                    );
                  })}
                </div>
              </div>
            </div>
          </div>

          {/* Objeto 3D real libre sobre el piso de madera (transparente, sin tarjeta ni bordes) */}
          <Stage3D
            activeKey={activeFeaturedKey}
            direction={slideDir}
            onDragChange={setIsDragging3D}
          />
        </section>

        {/* 2. HISTORIA Y HECHOS REALES (RITMO ESSENTIO SOBRE BLANCO) */}
        <section className="section" id="nosotros">
          <div className="container">
            <div className="intro-split">
              <div>
                <h2 className="intro-heading">
                  Dos tiendas en el Maule para encontrar novedades, juguetes y hogar a precios bajos cada semana
                </h2>
                <button
                  type="button"
                  className="btn btn-dark btn-with-circle"
                  onClick={() => scrollToSection('sucursales')}
                >
                  <span className="btn-circle" aria-hidden="true">
                    <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M9 18l6-6-6-6" />
                    </svg>
                  </span>
                  <span>Ver horarios y direcciones</span>
                </button>
              </div>

              <div className="intro-branches-summary">
                <div className="intro-branch-row">
                  <span className="intro-branch-city">San Javier</span>
                  <span className="intro-branch-addr">Miraflores 1380 (cerca de BancoEstado)</span>
                </div>
                <div className="intro-branch-row">
                  <span className="intro-branch-city">Linares</span>
                  <span className="intro-branch-addr">Independencia 699-B (esquina Yumbel)</span>
                </div>
                <div className="intro-branch-row">
                  <span className="intro-branch-city">Estado ahora</span>
                  <span className={`intro-branch-state ${branchStatus.open ? 'is-open-text' : ''}`}>
                    {branchStatus.detailText}
                  </span>
                </div>
              </div>
            </div>

            <div className="metrics-row">
              <div className="metric-item">
                <svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <rect x="3" y="4" width="18" height="18" rx="3" />
                  <path d="M16 2v4M8 2v4M3 10h18" />
                </svg>
                <p className="metric-title">Desde 2014 en el Maule</p>
                <p className="metric-desc">Más de una década acercando productos de bazar, librería y hogar.</p>
              </div>

              <div className="metric-item">
                <svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
                  <circle cx="9" cy="7" r="4" />
                  <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
                  <path d="M16 3.13a4 4 0 0 1 0 7.75" />
                </svg>
                <p className="metric-title">37.000 seguidores</p>
                <p className="metric-desc">Comunidad activa en Facebook donde publican novedades y reposiciones.</p>
              </div>

              <div className="metric-item">
                <svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                </svg>
                <p className="metric-title">100 % recomendado</p>
                <p className="metric-desc">Calificación en su página oficial por atención y precios de tienda.</p>
              </div>
            </div>
          </div>
        </section>

        {/* 3. BENTO ASIMÉTRICO DE COLOR PLANO (FIRMA VISUAL ESSENTIO) */}
        <section className="section section--tight-top" id="cursos">
          <div className="container">
            <div className="bento-grid">
              {/* Row 1 */}
              <div className="bento-heading-cell">
                <p className="section-label">Apoderados y colegios</p>
                <h2 className="section-title">Precios Cursos</h2>
                <p className="section-lead">
                  Tarifa especial en artículos seleccionados para celebraciones, regalos y compras por mayor.
                </p>
              </div>

              <button
                type="button"
                className="bento-card bento-card--butter"
                id="filter-courses-cta"
                onClick={() => jumpToCategory('cursos')}
              >
                <span className="bento-icon bento-icon--white" aria-hidden="true">
                  <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z" />
                    <circle cx="7" cy="7" r="1.5" />
                  </svg>
                </span>
                <span className="bento-card-title">Descuento por curso</span>
                <span className="bento-card-desc">
                  Ver los {categoryCounts.cursos} artículos con tarifa especial para cursos.
                </span>
              </button>

              <button
                type="button"
                className="bento-card bento-card--dark bento-card--wide"
                onClick={() => jumpToCategory('juguetes')}
              >
                <span className="bento-kicker-butter">Novedades semanales</span>
                <span className="bento-card-title bento-card-title--lg">
                  Juguetes y regalos listos para retirar en tienda
                </span>
                <span className="bento-link-arrow">
                  <span>Ver juguetes</span>
                  <span className="bento-arrow-circle" aria-hidden="true">
                    <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M9 18l6-6-6-6" />
                    </svg>
                  </span>
                </span>
              </button>

              {/* Row 2 */}
              <div className="bento-card bento-card--light bento-card--wide">
                <div className="bento-list-head">
                  <span className="bento-card-title">Ejemplos tarifa Cursos</span>
                  <span className="offer-pill">Descuento real</span>
                </div>
                <ul className="bento-courses-list">
                  {courseProducts.map((p) => (
                    <li key={p.id}>
                      <button
                        type="button"
                        className="bento-course-row"
                        onClick={(e) => openProductDialog(p, e.currentTarget)}
                      >
                        <img src={p.image} alt={p.name} width="56" height="42" loading="lazy" />
                        <span className="bento-course-name">{p.name}</span>
                        <span className="bento-course-prices tabular-num">
                          <span className="bento-course-old">{formatCLP(p.price)}</span>
                          <span className="bento-course-new">{formatCLP(p.coursePrice)}</span>
                        </span>
                      </button>
                    </li>
                  ))}
                </ul>
              </div>

              <button
                type="button"
                className="bento-card bento-card--blue bento-card--span2"
                onClick={() => scrollToSection('sucursales')}
              >
                <span className="bento-icon bento-icon--white" aria-hidden="true">
                  <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                    <circle cx="12" cy="10" r="3" />
                  </svg>
                </span>
                <span className="bento-card-title">San Javier y Linares</span>
                <span className="bento-card-desc bento-card-desc--light">
                  {branchStatus.detailText}. Toca para ver el mapa y el horario completo de ambas sucursales.
                </span>
              </button>
            </div>
          </div>
        </section>

        {/* 4. CATÁLOGO CON IMÁGENES REALES */}
        <section className="section" id="catalogo">
          <div className="container">
            <div className="catalog-head">
              <div>
                <p className="section-label">Catálogo en tienda</p>
                <h2 className="section-title">Productos publicados</h2>
                <p className="section-lead">
                  Filtra por categoría, busca por nombre o agrega artículos a tu lista para tienda.
                </p>
              </div>

              <div className="catalog-search-wrap">
                <label htmlFor="catalog-search" className="sr-only">
                  Buscar producto
                </label>
                <input
                  ref={searchInputRef}
                  type="search"
                  id="catalog-search"
                  className="text-input"
                  placeholder="Buscar producto"
                  autoComplete="off"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>
            </div>

            <div
              className="filter-bar"
              role="group"
              aria-label="Filtrar catálogo por categoría"
              id="category-filters"
            >
              {CATEGORIES.map((cat) => {
                const active = activeCategory === cat.key;
                return (
                  <button
                    key={cat.key}
                    type="button"
                    className={`filter-btn${cat.isOffer ? ' filter-btn--offer' : ''}${active ? ' is-active' : ''}`}
                    data-category={cat.key}
                    aria-pressed={active}
                    onClick={() => setActiveCategory(cat.key)}
                  >
                    <span>{cat.label}</span>
                    <span className="tabular-num">{categoryCounts[cat.key]}</span>
                  </button>
                );
              })}
            </div>

            <div className="catalog-grid" id="catalog-grid" aria-live="polite">
              {filteredProducts.length === 0 ? (
                <div className="catalog-empty">
                  No encontramos productos con ese filtro. Prueba otra categoría o borra la búsqueda.
                </div>
              ) : (
                filteredProducts.map((p, idx) => {
                  const isAdded = Boolean(addedIds[p.id]);
                  return (
                    <motion.div
                      key={`${activeCategory}-${p.id}`}
                      className="catalog-card-anim"
                      initial={prefersReduced ? false : { opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{
                        duration: 0.28,
                        delay: prefersReduced ? 0 : Math.min(idx * 0.024, 0.18),
                        ease: [0.22, 1, 0.36, 1],
                      }}
                    >
                      <SpotlightCard className="product-card" tilt={false}>
                        <img
                          src={p.image}
                          alt={p.name}
                          width="640"
                          height="480"
                          loading="lazy"
                        />
                        <header>
                          <span className="product-cat">{p.categoryLabel}</span>
                          <h3>
                            <button
                              type="button"
                              className="card-trigger"
                              data-view-product={p.id}
                              onClick={(e) => openProductDialog(p, e.currentTarget)}
                            >
                              {p.name}
                            </button>
                          </h3>
                        </header>
                        <footer>
                          <div className="product-prices">
                            <div className="price-row">
                              <span className="price-main tabular-num">{formatCLP(p.price)}</span>
                              {p.oldPrice && (
                                <span className="price-old tabular-num">{formatCLP(p.oldPrice)}</span>
                              )}
                            </div>
                            {p.coursePrice && (
                              <span className="offer-pill tabular-num">
                                Cursos {formatCLP(p.coursePrice)}
                              </span>
                            )}
                          </div>

                          <ClickSpark sparkColor="#2781EC" sparkRadius={22} sparkCount={8}>
                            <button
                              type="button"
                              className={`btn-add-tile${isAdded ? ' is-added' : ''}`}
                              data-add-product={p.id}
                              aria-label={`Agregar ${p.name} a mi lista`}
                              onClick={() => handleTileAdd(p.id)}
                            >
                              {isAdded ? 'Agregado' : '+ Lista'}
                            </button>
                          </ClickSpark>
                        </footer>
                      </SpotlightCard>
                    </motion.div>
                  );
                })
              )}
            </div>

            <p className="footnote">
              Precios y disponibilidad referenciales tomados de publicaciones recientes en Facebook de Almendra. Confirma stock vigente en tienda.
            </p>
          </div>
        </section>

        {/* 5. SUCURSALES Y HORARIOS EN VIVO */}
        <section className="section section--surface" id="sucursales">
          <div className="container">
            <div className="branches-top">
              <div>
                <p className="section-label">Dos sucursales en el Maule</p>
                <h2 className="section-title">Horarios en vivo</h2>
                <p className="section-lead">
                  Cambia entre San Javier y Linares para revisar el estado actual en hora de Chile y cómo llegar.
                </p>
              </div>

              <div className="tabs-bar" role="tablist" aria-label="Elegir sucursal de Almendra">
                <button
                  type="button"
                  className={`tab-btn${activeBranch === 'san-javier' ? ' is-active' : ''}`}
                  role="tab"
                  aria-selected={activeBranch === 'san-javier'}
                  data-branch="san-javier"
                  id="tab-san-javier"
                  onClick={() => setActiveBranch('san-javier')}
                >
                  San Javier
                </button>
                <button
                  type="button"
                  className={`tab-btn${activeBranch === 'linares' ? ' is-active' : ''}`}
                  role="tab"
                  aria-selected={activeBranch === 'linares'}
                  data-branch="linares"
                  id="tab-linares"
                  onClick={() => setActiveBranch('linares')}
                >
                  Linares
                </button>
              </div>
            </div>

            <div className="branch-grid">
              <div className="panel branch-info-panel">
                <p
                  className={`branch-status-text ${branchStatus.open ? 'is-open-text' : 'is-closed-text'}`}
                  id="branch-live-banner"
                  aria-live="polite"
                >
                  <span id="branch-live-text">{branchStatus.detailText}</span>
                </p>

                <dl className="info-dl">
                  <div>
                    <dt>Dirección</dt>
                    <dd id="branch-address">{branch.address}</dd>
                  </div>
                  <div>
                    <dt>Correo</dt>
                    <dd>
                      <a href="mailto:leandravega@hotmail.com">leandravega@hotmail.com</a>
                    </dd>
                  </div>
                  <div>
                    <dt>Facebook oficial</dt>
                    <dd>
                      <a
                        href="https://www.facebook.com/AlmendraSanJavier/"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        facebook.com/AlmendraSanJavier
                      </a>
                    </dd>
                  </div>
                </dl>

                <table className="hours-table" aria-label="Horario semanal de la sucursal seleccionada">
                  <thead>
                    <tr>
                      <th scope="col">Día</th>
                      <th scope="col">Horario</th>
                    </tr>
                  </thead>
                  <tbody id="branch-hours-body">
                    {branch.schedule.map((d) => (
                      <tr
                        key={d.label}
                        className={d.day === branchStatus.day ? 'is-today' : undefined}
                      >
                        <th scope="row">{d.label}</th>
                        <td className="tabular-num">{d.text}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>

                <div className="inline-actions">
                  <a
                    id="branch-maps-cta"
                    href={`https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(branch.mapQuery)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-primary"
                  >
                    Cómo llegar
                  </a>
                  <a href="mailto:leandravega@hotmail.com" className="btn btn-dark">
                    Escribir correo
                  </a>
                </div>
              </div>

              <div className="panel map-panel">
                <iframe
                  id="branch-map-frame"
                  title={`Mapa de sucursal Almendra ${branch.name}`}
                  src={`https://maps.google.com/maps?q=${encodeURIComponent(branch.mapQuery)}&z=16&output=embed`}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                />
              </div>
            </div>
          </div>
        </section>

        {/* 6. PRE-FOOTER CÁLIDO ESTILO ESSENTIO */}
        <section className="prefooter">
          <div className="prefooter-scrim" aria-hidden="true" />
          <div className="container prefooter-inner">
            <h2 className="prefooter-title">
              Arma tu lista antes de visitar{' '}
              <span className="prefooter-accent">nuestras tiendas</span>.
            </h2>
            <p className="prefooter-sub">
              Reúne juguetes, librería y hogar en un solo lugar, revisa si tu sucursal está abierta ahora y copia tu pedido en segundos.
            </p>
            <button
              type="button"
              className="btn btn-primary btn-lg"
              onClick={(e) => openListDialog(e.currentTarget)}
            >
              <span>Abrir mi lista ({totalItems})</span>
            </button>
          </div>
        </section>
      </main>

      {/* Footer oscuro redondeado + marquesina estilo Essentio */}
      <footer className="site-footer">
        <LogoLoop items={FOOTER_MARQUEE} speed="36s" className="footer-marquee" />

        <div className="container footer-body">
          <div className="footer-top-row">
            <p className="footer-cta-copy">
              Propuesta de catálogo web propio para Almendra con vitrina 3D interactiva.
            </p>
            <a
              href="https://www.facebook.com/AlmendraSanJavier/"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary"
            >
              Seguir en Facebook
            </a>
          </div>

          <div className="footer-divider" />

          <div className="footer-grid">
            <div>
              <div className="footer-brand-row">
                <img
                  src="./assets/logo-almendra.webp"
                  alt=""
                  width="36"
                  height="36"
                  loading="lazy"
                  className="brand-logo"
                />
                <span className="footer-brand">Almendra</span>
              </div>
              <p className="footer-disclaimer">
                Precios, fotos y horarios tomados de publicaciones públicas de Almendra con fines de demostración.
              </p>
            </div>

            <nav className="footer-nav" aria-label="Navegación pie de página">
              <a href="#destacados">Inicio</a>
              <a href="#nosotros">Tiendas</a>
              <a href="#cursos">Cursos</a>
              <a href="#catalogo">Catálogo</a>
              <a href="#sucursales">Horarios</a>
              <a href="../">Más demos</a>
            </nav>

            <div className="footer-contact">
              <p>Miraflores 1380, San Javier</p>
              <p>Independencia 699-B, Linares</p>
              <p><a href="mailto:leandravega@hotmail.com">leandravega@hotmail.com</a></p>
              <p className="footer-credit">
                Diseño y desarrollo:{' '}
                <a href="https://cr1sdev.github.io/" target="_blank" rel="noopener noreferrer">
                  Cristóbal Soto (@Cr1sDEV)
                </a>
              </p>
            </div>
          </div>
        </div>
      </footer>

      {/* Product Detail Dialog (Modern Web Guidance: closedby="any" + Safari fallback) */}
      <dialog
        ref={productDialogRef}
        className="modal-dialog"
        id="product-dialog"
        closedby="any"
        aria-labelledby="dialog-title"
        onClose={handleDialogClose}
      >
        <div className="dialog-sheet">
          <div className="dialog-header">
            <h2 id="dialog-title">{selectedProduct?.name || 'Producto'}</h2>
            <button
              type="button"
              className="icon-btn"
              id="product-dialog-close"
              aria-label="Cerrar detalle"
              onClick={() => productDialogRef.current?.close()}
            >
              <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" aria-hidden="true">
                <path d="M6 6l12 12M18 6L6 18" />
              </svg>
            </button>
          </div>
          {selectedProduct && (
            <>
              <div className="dialog-body">
                <img
                  id="dialog-img"
                  src={selectedProduct.image}
                  alt={selectedProduct.name}
                  width="640"
                  height="480"
                />
                <div>
                  <p className="dialog-cat">{selectedProduct.categoryLabel}</p>
                  <p className="dialog-price tabular-num">{formatCLP(selectedProduct.price)}</p>
                  {selectedProduct.coursePrice && (
                    <p className="offer-pill tabular-num dialog-offer">
                      Precio Cursos: {formatCLP(selectedProduct.coursePrice)}
                    </p>
                  )}
                  <p className="dialog-desc">{selectedProduct.desc}</p>
                </div>
              </div>
              <div className="dialog-footer">
                <button
                  type="button"
                  className="btn btn-primary"
                  id="dialog-add-btn"
                  onClick={() => {
                    addToList(selectedProduct.id);
                    productDialogRef.current?.close();
                  }}
                >
                  Agregar a mi lista
                </button>
                <a
                  href="https://www.facebook.com/AlmendraSanJavier/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-dark"
                >
                  Consultar en Facebook
                </a>
              </div>
            </>
          )}
        </div>
      </dialog>

      {/* Shopping List Dialog */}
      <dialog
        ref={listDialogRef}
        className="modal-dialog"
        id="list-dialog"
        closedby="any"
        aria-labelledby="list-dialog-title"
        onClose={handleDialogClose}
      >
        <div className="dialog-sheet">
          <div className="dialog-header">
            <h2 id="list-dialog-title">Mi lista para tienda</h2>
            <button
              type="button"
              className="icon-btn"
              id="list-dialog-close"
              aria-label="Cerrar mi lista"
              onClick={() => listDialogRef.current?.close()}
            >
              <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" aria-hidden="true">
                <path d="M6 6l12 12M18 6L6 18" />
              </svg>
            </button>
          </div>
          <div className="dialog-body dialog-body--stack">
            <div className="list-items" id="list-items-container">
              {listEntries.items.length === 0 ? (
                <p className="panel-note">Aún no agregas productos a tu lista.</p>
              ) : (
                listEntries.items.map(({ product, qty }) => (
                  <div key={product.id} className="list-item-row">
                    <div>
                      <div className="list-item-name">{product.name}</div>
                      <div className="list-item-sub tabular-num">
                        {formatCLP(product.price)} c/u
                      </div>
                    </div>
                    <div className="list-qty-controls">
                      <button
                        type="button"
                        className="qty-btn"
                        aria-label={`Quitar uno de ${product.name}`}
                        onClick={() => changeQty(product.id, -1)}
                      >
                        -
                      </button>
                      <span className="tabular-num">{qty}</span>
                      <button
                        type="button"
                        className="qty-btn"
                        aria-label={`Sumar uno de ${product.name}`}
                        onClick={() => changeQty(product.id, 1)}
                      >
                        +
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>

            <div className="list-total-row">
              <span>Total estimado</span>
              <span className="list-total-amount tabular-num" id="list-total-amount">
                {formatCLP(listEntries.total)}
              </span>
            </div>

            <p className="panel-note">
              Al activar su web propia, el botón de envío se conecta directo al WhatsApp comercial de Almendra. Por ahora puedes copiar tu lista o enviarla por correo.
            </p>
          </div>

          <div className="dialog-footer">
            <button
              type="button"
              className="btn btn-primary"
              id="copy-list-btn"
              onClick={handleCopyList}
            >
              {copyLabel}
            </button>
            <a href={mailtoHref} className="btn btn-dark" id="email-list-btn">
              Enviar por correo
            </a>
            <button
              type="button"
              className="btn btn-ghost-dark"
              id="clear-list-btn"
              onClick={clearList}
            >
              Vaciar
            </button>
          </div>
        </div>
      </dialog>

      {/* Mobile Fixed Bottom Bar */}
      <div className="mobile-bottom-bar" role="region" aria-label="Acciones rápidas">
        <button
          type="button"
          className="btn-cart-pill btn-cart-pill--flex"
          id="mobile-open-list"
          onClick={(e) => openListDialog(e.currentTarget)}
        >
          <span>Mi lista</span>
          <span className="cart-badge tabular-num">{totalItems}</span>
        </button>
        <a
          href="https://www.facebook.com/AlmendraSanJavier/"
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn-dark"
        >
          Facebook
        </a>
      </div>
    </>
  );
}
