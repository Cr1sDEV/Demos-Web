import React, { lazy, Suspense, useEffect, useState, useRef } from 'react'
import { createRoot } from 'react-dom/client'
import {
  Phone,
  MapPin,
  Navigation,
  Clock3,
  ArrowRight,
  ArrowUpRight,
  ClipboardList,
  Search,
  Box,
  Menu,
  X,
  Plus,
  Minus,
  ArrowLeft,
  Download,
  Check,
  Copy,
  ChevronDown,
  Trash2,
  RotateCcw,
  ZoomIn,
  ZoomOut,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react'
import {
  phone,
  number,
  address,
  maps,
  turns,
  community,
  categories,
  products,
  normalize,
  hours,
  today,
} from './data'
import store from './fachada.webp'
import './style.css'
const loadShop = () => import('./Shop').catch(() => ({ default: StaticShop }))
function StaticShop({ setAvailable }) {
  useEffect(() => setAvailable(false), [setAvailable])
  return <img src={store} alt="Fachada ilustrativa de Farmacia Gaete" />
}
const Shop = lazy(loadShop)
const loadProducts = () => import('./ProductStage').catch(() => ({ default: StaticProduct }))
const ProductStage = lazy(loadProducts)
function StaticProduct({ onFallback }) {
  useEffect(() => onFallback(true), [onFallback])
  return null
}
const ext = { target: '_blank', rel: 'noopener noreferrer' }
const icons = { size: 20, strokeWidth: 1.9 }
function Logo() {
  return (
    <a href="#inicio" className="logo" aria-label="Farmacia Gaete, inicio">
      <svg viewBox="0 0 48 48" width="44" height="44" fill="currentColor" aria-hidden="true">
        <path d="M19 1h10c2.2 0 4 1.8 4 4v10h10c2.2 0 4 1.8 4 4v10c0 2.2-1.8 4-4 4H33v10c0 2.2-1.8 4-4 4H19c-2.2 0-4-1.8-4-4V33H5c-2.2 0-4-1.8-4-4V19c0-2.2 1.8-4 4-4h10V5c0-2.2 1.8-4 4-4Z" />
        <path
          fill="white"
          d="M24 33C20 29 13.5 25.5 13.5 20a5.6 5.6 0 0 1 10.5-2.7A5.6 5.6 0 0 1 34.5 20c0 5.5-6.5 9-10.5 13Z"
        />
      </svg>
      <span>
        Farmacia <b>Gaete</b>
      </span>
    </a>
  )
}
const links = [
  ['Inicio', 'inicio'],
  ['Productos', 'productos'],
  ['Horarios', 'horarios'],
  ['Ubicación', 'ubicacion'],
]
function Nav({ close }) {
  const [active, setActive] = useState('inicio')
  useEffect(() => {
    function update() {
      const current = links
        .filter(([, id]) => document.getElementById(id)?.getBoundingClientRect().top < innerHeight * 0.38)
        .at(-1)
      setActive(
        location.hash === '#horarios' && current?.[1] === 'ubicacion' ? 'horarios' : current?.[1] || 'inicio',
      )
    }
    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('hashchange', update)
    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('hashchange', update)
    }
  }, [])
  return (
    <nav aria-label="Principal">
      {links.map(([title, id]) => (
        <a key={id} href={'#' + id} aria-current={active === id ? 'location' : undefined} onClick={close}>
          {title}
        </a>
      ))}
    </nav>
  )
}
function Header({ open, count }) {
  return (
    <header>
      <div className="wrap bar">
        <button className="circle hamburger" aria-label="Abrir menú" onClick={() => open('menu')}>
          <Menu />
        </button>
        <Logo />
        <Nav />
        <div className="tools">
          <button aria-label="Buscar productos" className="circle" onClick={() => open('search')}>
            <Search />
          </button>
          <button
            className="mylist"
            onClick={() => open('list')}
            aria-label={'Mi lista, ' + count + ' unidades'}
          >
            <ClipboardList {...icons} />
            <span>Mi lista</span>
            {count > 0 && <b key={count}>{count}</b>}
          </button>
        </div>
      </div>
    </header>
  )
}
function Hero({ open }) {
  return (
    <section className="hero" aria-label="Farmacia Gaete">
      <div className="intro">
        <a className="place" href="#ubicacion">
          <MapPin size={18} />
          San Javier de Loncomilla
        </a>
        <h1>
          Farmacia
          <br /> Gaete
        </h1>
        <p>
          Encuéntranos en <strong>Arturo Prat 2464</strong>. Llámanos para consultar precios y disponibilidad
          antes de venir.
        </p>
        <div className="actions">
          <a className="primary" href={phone}>
            <Phone {...icons} />
            Llamar ahora
          </a>
          <a className="secondary" href={maps} {...ext}>
            <Navigation {...icons} />
            Cómo llegar
          </a>
        </div>
      </div>
      <div className="scene">
        <img
          src={store}
          fetchPriority="high"
          width="1920"
          height="819"
          alt="Ilustración de una farmacia con toldo a rayas y una bicicleta amarilla"
        />
        <button className="view3d" onClick={() => open('model')} onPointerEnter={loadShop} onFocus={loadShop}>
          <Box size={19} />
          Ver en 3D
        </button>
      </div>
    </section>
  )
}
function CatalogIntro({ open }) {
  return (
    <section id="productos" className="wrap categories">
      <div className="heading">
        <h2>Explora por categoría</h2>
        <button className="link" onClick={() => open('catalog')}>
          Ver todo
        </button>
      </div>
      <div className="tiles">
        {categories.map((cat, i) => (
          <button className={'tile t' + i} key={cat} onClick={() => open('catalog', i)}>
            <img src={products[i * 4].image} alt="" width="260" height="260" />
            <span>{cat}</span>
            <i>
              <ArrowRight {...icons} />
            </i>
          </button>
        ))}
      </div>
      <p className="muted">
        Explora 16 productos de ejemplo en 3D. Confirma la disponibilidad con la farmacia.
      </p>
    </section>
  )
}
function CopyAddress() {
  const [status, setStatus] = useState('Copiar dirección')
  useEffect(() => {
    if (status === 'Copiar dirección') return
    const timer = setTimeout(() => setStatus('Copiar dirección'), 4000)
    return () => clearTimeout(timer)
  }, [status])
  return (
    <button
      className="link"
      aria-live="polite"
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(address)
          setStatus('Dirección copiada')
        } catch {
          setStatus('Selecciona la dirección para copiarla')
        }
      }}
    >
      {status === 'Dirección copiada' ? <Check size={17} /> : <Copy size={17} />}
      {status}
    </button>
  )
}
function Visit() {
  const [day, refresh] = useState(today)
  useEffect(() => {
    const timer = setInterval(() => refresh(today()), 60000)
    return () => clearInterval(timer)
  }, [])
  return (
    <div className="visit">
      <div className="wrap visitgrid">
        <section id="horarios">
          <h2>
            <Clock3 />
            Horarios
          </h2>
          <dl>
            {hours.map(([name, range], group) => (
              <div key={name}>
                <dt>
                  {name}
                  {group === day && <span>Hoy</span>}
                </dt>
                <dd>{range}</dd>
              </div>
            ))}
          </dl>
          <p className="muted">
            Horarios de referencia. <a href={phone}>Llama para confirmar</a>, especialmente en días festivos.
          </p>
          <a href={turns} {...ext} className="link">
            Buscar farmacia de turno en Minsal <ArrowUpRight size={18} />
          </a>
        </section>
        <section id="ubicacion">
          <h2>
            <MapPin />
            Ubicación
          </h2>
          <address>
            Arturo Prat 2464
            <br />
            <span>San Javier de Loncomilla, Maule</span>
          </address>
          <a className="local-phone" href={phone}>
            <Phone size={20} />
            {number}
          </a>
          <div className="actions">
            <a className="primary" href={maps} {...ext}>
              <Navigation size={18} />
              Cómo llegar
            </a>
            <CopyAddress />
          </div>
        </section>
      </div>
    </div>
  )
}
function Questions() {
  return (
    <section className="wrap faq">
      <h2>Preguntas frecuentes</h2>
      <div>
        <details>
          <summary>
            ¿Cómo consulto por un medicamento?
            <ChevronDown />
          </summary>
          <p>
            Llama al <a href={phone}>{number}</a> con el nombre y la presentación del producto. La farmacia
            puede confirmar el precio, el stock y si necesitas presentar una receta.
          </p>
        </details>
        <details>
          <summary>
            ¿Mi lista reserva los productos?
            <ChevronDown />
          </summary>
          <p>
            La lista te sirve para recordar qué preguntar en el local. Puedes descargarla o consultarla
            durante la llamada. No se envía a la farmacia y se borra al recargar la página.
          </p>
        </details>
        <details>
          <summary>
            ¿Dónde veo el stock de la Farmacia Comunitaria?
            <ChevronDown />
          </summary>
          <p>
            El{' '}
            <a href="https://saludsanjavier.cl/web/" {...ext}>
              Departamento Comunal de Salud de San Javier
            </a>{' '}
            ofrece un{' '}
            <a href={community} {...ext}>
              buscador de la Farmacia Comunitaria
            </a>
            . Sus resultados corresponden al servicio municipal y no indican disponibilidad en Farmacia Gaete.
          </p>
        </details>
      </div>
    </section>
  )
}
function Modal({ title, close, kind, children }) {
  const ref = useRef(null)
  useEffect(() => {
    const dlg = ref.current
    dlg.showModal()
    return () => dlg.close()
  }, [])
  useEffect(() => {
    const dlg = ref.current
    dlg.scrollTop = 0
    const focus = kind === 'search' ? dlg.querySelector('input') : dlg.querySelector('.close')
    focus?.focus({ preventScroll: true })
  }, [kind])
  return (
    <dialog
      ref={ref}
      aria-labelledby={'modal-title-' + kind}
      className={'panel ' + kind}
      onCancel={(e) => {
        e.preventDefault()
        close()
      }}
      onClick={(e) => {
        if (e.target === e.currentTarget) close()
      }}
    >
      <div className="inner">
        <div className="top">
          <h2 id={'modal-title-' + kind}>{title}</h2>
          <button className="circle close" aria-label="Cerrar" onClick={close}>
            <X />
          </button>
        </div>
        {children}
      </div>
    </dialog>
  )
}
function Quantity({ p, qty, change }) {
  return qty ? (
    <div className="counter">
      <button
        aria-label={(qty === 1 ? 'Quitar ' : 'Restar una unidad de ') + p.name}
        onClick={() => change(p.id, -1)}
      >
        {qty === 1 ? <Trash2 size={16} /> : <Minus size={18} />}
      </button>
      <output>{qty}</output>
      <button
        disabled={qty >= 99}
        aria-label={'Sumar una unidad de ' + p.name}
        onClick={() => change(p.id, 1)}
      >
        <Plus size={18} />
      </button>
    </div>
  ) : (
    <button
      className="include"
      onClick={() => change(p.id, 1)}
      aria-label={'Agregar ' + p.name + ' a mi lista'}
    >
      <Plus size={17} />
      Agregar
    </button>
  )
}
function ProductView({ viewer, setViewer, items, change, open }) {
  const { selection, index } = viewer
  const p = selection[index]
  const [fallback, setFallback] = useState(false)
  const step = (delta) =>
    setViewer({ selection, index: (index + delta + selection.length) % selection.length })
  return (
    <Modal title={p.name} kind="product" close={() => setViewer(null)}>
      <div className="product-content">
        <div className="browse">
          {selection.length > 1 && (
            <button className="circle" aria-label="Producto anterior" onClick={() => step(-1)}>
              <ChevronLeft />
            </button>
          )}
          <span aria-live="polite">
            {categories[p.category]} · {index + 1} de {selection.length}
          </span>
          {selection.length > 1 && (
            <button className="circle" aria-label="Producto siguiente" onClick={() => step(1)}>
              <ChevronRight />
            </button>
          )}
        </div>
        {fallback ? (
          <>
            <img src={p.image} alt={p.name} className="static-product" />
            <p className="muted">Vista estática. Este dispositivo no pudo cargar el visor 3D.</p>
          </>
        ) : (
          <Suspense
            fallback={
              <div className="product-scene waiting" role="status">
                Preparando producto en 3D…
              </div>
            }
          >
            <ProductStage product={p} onFallback={setFallback} />
          </Suspense>
        )}
        <div className="product-actions">
          <button className="link" onClick={() => setViewer(null)}>
            <ArrowLeft size={17} />
            Volver
          </button>
          <Quantity p={p} qty={items[p.id]} change={change} />
          <button
            className="link"
            onClick={() => {
              setViewer(null)
              open('list')
            }}
          >
            <ClipboardList size={18} />
            Mi lista
          </button>
        </div>
        <p className="sample-note">Modelo ilustrativo. Consulta disponibilidad en la farmacia.</p>
      </div>
    </Modal>
  )
}
function Catalog({ items, change, count, filter, setFilter, query, setQuery, open, setViewer }) {
  const words = normalize(query).split(/\s+/)
  const results = products.filter(
    (p) => (filter === -1 || p.category === filter) && words.every((w) => p.keywords.includes(w)),
  )
  return (
    <>
      <div className="finder">
        <Search size={21} />
        <input
          type="search"
          value={query}
          aria-label="Buscar por producto"
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Buscar jabón, vendas…"
        />
      </div>
      <div className="filters">
        {['Todos', ...categories].map((label, i) => (
          <button key={label} onClick={() => setFilter(i - 1)} aria-pressed={filter === i - 1}>
            {label}
          </button>
        ))}
      </div>
      <p className="muted" role="status">
        {results.length} {results.length === 1 ? 'producto de ejemplo' : 'productos de ejemplo'}. Consulta
        precio y stock por teléfono.
      </p>
      {results.length ? (
        <div className="goods">
          {results.map((p, index) => (
            <article key={p.id}>
              <button
                className="product-button"
                aria-label={'Ver ' + p.name + ' en 3D'}
                onClick={() => setViewer({ selection: results, index })}
                onPointerEnter={loadProducts}
                onFocus={loadProducts}
              >
                <img width="120" height="120" alt="" src={p.image} />
                <span className="product-name">{p.name}</span>
                <span className="preview-label">
                  <Box size={16} />
                  Ver en 3D
                </span>
              </button>
              <Quantity p={p} qty={items[p.id]} change={change} />
            </article>
          ))}
        </div>
      ) : (
        <div className="empty">
          <p>No hay coincidencias en esta selección.</p>
          <button
            className="secondary"
            onClick={() => {
              setFilter(-1)
              setQuery('')
            }}
          >
            Mostrar todos
          </button>
        </div>
      )}
      <div className="bottom">
        <a href={phone} className="link">
          <Phone size={18} />
          Llamar
        </a>
        <button className="primary" onClick={() => open('list')}>
          <ClipboardList {...icons} />
          Mi lista ({count})
        </button>
      </div>
    </>
  )
}
function List({ items, change, open, setViewer }) {
  const selected = products.filter((p) => items[p.id])
  const [undo, setUndo] = useState(null)
  const restore = products.find((p) => p.id === undo)
  const download = () => {
    const text = [
      'Farmacia Gaete · Lista de consulta',
      address,
      number,
      '',
      ...selected.map((p) => items[p.id] + ' × ' + p.name),
      '',
      'Consulta precio y disponibilidad. Esta lista no es una reserva.',
    ].join('\r\n')
    const link = document.createElement('a')
    link.href = URL.createObjectURL(new Blob(['\uFEFF', text], { type: 'text/plain;charset=utf-8' }))
    link.download = 'Mi lista - Farmacia Gaete.txt'
    link.click()
    setTimeout(() => URL.revokeObjectURL(link.href), 2000)
  }
  return (
    <>
      {restore && (
        <div className="undo" role="status">
          Se quitó {restore.name.toLowerCase()}
          <button
            className="link"
            onClick={() => {
              change(undo, 1)
              setUndo(null)
            }}
          >
            Deshacer
          </button>
        </div>
      )}
      {selected.length ? (
        <>
          <p className="muted">
            Ten esta lista a mano para llamar o visitar la farmacia. No se envía ni reserva productos.
          </p>
          {selected.map((p, index) => (
            <div className="row" key={p.id}>
              <button
                className="list-preview"
                aria-label={'Ver ' + p.name + ' en 3D'}
                onClick={() => setViewer({ selection: selected, index })}
              >
                <img width="68" height="68" src={p.image} alt="" />
                <span>
                  {p.name}
                  <small className="preview-label">
                    <Box size={14} />
                    Ver en 3D
                  </small>
                </span>
              </button>
              <Quantity
                p={p}
                qty={items[p.id]}
                change={(id, delta) => {
                  if (items[id] + delta === 0) setUndo(id)
                  change(id, delta)
                }}
              />
            </div>
          ))}
          <button className="link" onClick={() => open('continue')}>
            <ArrowLeft size={17} />
            Seguir explorando
          </button>
          <p className="muted">Descárgala antes de recargar o cerrar esta página.</p>
          <div className="actions">
            <button className="secondary" onClick={download}>
              <Download size={18} />
              Descargar lista
            </button>
            <a className="primary" href={phone}>
              <Phone size={18} />
              Llamar a Gaete
            </a>
          </div>
        </>
      ) : (
        <div className="empty">
          <ClipboardList size={40} />
          <h3>Tu lista está vacía</h3>
          <p>Agrega los productos que quieras consultar en la farmacia.</p>
          <button className="primary" onClick={() => open('catalog')}>
            Explorar productos
          </button>
        </div>
      )}
    </>
  )
}
function Model() {
  const [camera, setCamera] = useState({ angle: 0, zoom: 1 })
  const [available, setAvailable] = useState(true)
  return (
    <>
      <Suspense fallback={<div className="drawing">Preparando la maqueta…</div>}>
        <Shop camera={camera} setCamera={setCamera} available={available} setAvailable={setAvailable} />
      </Suspense>
      {available && (
        <div className="model-tools">
          <button
            className="circle"
            aria-label="Girar a la izquierda"
            onClick={() => setCamera((c) => ({ ...c, angle: c.angle - 0.55 }))}
          >
            <ArrowLeft />
          </button>
          <button
            className="circle"
            aria-label="Alejar"
            disabled={camera.zoom <= 0.8}
            onClick={() => setCamera((c) => ({ ...c, zoom: Math.max(0.8, c.zoom - 0.2) }))}
          >
            <ZoomOut />
          </button>
          <button
            className="circle"
            aria-label="Restablecer vista"
            onClick={() => setCamera({ angle: 0, zoom: 1 })}
          >
            <RotateCcw />
          </button>
          <button
            className="circle"
            aria-label="Acercar"
            disabled={camera.zoom >= 1.6}
            onClick={() => setCamera((c) => ({ ...c, zoom: Math.min(1.6, c.zoom + 0.2) }))}
          >
            <ZoomIn />
          </button>
          <button
            className="circle"
            aria-label="Girar a la derecha"
            onClick={() => setCamera((c) => ({ ...c, angle: c.angle + 0.55 }))}
          >
            <ArrowRight />
          </button>
        </div>
      )}
      <p className="muted">
        {available ? 'Arrastra para girar. ' : 'Vista estática. '}Maqueta ilustrativa de la farmacia. La
        fachada real puede ser distinta.
      </p>
      <a href={maps} {...ext} className="primary">
        <Navigation {...icons} />
        Cómo llegar
      </a>
    </>
  )
}
const titles = {
  menu: 'Menú',
  catalog: 'Productos',
  search: 'Buscar productos',
  list: 'Mi lista',
  model: 'Farmacia Gaete en 3D',
}
function App() {
  const [panel, show] = useState(() => (location.hash === '#catalogo-3d' ? 'catalog' : ''))
  const [viewer, setViewer] = useState(null)
  const [items, setItems] = useState({})
  const [filter, setFilter] = useState(-1)
  const [query, setQuery] = useState('')
  const count = Object.values(items).reduce((a, b) => a + b, 0)
  const change = (id, delta) =>
    setItems((old) => ({ ...old, [id]: Math.max(0, Math.min(99, (old[id] || 0) + delta)) }))
  const close = () => {
    if (location.hash === '#catalogo-3d')
      history.replaceState(null, '', location.pathname + location.search + '#productos')
    show('')
  }
  useEffect(() => {
    function visit() {
      if (location.hash === '#catalogo-3d') {
        setViewer(null)
        setQuery('')
        setFilter(-1)
        show('catalog')
      }
    }
    window.addEventListener('hashchange', visit)
    return () => window.removeEventListener('hashchange', visit)
  }, [])
  function open(kind, category = -1) {
    if (kind === 'catalog' || kind === 'search') {
      setFilter(category)
      setQuery('')
    }
    show(kind === 'continue' ? 'catalog' : kind)
  }
  return (
    <>
      <div id="inicio" />
      <Header open={open} count={count} />
      <main>
        <Hero open={open} />
        <CatalogIntro open={open} />
        <Visit />
        <Questions />
      </main>
      <footer>
        <div className="wrap">
          <Logo />
          <p>Sitio de demostración · San Javier, Maule</p>
          <a href={phone}>
            <Phone size={18} />
            {number}
          </a>
        </div>
      </footer>
      {panel && (
        <Modal kind={panel} title={titles[panel]} close={close}>
          {panel === 'menu' && <Nav close={close} />}
          {(panel === 'search' || panel === 'catalog') && (
            <Catalog {...{ items, change, count, open, query, setQuery, filter, setFilter, setViewer }} />
          )}
          {panel === 'list' && <List {...{ items, change, open, setViewer }} />}
          {panel === 'model' && <Model />}
        </Modal>
      )}
      {viewer && <ProductView {...{ viewer, setViewer, items, change, open }} />}
    </>
  )
}
createRoot(document.getElementById('root')).render(<App />)
