import React, { lazy, Suspense, useEffect, useRef, useState } from 'react'
import { createRoot } from 'react-dom/client'
import {
  ArrowRight,
  ArrowUpRight,
  ArrowLeft,
  ChevronDown,
  MapPin,
  Heart,
  Search,
  ShoppingBag,
  Box,
  Menu,
  X,
  Plus,
  Minus,
  Trash2,
  Check,
  Download,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react'
import { categories, covers, products, byId, maps, normalized, photo, price } from './datos'
import heroImage from './portada.webp'
import './styles.css'

const Model = lazy(() => import('./Model'))
const featured = [
  { id: 215, name: 'Labial' },
  { id: 71, name: 'Gloss' },
  { id: 197, name: 'Rubor' },
]
const productView = (product, tone = product.tones.length ? 1 : 0, sequence = products) => ({
  product,
  tone,
  sequence,
})
const paths = ['maquillaje', 'cuidado-facial', 'unas', 'accesorios']
const links = [
  ['Inicio', 'inicio'],
  ['Catálogo', 'catalogo'],
  ['Flamenco', 'flamenco'],
  ['Nuestra tienda', 'tienda'],
]
const options = [
  ['Todos', 'catalogo'],
  ...categories.map((name, i) => [name, paths[i]]),
  ['Flamenco', 'flamenco'],
]
const sum = (bag) => bag.reduce((total, item) => total + item.qty, 0)
const hash = () => window.location.hash.slice(1) || 'inicio'

function useSaved(key, validate) {
  const name = 'fr-v1-' + key
  const [items, setItems] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem(name)).filter(validate)
    } catch {
      return []
    }
  })
  useEffect(() => {
    try {
      localStorage.setItem(name, JSON.stringify(items))
    } catch {
      /* La sesión sigue en memoria. */
    }
  }, [items, name])
  return [items, setItems]
}

function Brand() {
  return (
    <a className="brand" href="#inicio" aria-label="Fuego Rosa, inicio">
      <svg width="38" height="46" viewBox="0 0 42 50" fill="currentColor" aria-hidden="true">
        <path d="M19 1c1.8 9.9-7.7 14.8-8 23.4-2-1.6-2.8-4.3-2.4-7.4C-4 30 3.7 45.5 18 48 4 37 22 29 19.3 19c4 3.5 6.7 9.8 4.3 14.5C36.5 22.9 29.5 9 19 1Z" />
        <path d="M33.2 17c3.8 14.6-17.7 18.2-12 31C20.7 38.6 29 39.2 32.3 32c.5 6.6-6.5 9.7-7.9 15.6C39 43.1 45.8 28.8 33.2 17Z" />
      </svg>
      Fuego Rosa
    </a>
  )
}

function Header({ route, count, saved, open }) {
  const [expanded, setExpanded] = useState(false)
  const menu = useRef(null)
  useEffect(() => {
    if (!expanded) return
    function close(e) {
      if (!menu.current?.contains(e.target)) setExpanded(false)
    }
    document.addEventListener('pointerdown', close)
    document.addEventListener('focusin', close)
    return () => {
      document.removeEventListener('pointerdown', close)
      document.removeEventListener('focusin', close)
    }
  }, [expanded])
  return (
    <header>
      <div className="wrap bar">
        <button className="icon mobile" aria-label="Abrir menú" onClick={() => open('menu')}>
          <Menu />
        </button>
        <Brand />
        <nav aria-label="Principal">
          {links.map(([name, path]) =>
            path === 'catalogo' ? (
              <div
                key={path}
                ref={menu}
                className="dropdown"
                onKeyDown={(e) => {
                  if (e.key === 'Escape') {
                    setExpanded(false)
                    menu.current.querySelector('button').focus()
                  }
                }}
              >
                <button
                  className={'navlink ' + (paths.includes(route) || route === path ? 'current' : '')}
                  aria-expanded={expanded}
                  onClick={() => setExpanded(!expanded)}
                >
                  Catálogo <ChevronDown size={16} />
                </button>
                {expanded && (
                  <div className="pop">
                    {options.slice(0, -1).map(([label, url]) => (
                      <a key={url} href={'#' + url} onClick={() => setExpanded(false)}>
                        {url === 'catalogo' ? 'Todo el catálogo' : label}
                        <ArrowUpRight size={16} />
                      </a>
                    ))}
                  </div>
                )}
              </div>
            ) : (
              <a key={path} className={'navlink ' + (route === path ? 'current' : '')} href={'#' + path}>
                {name}
              </a>
            ),
          )}
        </nav>
        <div className="tools">
          <button className="icon" aria-label="Buscar" onClick={() => open('search')}>
            <Search />
          </button>
          <button className="icon saved" aria-label={'Favoritos, ' + saved} onClick={() => open('favorites')}>
            <Heart />
            {saved > 0 && <i />}
          </button>
          <button className="icon" aria-label={'Mi bolsa, ' + count} onClick={() => open('bag')}>
            <ShoppingBag />
            <span className="count" key={count}>
              {count}
            </span>
          </button>
        </div>
      </div>
    </header>
  )
}

function Hero({ preview }) {
  return (
    <section className="hero" aria-labelledby="fr">
      <div className="stage">
        <img
          className="campaign"
          fetchPriority="high"
          alt="Gloss, labial y rubor de la campaña de Fuego Rosa"
          src={heroImage}
          width="1881"
          height="836"
        />
        {[
          [74.7, 30],
          [54.6, 39],
          [85.1, 63],
        ].map(([x, y], index) => (
          <button
            key={index}
            className="spot"
            aria-label={'Ver ' + featured[index].name + ' en 3D'}
            style={{ left: x + '%', top: y + '%' }}
            onClick={() => preview(byId.get(featured[index].id))}
          >
            <span>
              <Plus size={18} />
            </span>
            <b>{featured[index].name} en 3D</b>
          </button>
        ))}
      </div>
      <div className="hero-content">
        <a href="#tienda" className="location">
          <MapPin size={17} /> San Javier de Loncomilla
        </a>
        <h1 id="fr">
          Fuego
          <br /> Rosa
        </h1>
        <p>Encuentra maquillaje, cremas y tus favoritos de Flamenco en nuestra nueva tienda.</p>
        <div className="actions">
          <a className="primary" href="#catalogo">
            Explorar catálogo <ArrowRight size={20} />
          </a>
          <button className="outline" onClick={() => preview(byId.get(featured[0].id))}>
            <Box size={20} /> Ver en 3D
          </button>
        </div>
      </div>
    </section>
  )
}

function Categories() {
  return (
    <section className="wrap categories">
      <div className="heading">
        <h2>Explora por categoría</h2>
        <a className="textlink" href="#catalogo">
          Ver catálogo
        </a>
      </div>
      <div className="tiles">
        {categories.map((cat, index) => (
          <a key={cat} href={'#' + paths[index]} className="tile">
            <img src={covers[index]} width="600" height="600" alt="" />
            <span>{cat}</span>
            <b>
              <ArrowUpRight size={21} />
            </b>
          </a>
        ))}
      </div>
    </section>
  )
}

function Like({ product, liked, toggle }) {
  return (
    <button
      className="icon like"
      aria-label={'Guardar ' + product.name + ' en favoritos'}
      aria-pressed={liked}
      onClick={() => toggle(product.id)}
    >
      <Heart size={21} fill={liked ? 'currentColor' : 'none'} />
    </button>
  )
}

function ProductCard({ product, show, favs, toggle, preview, sequence }) {
  return (
    <article className="item">
      <button className="card" onClick={() => show(product, undefined, sequence)}>
        <span className="photo">
          <img src={photo(product.id)} alt="" loading="lazy" width="680" height="680" />
          <span className="add">
            <Plus size={20} />
          </span>
        </span>
        <small>{product.brand}</small>
        <span>{product.name}</span>
        <strong>{price(product.price)}</strong>
      </button>

      <button
        className="model-view"
        aria-label={'Ver en 3D ' + product.name}
        onClick={() => preview(product, undefined, sequence)}
      >
        <Box size={16} />
        3D
      </button>
      <Like product={product} liked={favs.includes(product.id)} toggle={toggle} />
    </article>
  )
}

function Catalog({ route, ...props }) {
  const [sort, setSort] = useState('default')
  const index = paths.indexOf(route)
  const list = products.filter((p) =>
    index >= 0 ? p.category === index : route !== 'flamenco' || p.brand === 'Flamenco',
  )
  if (sort !== 'default') list.sort((a, b) => (sort === 'up' ? a.price - b.price : b.price - a.price))
  return (
    <section className="wrap catalog" id="catalogo">
      <div className="heading">
        <h2>{index >= 0 ? categories[index] : route === 'flamenco' ? 'Flamenco' : 'Catálogo'}</h2>
        <select aria-label="Ordenar productos" value={sort} onChange={(e) => setSort(e.target.value)}>
          <option value="default">Destacados</option>
          <option value="up">Menor precio</option>
          <option value="down">Mayor precio</option>
        </select>
      </div>
      <div className="filters">
        {options.map(([name, path]) => (
          <a
            key={path}
            href={'#' + path}
            aria-current={
              (index < 0 && route !== 'flamenco' ? 'catalogo' : route) === path ? 'true' : undefined
            }
          >
            {name}
          </a>
        ))}
      </div>
      <p className="note">{list.length} productos · Precios referenciales en pesos chilenos</p>
      <div className="grid">
        {list.map((p) => (
          <ProductCard key={p.id} product={p} sequence={list} {...props} />
        ))}
      </div>
    </section>
  )
}

function Store() {
  return (
    <>
      <section id="tienda" className="store">
        <div className="wrap">
          <div>
            <h2>Visítanos en San Javier</h2>
            <address>
              Arturo Prat 2305, 3660491
              <br />
              San Javier de Loncomilla, Maule
            </address>
          </div>
          <a className="primary" href={maps} target="_blank" rel="noreferrer">
            Cómo llegar <ArrowUpRight size={19} />
          </a>
        </div>
      </section>
      <footer className="wrap">
        <Brand />
        <p>Catálogo de demostración. Consulta precios y disponibilidad en tienda.</p>
        <a className="textlink" href="#inicio">
          Volver arriba
        </a>
      </footer>
    </>
  )
}

function QuickList({ items, show, toggle }) {
  return (
    <div>
      {items.map((p) => (
        <div className="row" key={p.id}>
          <button className="result" onClick={() => show(p)}>
            <img src={photo(p.id)} alt="" width="72" height="72" />
            <span>
              <small>{p.brand}</small>
              {p.name}
              <strong>{price(p.price)}</strong>
            </span>
          </button>
          {toggle ? (
            <Like product={p} toggle={toggle} liked />
          ) : (
            <ArrowUpRight aria-hidden="true" size={18} />
          )}
        </div>
      ))}
    </div>
  )
}

function Find({ show, query, setQuery }) {
  const words = normalized(query.trim()).split(/\s+/)
  const list = products.filter((p) =>
    words.every((word) =>
      normalized(
        [p.brand, p.name, categories[p.category], p.description, ...(p.id === 71 ? ['gloss'] : [])].join(' '),
      ).includes(word),
    ),
  )
  return (
    <>
      <div className="field">
        <Search size={20} />
        <input
          type="search"
          autoFocus
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          aria-label="Buscar en el catálogo"
          placeholder="Busca un labial, crema o marca"
        />
      </div>
      <p role="status" className="note">
        {query ? list.length + ' resultados' : 'Destacados'}
      </p>
      {list.length ? (
        <QuickList items={query ? list : products.slice(0, 6)} show={show} />
      ) : (
        <div className="empty">
          <p>No encontramos ese producto.</p>
          <button className="outline" onClick={() => setQuery('')}>
            Limpiar búsqueda
          </button>
        </div>
      )}
    </>
  )
}

function Detail({ product: p, favs, toggle, add, preview, tone, setTone, sequence }) {
  return (
    <div className="detail">
      <div className="shot">
        <img src={photo(p.id, tone)} alt={p.name + (tone ? ' · ' + p.tones[tone - 1] : '')} key={tone} />

        <button className="outline" onClick={() => preview(p, tone, sequence)}>
          <Box size={17} /> Ver en 3D
        </button>
      </div>
      <div className="info">
        <small>{p.brand}</small>
        <h2>{p.name}</h2>
        <strong>{price(p.price)}</strong>
        <p>{p.description}</p>
        {p.tones.length > 0 && (
          <fieldset>
            <legend>{p.id === 107 ? 'Color' : 'Tono'}</legend>
            {p.tones.map((v, i) => (
              <button key={v} aria-pressed={tone === i + 1} onClick={() => setTone(i + 1)}>
                {v}
              </button>
            ))}
          </fieldset>
        )}
        <div className="actions">
          <button className="primary" onClick={() => add(p.id, tone)}>
            <ShoppingBag size={19} />
            Agregar a la bolsa
          </button>
          <Like product={p} liked={favs.includes(p.id)} toggle={toggle} />
        </div>
        <p className="note">Precio referencial. Consulta disponibilidad en tienda.</p>
      </div>
    </div>
  )
}

const titles = {
  search: 'Buscar',
  bag: 'Mi bolsa',
  favorites: 'Favoritos',
  menu: 'Menú',
  model: 'Estudio 3D',
  detail: 'Detalle del producto',
}
function Panel({ panel, close, back, children }) {
  const ref = useRef(null)
  useEffect(() => {
    const dialog = ref.current,
      active = document.activeElement
    dialog.showModal()
    return () => {
      dialog.close()
      active?.focus({ preventScroll: true })
    }
  }, [])
  useEffect(() => {
    const dlg = ref.current
    dlg.scrollTop = 0
    dlg.querySelector('input')?.focus()
    if (!dlg.contains(document.activeElement) || document.activeElement === dlg)
      dlg.querySelector('button')?.focus()
  }, [panel])
  return (
    <dialog
      ref={ref}
      aria-label={titles[panel]}
      className={panel}
      onCancel={(e) => {
        e.preventDefault()
        close()
      }}
      onClick={(e) => {
        if (e.target === ref.current) close()
      }}
    >
      <div className="inside">
        <div className="paneltop">
          {back && (
            <button className="icon" aria-label="Volver" onClick={back}>
              <ArrowLeft />
            </button>
          )}
          <h2 className={panel === 'detail' ? 'sr' : ''}>{titles[panel]}</h2>
          <button className="icon close" onClick={close} aria-label="Cerrar">
            <X />
          </button>
        </div>
        {children}
      </div>
    </dialog>
  )
}

function Visualizer({ data, change, show, add }) {
  const { product: p, tone, sequence } = data
  const [fallback, onFallback] = useState(false)
  const [single, focus] = useState(false)
  const index = sequence.indexOf(p)
  const label = p.id === 107 ? 'Color' : 'Tono'
  function select(product) {
    focus(false)
    change(productView(product, undefined, sequence))
  }
  function step(delta) {
    select(sequence[(index + sequence.length + delta) % sequence.length])
  }
  return (
    <div className="viewer">
      <div className="browse">
        <button className="icon" aria-label="Producto anterior" onClick={() => step(-1)}>
          <ChevronLeft />
        </button>
        <div aria-live="polite">
          <small>
            {p.brand} · {index + 1} de {sequence.length}
          </small>
          <h3>{p.name}</h3>
        </div>
        <button className="icon" aria-label="Producto siguiente" onClick={() => step(1)}>
          <ChevronRight />
        </button>
      </div>
      {fallback ? (
        <>
          <img className="static-product" src={photo(p.id, tone)} alt={p.name} />
          <p className="note">Este dispositivo no admite la vista 3D. Te mostramos la foto.</p>
        </>
      ) : (
        <Suspense
          fallback={
            <div className="product-scene loading" role="status">
              Cargando modelo…
            </div>
          }
        >
          <Model product={p} single={single} tone={tone} onFallback={onFallback} />
          <p className="note">Arrastra para girar o usa dos dedos para acercar.</p>
        </Suspense>
      )}
      {p.category === 2 && (
        <div className="nail-options">
          <div className="choose">
            {sequence
              .filter((product) => product.category === 2)
              .map((product) => (
                <button key={product.id} aria-pressed={product === p} onClick={() => select(product)}>
                  {product.name.replace('Uñas press on ', '')}
                </button>
              ))}
          </div>
          {!fallback && (
            <button className="textlink" onClick={() => focus((v) => !v)}>
              {single ? 'Ver el set completo' : 'Ampliar una uña'}
            </button>
          )}
        </div>
      )}
      {p.tones.length > 0 && (
        <div className="tone-selector">
          <div className="shades">
            {p.tones.map((v, i) => (
              <button
                key={v}
                aria-label={label + ' ' + v}
                title={v}
                aria-pressed={tone === i + 1}
                onClick={() => change({ ...data, tone: i + 1 })}
                style={{ backgroundColor: p.colors[i] }}
              >
                {tone === i + 1 && <Check size={17} />}
              </button>
            ))}
          </div>
          <span>
            {label} {p.tones[tone - 1]}
          </span>
        </div>
      )}
      <div className="buy-model">
        <button className="textlink" onClick={() => show(p, tone, sequence)}>
          Ver ficha
        </button>
        <button className="primary" onClick={() => add(p.id, tone)}>
          <ShoppingBag size={18} /> Agregar · {price(p.price)}
        </button>
      </div>
      <p className="note disclaimer">Modelo y tonos ilustrativos · Precio referencial</p>
    </div>
  )
}

function Bag({ bag, update, close }) {
  const [removed, setRemoved] = useState(null)
  const total = bag.reduce((total, item) => total + item.qty * byId.get(item.id).price, 0)
  const lineName = (p, tone) => p.name + (tone ? ' · ' + p.tones[tone - 1] : '')
  function download() {
    const lines = bag.map(
      ({ id, tone, qty }) =>
        qty + ' × ' + lineName(byId.get(id), tone) + ' — ' + price(qty * byId.get(id).price),
    )
    const file = [
      'Fuego Rosa · Lista para la tienda',
      'Arturo Prat 2305, San Javier de Loncomilla, Maule',
      '',
      ...lines,
      '',
      'Total referencial ' + price(total) + ' CLP',
      'Esta lista no constituye una compra ni una reserva.',
    ].join('\r\n')
    const a = document.createElement('a')
    a.href = URL.createObjectURL(new Blob(['\uFEFF', file], { type: 'text/plain;charset=utf-8' }))
    a.download = 'Mi lista de Fuego Rosa.txt'
    a.click()
    setTimeout(() => URL.revokeObjectURL(a.href), 2000)
  }
  return (
    <>
      {removed && (
        <div className="undo" role="status">
          Producto eliminado
          <button
            onClick={() => {
              update(removed.id, removed.tone, removed.qty)
              setRemoved(null)
            }}
          >
            Deshacer
          </button>
        </div>
      )}
      {bag.length === 0 ? (
        <Empty close={close} bag />
      ) : (
        <>
          {bag.map(({ id, tone, qty }) => {
            const p = byId.get(id)
            return (
              <div key={id + '-' + tone} className="row bagrow">
                <img src={photo(id, tone)} alt="" width="84" height="92" />
                <div>
                  <small>{p.brand}</small>
                  {lineName(p, tone)}
                  <div className="quantity">
                    <button
                      disabled={qty === 1}
                      aria-label={'Quitar una unidad de ' + p.name}
                      onClick={() => update(id, tone, -1)}
                    >
                      <Minus size={15} />
                    </button>
                    {qty}
                    <button
                      disabled={qty === 99}
                      aria-label={'Sumar una unidad de ' + p.name}
                      onClick={() => update(id, tone, 1)}
                    >
                      <Plus size={15} />
                    </button>
                  </div>
                </div>
                <div>
                  <strong>{price(qty * p.price)}</strong>
                  <button
                    className="icon"
                    aria-label={'Eliminar ' + p.name}
                    onClick={() => {
                      setRemoved({ id, tone, qty })
                      update(id, tone, -qty)
                    }}
                  >
                    <Trash2 size={17} />
                  </button>
                </div>
              </div>
            )
          })}
          <div className="total" aria-live="polite">
            Total referencial <strong>{price(total)}</strong>
          </div>
          <p className="note">
            Lleva tu lista a Arturo Prat 2305 para consultar precios y stock. Esta demo no realiza compras ni
            reservas.
          </p>
          <button className="primary full" onClick={download}>
            <Download size={18} />
            Descargar mi lista
          </button>
          <button className="textlink center" onClick={close}>
            Seguir explorando
          </button>
        </>
      )}
    </>
  )
}

function Empty({ bag, close }) {
  return (
    <div className="empty">
      {bag ? <ShoppingBag size={36} /> : <Heart size={36} />}
      <h3>{bag ? 'Tu bolsa está vacía' : 'Aún no tienes favoritos'}</h3>
      <p>
        {bag
          ? 'Agrega productos para armar tu lista.'
          : 'Toca el corazón junto a un producto para guardarlo aquí.'}
      </p>
      <a className="primary" href="#catalogo" onClick={close}>
        Explorar catálogo
      </a>
    </div>
  )
}

function App() {
  const [route, setRoute] = useState(hash)
  const [panels, setPanels] = useState([])
  const [query, setQuery] = useState('')
  const [favs, save] = useSaved('favoritos', (id) => byId.has(id))
  const [bag, setBag] = useSaved(
    'bolsa',
    (item) =>
      byId.has(item.id) &&
      Number.isInteger(item.qty) &&
      item.qty > 0 &&
      item.qty <= 99 &&
      Number.isInteger(item.tone) &&
      item.tone >= 0 &&
      item.tone <= byId.get(item.id).tones.length,
  )
  const close = () => setPanels([])
  const open = (key, data) => {
    if (key === 'search') setQuery('')
    setPanels([{ key, data }])
  }

  function navigate(key, next) {
    setPanels((old) => {
      const last = old.at(-1)
      if (last?.key === key && last.data.product === next.product)
        return [...old.slice(0, -1), { key, data: next }]
      if (old.at(-2)?.key === key && old.at(-2).data.product === next.product)
        return [...old.slice(0, -2), { key, data: next }]
      return [...old.slice(-2), { key, data: next }]
    })
  }
  const show = (...args) => navigate('detail', productView(...args))
  const preview = (...args) => navigate('model', productView(...args))
  function change(next) {
    setPanels((old) =>
      old.map((entry, i) =>
        i === old.length - 1 || entry.data?.product === next.product ? { ...entry, data: next } : entry,
      ),
    )
  }
  function add(id, tone) {
    update(id, tone, 1)
    open('bag')
  }
  const toggle = (id) => save((list) => (list.includes(id) ? list.filter((i) => i !== id) : [id, ...list]))
  const panel = panels.at(-1)?.key,
    data = panels.at(-1)?.data
  const shared = { favs, toggle, show }
  function update(id, tone, delta) {
    setBag((list) => {
      const match = (item) => item.id === id && item.tone === tone
      if (!list.some(match)) return [...list, { id, tone, qty: delta }]
      return list
        .map((item) => (match(item) ? { ...item, qty: Math.min(99, item.qty + delta) } : item))
        .filter((item) => item.qty > 0)
    })
  }
  useEffect(() => {
    function go() {
      const route = hash()
      setRoute(route)
      setPanels(route === 'catalogo-3d' ? [{ key: 'model', data: productView(products[0]) }] : [])
      const target = route === 'tienda' ? 'tienda' : route === 'inicio' ? 'inicio' : 'catalogo'
      requestAnimationFrame(() => document.getElementById(target)?.scrollIntoView({ block: 'start' }))
    }
    function repeat(e) {
      const link = e.target.closest('a')
      if (link?.hash && link.hash === location.hash) go()
    }
    if (location.hash) go()
    window.addEventListener('hashchange', go)
    document.addEventListener('click', repeat)
    return () => {
      window.removeEventListener('hashchange', go)
      document.removeEventListener('click', repeat)
    }
  }, [])
  return (
    <>
      <div id="inicio" />
      <Header route={route} count={sum(bag)} saved={favs.length} open={open} />
      <main>
        <Hero preview={preview} />
        <Categories />
        <Catalog route={route} {...shared} preview={preview} />
      </main>
      <Store />
      {panel && (
        <Panel
          panel={panel}
          close={close}
          back={panels.length > 1 ? () => setPanels((prev) => prev.slice(0, -1)) : null}
        >
          {panel === 'search' && <Find show={show} query={query} setQuery={setQuery} />}
          {panel === 'menu' && (
            <div className="menulist">
              {[...links.slice(0, 2), ...options.slice(1), links[3]].map(([label, url]) => (
                <a href={'#' + url} key={url} onClick={close}>
                  {label}
                  <ArrowUpRight size={18} />
                </a>
              ))}
              <button onClick={() => open('favorites')}>
                Favoritos <Heart size={20} />
              </button>
            </div>
          )}
          {panel === 'favorites' &&
            (favs.length ? (
              <QuickList items={favs.map((id) => byId.get(id))} show={show} toggle={toggle} />
            ) : (
              <Empty close={close} />
            ))}
          {panel === 'bag' && <Bag bag={bag} update={update} close={close} />}
          {panel === 'detail' && (
            <Detail
              product={data.product}
              tone={data.tone}
              sequence={data.sequence}
              setTone={(tone) => change({ ...data, tone })}
              {...shared}
              preview={preview}
              add={add}
            />
          )}
          {panel === 'model' && <Visualizer data={data} show={show} change={change} add={add} />}
        </Panel>
      )}
    </>
  )
}

createRoot(document.getElementById('root')).render(<App />)
