import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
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
import BlurText from './components/reactbits/BlurText.jsx';
import CountUp from './components/reactbits/CountUp.jsx';
import Magnet from './components/reactbits/Magnet.jsx';
import ClickSpark from './components/reactbits/ClickSpark.jsx';
import SpotlightCard from './components/reactbits/SpotlightCard.jsx';
import RotatingText from './components/reactbits/RotatingText.jsx';
import ShinyText from './components/reactbits/ShinyText.jsx';
import GlareHover from './components/reactbits/GlareHover.jsx';
import StarBorder from './components/reactbits/StarBorder.jsx';
import LogoLoop from './components/reactbits/LogoLoop.jsx';

const HERO_MARQUEE_ITEMS = [
  'San Javier · Miraflores 1380',
  'Linares · Independencia 699-B',
  'Precios especiales Cursos',
  'Juguetes y novedades',
  'Hogar e iluminación',
  'Librería y papelería',
  'Desde 2014 en el Maule',
  '37.000 seguidores en Facebook',
];

const HERO_ROTATING_PHRASES = [
  'jugar en 3D',
  'renovar tu hogar',
  'armar tu curso',
  'ahorrar hoy',
];

const CATEGORIES = [
  { key: 'all', label: 'Todos' },
  { key: 'juguetes', label: 'Juguetes y novedades' },
  { key: 'hogar', label: 'Hogar e iluminación' },
  { key: 'libreria', label: 'Librería y papelería' },
  { key: 'cursos', label: 'Con precio Cursos', isOffer: true },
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
  const [activeFeaturedKey, setActiveFeaturedKey] = useState('camion');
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
  const lastTriggerRef = useRef(null);
  const menuToggleRef = useRef(null);
  const menuCloseRef = useRef(null);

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

  // Header scroll state
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Live branch status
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

  // Mobile drawer scroll lock & Escape key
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
    const prodId = FEATURED_3D[activeFeaturedKey]?.id || 'camion-mixer';
    addToList(prodId);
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

  const scrollToSection = useCallback((id) => {
    const el = document.getElementById(id);
    if (!el) return;
    const y = el.getBoundingClientRect().top + window.scrollY - 68;
    window.scrollTo({ top: Math.max(0, y), behavior: 'smooth' });
  }, []);

  const jumpToCourses = () => {
    setActiveCategory('cursos');
    scrollToSection('catalogo');
  };

  const activeFeatured = FEATURED_3D[activeFeaturedKey] || FEATURED_3D.camion;
  const activeFeaturedProduct = useMemo(
    () => PRODUCTS.find((p) => p.id === activeFeatured.id) || PRODUCTS[0],
    [activeFeatured.id]
  );

  return (
    <>
      <a className="skip-link" href="#contenido-principal">
        Ir al contenido principal
      </a>

      {/* Header */}
      <header className={`site-header${scrolled ? ' is-scrolled' : ''}`} id="site-header">
        <div className="container header-inner">
          <a href="#destacados" className="brand" aria-label="Almendra, volver al inicio">
            <span className="brand-wordmark">Almendra</span>
            <span className="brand-city">San Javier · Linares</span>
          </a>

          <nav className="site-nav" aria-label="Navegación principal">
            <a href="#destacados">Destacados 3D</a>
            <a href="#catalogo">Catálogo</a>
            <a href="#cursos">Cursos</a>
            <a href="#sucursales">Sucursales</a>
          </nav>

          <div className="header-actions">
            <a
              href="#sucursales"
              className={`live-status ${branchStatus.open ? 'is-open-now' : 'is-closed-now'}`}
              id="header-status"
              aria-live="polite"
            >
              <span className="live-indicator" aria-hidden="true" />
              <span className="status-text">{branchStatus.shortText}</span>
            </a>

            <button
              type="button"
              className="btn btn-secondary btn-sm"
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
                strokeWidth="1.7"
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
              <span className="list-count" id="header-list-count">
                <CountUp
                  to={totalItems}
                  from={totalItems}
                  duration={0.28}
                  separator=""
                  startWhenVisible={false}
                />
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
                strokeWidth="1.7"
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
            <span className="brand-wordmark">Almendra</span>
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
                strokeWidth="1.7"
                strokeLinecap="round"
                aria-hidden="true"
              >
                <path d="M6 6l12 12M18 6L6 18" />
              </svg>
            </button>
          </div>

          <nav className="mobile-drawer-links" aria-label="Enlaces móviles">
            <a href="#destacados" onClick={() => setDrawerOpen(false)}>
              Productos destacados 3D
            </a>
            <a href="#catalogo" onClick={() => setDrawerOpen(false)}>
              Catálogo completo
            </a>
            <a href="#cursos" onClick={() => setDrawerOpen(false)}>
              Precios para cursos
            </a>
            <a href="#sucursales" onClick={() => setDrawerOpen(false)}>
              Sucursales y horarios
            </a>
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
            <a href="mailto:leandravega@hotmail.com" className="btn btn-secondary btn-full">
              Escribir por correo
            </a>
            <p className="drawer-address">San Javier · Linares, Maule</p>
          </div>
        </div>
      </div>

      <main id="contenido-principal">
        {/* 1. APARTADO DE INICIO: MASTHEAD + VITRINA 3D + DOCK + CINTA */}
        <section className="hero" id="destacados">
          <div className="container">
            <div className="hero-masthead">
              <div className="hero-top-row">
                <span className="hero-eyebrow-pill">
                  <ShinyText
                    text="Outlet y bazar · San Javier y Linares"
                    speed={4}
                  />
                </span>
                <span className="hero-social-proof tabular-num">
                  Desde 2014 · 37.000 seguidores en Facebook
                </span>
              </div>

              <h1 className="hero-title">
                <SplitText
                  text="Productos destacados"
                  className="hero-title-line"
                  delay={48}
                  duration={0.36}
                  splitBy="words"
                  as="span"
                />
                <span className="hero-title-row">
                  <span>para</span>
                  <RotatingText
                    texts={HERO_ROTATING_PHRASES}
                    interval={2800}
                    className="hero-rotating-pill"
                  />
                </span>
              </h1>

              <BlurText
                text="Gira las novedades en 3D, compara precios reales de tienda y arma tu lista antes de pasar."
                className="hero-subtitle"
                delay={24}
                duration={0.32}
                as="p"
              />
            </div>

            <div className="hero-showcase">
              <Stage3D activeKey={activeFeaturedKey} />

              <aside className="hero-dock" aria-label="Selector de productos destacados 3D">
                <div className="hero-dock-head">
                  <span className="hero-dock-title">Elige un destacado</span>
                  <span className="hero-dock-count tabular-num">01–03</span>
                </div>

                <div
                  className="featured-picker"
                  role="tablist"
                  aria-label="Seleccionar producto destacado en 3D"
                  id="featured-picker"
                >
                  {FEATURED_KEYS.map((key) => {
                    const f = FEATURED_3D[key];
                    const active = activeFeaturedKey === key;
                    return (
                      <GlareHover key={key} className="featured-glare-wrap">
                        <button
                          type="button"
                          className={`featured-tab${active ? ' is-active' : ''}`}
                          role="tab"
                          aria-selected={active}
                          data-model={key}
                          onClick={() => setActiveFeaturedKey(key)}
                        >
                          <span className="featured-tab-num tabular-num">{f.num}</span>
                          <span className="featured-tab-copy">
                            <span className="featured-tab-name">{f.shortName}</span>
                            <span className="featured-tab-spec">{f.spec}</span>
                          </span>
                          <span className="featured-tab-price tabular-num">{f.price}</span>
                        </button>
                      </GlareHover>
                    );
                  })}
                </div>

                <p className="hero-dock-desc" id="stage-model-desc">
                  {activeFeatured.desc}
                </p>

                <div className="hero-dock-actions">
                  <Magnet padding={28} magnetStrength={6} className="hero-magnet-full">
                    <ClickSpark sparkColor="#1D4ED8" sparkRadius={28} sparkCount={8} className="hero-spark-full">
                      <StarBorder speed="4.5s" className="hero-star-full">
                        <button
                          type="button"
                          className="btn btn-primary btn-lg btn-full"
                          id="hero-add-featured"
                          onClick={handleHeroAdd}
                        >
                          {heroAdded ? 'Agregado a tu lista' : 'Agregar a mi lista'}
                        </button>
                      </StarBorder>
                    </ClickSpark>
                  </Magnet>

                  <div className="hero-secondary-ctas">
                    <button
                      type="button"
                      className="btn btn-secondary btn-sm"
                      id="hero-view-detail"
                      onClick={(e) => openProductDialog(activeFeaturedProduct, e.currentTarget)}
                    >
                      Ver ficha
                    </button>
                    <button
                      type="button"
                      className="btn btn-ghost btn-sm"
                      onClick={() => scrollToSection('catalogo')}
                    >
                      Explorar catálogo
                    </button>
                  </div>
                </div>
              </aside>
            </div>
          </div>

          <LogoLoop items={HERO_MARQUEE_ITEMS} speed="34s" className="hero-ribbon" />
        </section>

        {/* 2. CATÁLOGO CON IMÁGENES REALES */}
        <section className="section section--surface" id="catalogo">
          <div className="container">
            <div className="catalog-head">
              <div className="section-head">
                <p className="section-kicker">Catálogo en tienda</p>
                <h2 className="section-title">Fotos reales y precios publicados</h2>
                <p className="section-lead">
                  Filtra por categoría, busca un artículo o revisa los productos con tarifa especial para cursos.
                </p>
              </div>

              <div className="catalog-search-wrap">
                <label htmlFor="catalog-search" className="sr-only">
                  Buscar producto
                </label>
                <input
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
                    {cat.label}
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
                filteredProducts.map((p) => {
                  const isAdded = Boolean(addedIds[p.id]);
                  return (
                    <SpotlightCard key={p.id} className="product-card" tilt>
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
                            <span className="price-course tabular-num">
                              Cursos {formatCLP(p.coursePrice)}
                            </span>
                          )}
                        </div>

                        <ClickSpark sparkColor="#1D4ED8" sparkRadius={22} sparkCount={8}>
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
                  );
                })
              )}
            </div>

            <p className="footnote">
              Precios y disponibilidad referenciales tomados de publicaciones recientes en Facebook de Almendra. Confirma stock vigente en tienda.
            </p>
          </div>
        </section>

        {/* 3. DESCUENTOS PARA CURSOS Y TRAYECTORIA */}
        <section className="section" id="cursos">
          <div className="container courses-grid">
            <div>
              <p className="section-kicker section-kicker--offer">Apoderados y colegios</p>
              <h2 className="section-title">Precios especiales para cursos</h2>
              <p className="section-lead">
                En artículos seleccionados como puzzles, squishies y burbujas, Almendra publica tarifa rebajada para compras de curso completo.
              </p>

              <div className="stats-row">
                <div>
                  <p className="stat-value">
                    <CountUp to={2014} from={2000} duration={0.7} separator="" />
                  </p>
                  <p className="stat-label">En el Maule desde</p>
                </div>
                <div>
                  <p className="stat-value">
                    <CountUp to={37000} from={30000} duration={0.85} separator="." />
                  </p>
                  <p className="stat-label">Seguidores en Facebook</p>
                </div>
                <div>
                  <p className="stat-value">
                    <CountUp to={2} from={0} duration={0.5} separator="" />
                  </p>
                  <p className="stat-label">Sucursales físicas</p>
                </div>
              </div>

              <div className="inline-actions">
                <Magnet padding={30} magnetStrength={5}>
                  <button
                    type="button"
                    className="btn btn-primary"
                    id="filter-courses-cta"
                    onClick={jumpToCourses}
                  >
                    Ver productos con precio Cursos
                  </button>
                </Magnet>
                <a
                  href="https://www.facebook.com/AlmendraSanJavier/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-secondary"
                >
                  Consultar por Facebook
                </a>
              </div>
            </div>

            <div className="panel courses-board" aria-label="Tarifas publicadas para cursos">
              <div className="courses-board-head">
                <span className="courses-board-title">Ejemplos tarifa Cursos</span>
                <span className="price-course">Descuento real</span>
              </div>
              <ul className="courses-board-list">
                {PRODUCTS.filter((p) => Boolean(p.coursePrice)).map((p) => (
                  <li key={p.id}>
                    <button
                      type="button"
                      className="courses-board-item"
                      onClick={(e) => openProductDialog(p, e.currentTarget)}
                    >
                      <img
                        src={p.image}
                        alt={p.name}
                        width="64"
                        height="48"
                        loading="lazy"
                      />
                      <span className="courses-board-copy">
                        <span className="courses-board-name">{p.name}</span>
                        <span className="courses-board-cat">{p.categoryLabel}</span>
                      </span>
                      <span className="courses-board-prices tabular-num">
                        <span className="courses-board-old">{formatCLP(p.price)}</span>
                        <span className="courses-board-new">{formatCLP(p.coursePrice)}</span>
                      </span>
                    </button>
                  </li>
                ))}
              </ul>
              <p className="courses-board-foot">
                100 % recomendado en Facebook · Retiro directo en San Javier y Linares según disponibilidad.
              </p>
            </div>
          </div>
        </section>

        {/* 4. SUCURSALES Y HORARIOS EN VIVO */}
        <section className="section section--surface" id="sucursales">
          <div className="container">
            <div className="branches-top">
              <div className="section-head">
                <p className="section-kicker">Dos sucursales en el Maule</p>
                <h2 className="section-title">Horarios en vivo en hora de Chile</h2>
                <p className="section-lead">
                  Cambia entre San Javier y Linares para ver el estado actual de atención, dirección exacta y cómo llegar.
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
                <div
                  className={`branch-status-row ${branchStatus.open ? 'is-open-now' : 'is-closed-now'}`}
                  id="branch-live-banner"
                  aria-live="polite"
                >
                  <span className="live-indicator" aria-hidden="true" />
                  <span id="branch-live-text">{branchStatus.detailText}</span>
                </div>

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

                <div className="inline-actions branch-actions">
                  <a
                    id="branch-maps-cta"
                    href={`https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(branch.mapQuery)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-primary"
                  >
                    Cómo llegar
                  </a>
                  <a href="mailto:leandravega@hotmail.com" className="btn btn-secondary">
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
      </main>

      {/* Footer */}
      <footer className="site-footer">
        <div className="container">
          <p className="proposal-note">
            Propuesta de catálogo web con dominio propio (almendramaule.cl) y vitrina 3D Meshy. Muestra por @Cr1sDEV
          </p>

          <div className="footer-grid">
            <div>
              <p className="footer-brand">Almendra · San Javier y Linares</p>
              <p>Miraflores 1380, San Javier · Independencia 699-B, Linares</p>
              <p className="footer-disclaimer">
                Precios, fotos y horarios tomados de publicaciones públicas de Almendra con fines de demostración.
              </p>
            </div>

            <nav className="footer-nav" aria-label="Navegación pie de página">
              <a href="#destacados">Destacados 3D</a>
              <a href="#catalogo">Catálogo</a>
              <a href="#cursos">Cursos</a>
              <a href="#sucursales">Sucursales</a>
            </nav>

            <div className="footer-credits">
              <p>
                Diseño y desarrollo:{' '}
                <a href="https://cr1sdev.github.io/" target="_blank" rel="noopener noreferrer">
                  Cristóbal Soto (@Cr1sDEV)
                </a>
              </p>
              <a href="../" className="footer-back">
                Ver más demos
              </a>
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
              <svg
                viewBox="0 0 24 24"
                width="18"
                height="18"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.7"
                strokeLinecap="round"
                aria-hidden="true"
              >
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
                <div className="dialog-info">
                  <p className="dialog-cat">{selectedProduct.categoryLabel}</p>
                  <p className="dialog-price tabular-num">{formatCLP(selectedProduct.price)}</p>
                  {selectedProduct.coursePrice && (
                    <p className="dialog-course-price tabular-num">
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
                  className="btn btn-secondary"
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
              <svg
                viewBox="0 0 24 24"
                width="18"
                height="18"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.7"
                strokeLinecap="round"
                aria-hidden="true"
              >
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
              <span className="list-total-amount" id="list-total-amount">
                <CountUp
                  to={listEntries.total}
                  from={listEntries.total}
                  duration={0.35}
                  prefix="$"
                  separator="."
                  startWhenVisible={false}
                />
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
            <a href={mailtoHref} className="btn btn-secondary" id="email-list-btn">
              Enviar por correo
            </a>
            <button
              type="button"
              className="btn btn-secondary"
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
          className="btn btn-primary"
          id="mobile-open-list"
          onClick={(e) => openListDialog(e.currentTarget)}
        >
          <span>Mi lista</span>
          <span className="list-count list-count--inv tabular-num">{totalItems}</span>
        </button>
        <a
          href="https://www.facebook.com/AlmendraSanJavier/"
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn-secondary"
        >
          Ir a Facebook
        </a>
      </div>
    </>
  );
}
