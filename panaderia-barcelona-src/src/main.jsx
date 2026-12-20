import { useState, useEffect, useLayoutEffect, useRef } from 'react'
import { createRoot } from 'react-dom/client'
import {
  ArrowDown,
  ArrowRight,
  ArrowLeft,
  ArrowUpRight,
  ShoppingBag,
  MapPin,
  Plus,
  Minus,
  X,
  Copy,
  Check,
  Trash2,
  Menu,
  Store,
  Box,
} from 'lucide-react'
import {
  products,
  featured,
  categories,
  photo,
  money,
  maps,
  storageKey,
  loadBag,
  limit,
} from './catalog'
import { transition, useGalleryControls, useReveals, flyToBag } from './motion'
import './style.css'
import Showroom from './Showroom'

function Brand({ onClick }) {
  return (
    <a
      onClick={onClick}
      className="brand"
      href="#inicio"
      aria-label="Panadería Barcelona, inicio"
    >
      <img width="50" height="50" src="./espigas.svg" alt="" />
      <span>
        <small>Panadería</small>Barcelona
      </span>
    </a>
  )
}

const links = [
  ['inicio', 'Inicio'],
  ['vitrina', 'Nuestra vitrina'],
  ['visitanos', 'Visítanos'],
]
function Header({ count, openBag }) {
  const [expanded, setExpanded] = useState(false)
  const [current, setCurrent] = useState('inicio')
  const menu = useRef(null)
  useEffect(() => {
    function track() {
      const nearEnd =
        window.scrollY + window.innerHeight >=
        document.documentElement.scrollHeight - 4
      setCurrent(
        nearEnd
          ? 'visitanos'
          : document.getElementById('vitrina').getBoundingClientRect().top <=
              100
            ? 'vitrina'
            : 'inicio',
      )
    }
    track()
    window.addEventListener('scroll', track, { passive: true })
    return () => window.removeEventListener('scroll', track)
  }, [])
  return (
    <header
      onKeyDown={(event) => {
        if (event.key === 'Escape') {
          setExpanded(false)
          menu.current.focus()
        }
      }}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget))
          setExpanded(false)
      }}
    >
      <div className="wrap bar">
        <Brand onClick={() => setExpanded(false)} />
        <button
          ref={menu}
          className="mobile circle"
          aria-label="Menú"
          aria-expanded={expanded}
          aria-controls="links"
          onClick={() => setExpanded(!expanded)}
        >
          {expanded ? <X /> : <Menu />}
        </button>
        <nav
          id="links"
          className={expanded ? 'open' : ''}
          aria-label="Principal"
        >
          {links.map(([id, name]) => (
            <a
              key={id}
              href={'#' + id}
              aria-current={current === id ? 'location' : undefined}
              onClick={() => setExpanded(false)}
            >
              {name}
            </a>
          ))}
        </nav>
        <button
          className="btn bag"
          aria-label={
            'Mi bolsa, ' + count + (count === 1 ? ' artículo' : ' artículos')
          }
          onClick={() => {
            setExpanded(false)
            openBag()
          }}
        >
          <ShoppingBag />
          <span>Mi bolsa</span>
          <b key={count}>{count}</b>
        </button>
      </div>
    </header>
  )
}
function Hero({ show, explore }) {
  const [index, setIndex] = useState(0)
  const product = featured[index]
  const controls = useGalleryControls(advance)
  function advance(step) {
    setIndex((i) => (i + step + featured.length) % featured.length)
  }
  return (
    <section
      className={'hero slide' + index}
      aria-label="Productos destacados"
      {...controls}
    >
      {featured.map((item, i) => (
        <img
          key={item.id}
          className={i === index ? 'cover active' : 'cover'}
          src={i === 0 ? './assets/portada.webp' : photo(item)}
          fetchPriority={i === 0 ? 'high' : 'low'}
          alt=""
          width="1860"
          height="846"
        />
      ))}
      <div className="wrap heroInner">
        <div className="intro">
          <a className="place" href="#visitanos">
            <MapPin />
            San Javier de Loncomilla
          </a>
          <h1>
            Panadería
            <br />
            Barcelona
          </h1>
          <p>Marraquetas crujientes, pan amasado y algo dulce para la once.</p>
          <div className="heroActions">
            <a className="btn gold" href="#vitrina">
              Ver vitrina <ArrowDown />
            </a>
            <button className="btn openStudio" onClick={() => explore(product)}>
              <Box />
              Vitrina 3D
            </button>
          </div>
        </div>
        <div className="controls">
          <div className="arrows">
            <button
              className="circle"
              aria-label="Destacado anterior"
              onClick={() => advance(-1)}
            >
              <ArrowLeft />
            </button>
            <button
              className="circle"
              aria-label="Siguiente destacado"
              onClick={() => advance(1)}
            >
              <ArrowRight />
            </button>
            <span className="pages" aria-hidden="true">
              0{index + 1}
              <i>
                <em style={{ transform: 'translateX(' + index * 100 + '%)' }} />
              </i>
              0{featured.length}
            </span>
          </div>
          <div className="featuredChoice">
            <button
              className="feature"
              onClick={() => show(product)}
              aria-live="polite"
            >
              <span key={product.id}>{product.name}</span>
              <ArrowUpRight />
            </button>
            <div className="thumbs" role="group" aria-label="Elegir destacado">
              {featured.map((item, i) => (
                <button
                  key={item.id}
                  onClick={() => setIndex(i)}
                  aria-label={'Destacar ' + item.name}
                  aria-pressed={index === i}
                >
                  <img width="56" height="42" alt="" src={photo(item)} />
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function Stepper({ qty, change, product, min = 0, max = limit }) {
  return (
    <div className="stepper">
      <button
        aria-label={(qty === 1 && !min ? 'Quitar ' : 'Restar ') + product.name}
        disabled={qty <= min}
        onClick={() => change(-1)}
      >
        {qty === 1 && !min ? <Trash2 /> : <Minus />}
      </button>
      <output key={qty}>{qty}</output>
      <button
        aria-label={'Sumar ' + product.name}
        disabled={qty >= max}
        onClick={() => change(1)}
      >
        <Plus />
      </button>
    </div>
  )
}
function Catalog({ bag, change, show, explore }) {
  const [filter, setFilter] = useState(categories[0])
  const selected = useRef(categories[0])
  const items = products.filter(
    (p) => filter === categories[0] || filter === p.category,
  )
  return (
    <section id="vitrina" className="wrap shop">
      <div className="shopHead">
        <h2>Nuestra vitrina</h2>
        <div className="filters" role="group" aria-label="Filtrar productos">
          {categories.map((label) => (
            <button
              key={label}
              aria-pressed={filter === label}
              onClick={() => {
                if (selected.current === label) return
                selected.current = label
                transition('filter', () => setFilter(label))
              }}
            >
              {label}
            </button>
          ))}
        </div>
      </div>
      <p className="note">Demo con fotos, productos y precios de ejemplo.</p>
      <div className="grid">
        {items.map((p) => (
          <article key={p.id} style={{ '--card': 'item-' + p.id }}>
            <button
              className="product"
              onClick={(event) => {
                const source = event.currentTarget.querySelector('span')
                source.dataset.origin = ''
                transition('zoom', () => {
                  delete source.dataset.origin
                  show(p)
                })
              }}
              aria-label={'Ver ' + p.name}
            >
              <span>
                <img
                  src={photo(p)}
                  width="576"
                  height="432"
                  loading="lazy"
                  alt=""
                />
              </span>
              <strong>{p.name}</strong>
            </button>
            <button
              className="tag3d"
              aria-label={'Ver ' + p.name + ' en 3D'}
              onClick={() => explore(p)}
            >
              <Box />
              3D
            </button>
            <div className="price">
              <span>
                {money(p.price)} <small>/ {p.unit}</small>
              </span>
              {bag[p.id] ? (
                <Stepper
                  product={p}
                  qty={bag[p.id]}
                  change={(d) => change(p, d)}
                />
              ) : (
                <button
                  className="add"
                  aria-label={'Agregar ' + p.name}
                  onClick={(event) => {
                    flyToBag(event.currentTarget)
                    change(p, 1)
                  }}
                >
                  Agregar <Plus />
                </button>
              )}
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}

function Visit() {
  return (
    <section id="visitanos">
      <div className="wrap visit">
        <div>
          <h2>Visítanos</h2>
          <p>
            Tacna 1292, San Javier de Loncomilla
            <br />
            Región del Maule, Chile
          </p>
          <a
            className="btn gold"
            href={maps}
            target="_blank"
            rel="noopener noreferrer"
          >
            Cómo llegar <ArrowUpRight />
          </a>
        </div>
        <img
          src={
            new URL(
              '../../panaderia-freire/assets/horno-panaderia.webp',
              import.meta.url,
            ).href
          }
          loading="lazy"
          alt="Imagen ilustrativa de un horno de panadería"
          width="672"
          height="378"
        />
      </div>
    </section>
  )
}

function Gallery({ product, advance, explore, children }) {
  const index = products.indexOf(product)
  return (
    <div className="gallery">
      <div className="photoFrame">
        <img
          key={product.id}
          className="detailPhoto"
          width="576"
          height="432"
          alt=""
          src={photo(product)}
        />
        <button className="tag3d" onClick={() => explore(product)}>
          <Box />
          Ver en 3D
        </button>
        <div className="photoControls">
          <button
            className="circle"
            aria-label="Producto anterior"
            onClick={() => advance(-1)}
          >
            <ArrowLeft />
          </button>
          <span>
            {index + 1} / {products.length}
          </span>
          <button
            className="circle"
            aria-label="Producto siguiente"
            onClick={() => advance(1)}
          >
            <ArrowRight />
          </button>
        </div>
      </div>
      {children}
    </div>
  )
}

function Detail({ product: p, qty, add, number, setNumber }) {
  return (
    <div className="detail">
      <h2 aria-live="polite" id="dialogTitle">
        {p.name}
      </h2>
      <p>{p.description}</p>
      <p>
        <b>{money(p.price)}</b> / {p.unit} (precio de ejemplo)
      </p>
      {qty === limit ? (
        <p>Ya tienes el máximo de {limit} en tu bolsa.</p>
      ) : (
        <div className="buy">
          <Stepper
            qty={number}
            change={(d) => setNumber((n) => n + d)}
            product={p}
            min={1}
            max={limit - qty}
          />
          <button className="btn" onClick={() => add(number)}>
            Agregar por {money(p.price * number)}
          </button>
        </div>
      )}
    </div>
  )
}

function Bag({ bag, change, close }) {
  const items = products.filter((p) => bag[p.id])
  const total = items.reduce((sum, p) => sum + bag[p.id] * p.price, 0)
  const [status, setStatus] = useState('')
  const list = [
    'Panadería Barcelona · Lista de ejemplo',
    ...items.map(
      (p) =>
        bag[p.id] +
        ' × ' +
        p.name +
        ' (' +
        p.unit +
        ') · ' +
        money(bag[p.id] * p.price),
    ),
    'Total estimado ' + money(total),
  ].join('\n')
  async function copy() {
    try {
      await navigator.clipboard.writeText(list)
      setStatus('copied')
    } catch {
      setStatus('manual')
    }
  }
  return (
    <>
      <h2 id="dialogTitle">Mi bolsa</h2>
      {items.length === 0 ? (
        <div className="empty">
          <ShoppingBag />
          <h3>Tu bolsa está vacía</h3>
          <a className="btn" href="#vitrina" onClick={close}>
            Ver vitrina <ArrowRight />
          </a>
        </div>
      ) : (
        <>
          <ul>
            {items.map((p) => (
              <li key={p.id}>
                <img src={photo(p)} alt="" width="80" height="80" />
                <div>
                  <b>{p.name}</b>
                  <small>
                    {money(p.price)} / {p.unit}
                  </small>
                  <Stepper
                    product={p}
                    qty={bag[p.id]}
                    change={(d) => {
                      setStatus('')
                      change(p, d)
                    }}
                  />
                </div>
                <b>{money(p.price * bag[p.id])}</b>
              </li>
            ))}
          </ul>
          <div className="total">
            Total estimado <b key={total}>{money(total)}</b>
          </div>
          <p className="pickup">
            <Store />
            Tacna 1292, San Javier
          </p>
          <p className="note">
            Esta demo solo prepara una lista. No se envían pedidos ni se
            realizan cobros.
          </p>
          <button className="btn" onClick={copy} aria-live="polite">
            {status === 'copied' ? (
              <>
                <Check />
                Lista copiada
              </>
            ) : (
              <>
                <Copy />
                Copiar lista
              </>
            )}
          </button>
          {status === 'manual' ? (
            <label>
              Copia el texto manualmente
              <textarea
                readOnly
                value={list}
                onFocus={(e) => e.target.select()}
              />
            </label>
          ) : null}
          <a href="#vitrina" onClick={close}>
            Seguir eligiendo
          </a>
        </>
      )}
    </>
  )
}

function Modal({ view, close, advance, children, studio }) {
  const controls = useGalleryControls(advance)
  const ref = useRef(null)
  useLayoutEffect(() => {
    const dialog = ref.current
    dialog.showModal()
    return () => dialog.close()
  }, [])
  function dismiss() {
    transition('dismiss', close)
  }
  return (
    <dialog
      {...(view === 'bag' || studio ? {} : controls)}
      ref={ref}
      className={view === 'bag' ? 'drawer' : studio ? 'sheet wide' : 'sheet'}
      aria-labelledby="dialogTitle"
      onCancel={(event) => {
        event.preventDefault()
        dismiss()
      }}
      onClick={(e) => {
        if (e.target === ref.current) dismiss()
      }}
    >
      <div className="panel">
        <button className="circle close" aria-label="Cerrar" onClick={dismiss}>
          <X />
        </button>
        {children}
      </div>
    </dialog>
  )
}

function App() {
  useReveals()
  const [bag, setBag] = useState(loadBag)
  const [view, setView] = useState(null)
  const [studio, setStudio] = useState(false)
  const [number, setNumber] = useState(1)
  function explore(product) {
    setView(product)
    setStudio(true)
  }
  function addFromDetail(n) {
    transition('pack', () => {
      change(view, n)
      setStudio(false)
      setView('bag')
    })
  }
  const count = Object.values(bag).reduce((a, b) => a + b, 0)
  useEffect(() => {
    try {
      localStorage.setItem(storageKey, JSON.stringify(bag))
    } catch {
      /* La bolsa también funciona en memoria. */
    }
  }, [bag])
  function change(p, d) {
    setBag((old) => ({
      ...old,
      [p.id]: Math.min(limit, Math.max(0, (old[p.id] || 0) + d)),
    }))
  }
  function advance(step) {
    setNumber(1)
    setView(
      (current) =>
        products[
          (products.indexOf(current) + step + products.length) % products.length
        ],
    )
  }
  const close = () => {
    setStudio(false)
    setView(null)
    setNumber(1)
  }
  const detail =
    view && view !== 'bag' ? (
      <Detail
        key={view.id}
        product={view}
        qty={bag[view.id] || 0}
        number={number}
        setNumber={setNumber}
        add={addFromDetail}
      />
    ) : null
  return (
    <>
      <Header count={count} openBag={() => setView('bag')} />
      <main>
        <Hero show={setView} explore={explore} />
        <Catalog bag={bag} change={change} show={setView} explore={explore} />
        <Visit />
      </main>
      <footer className="wrap">
        <Brand />
        <p>
          Demo independiente de <a href="../">Cristóbal Soto</a>. Sitio no
          oficial.
        </p>
      </footer>
      {view ? (
        <Modal studio={studio} view={view} close={close} advance={advance}>
          {view === 'bag' ? (
            <Bag bag={bag} change={change} close={close} />
          ) : studio ? (
            <Showroom
              product={view}
              advance={advance}
              select={(p) => {
                if (p !== view) {
                  setNumber(1)
                  setView(p)
                }
              }}
              toPhoto={() => setStudio(false)}
            >
              {detail}
            </Showroom>
          ) : (
            <Gallery product={view} advance={advance} explore={explore}>
              {detail}
            </Gallery>
          )}
        </Modal>
      ) : null}
    </>
  )
}
createRoot(document.getElementById('root')).render(<App />)
