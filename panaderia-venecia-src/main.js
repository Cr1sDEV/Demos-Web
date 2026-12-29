import { turnDuration, resumeDelay, rampDuration } from './rotation'

const $ = (query, root = document) => root.querySelector(query)
const all = (query, root = document) => [...root.querySelectorAll(query)]
const header = $('header')
const menu = $('.menu')
const links = all('nav a')
const viewer = $('#viewer')
const list = $('#list')
const products = all('article').map((article) => ({
  ...article.dataset,
  article,
  name: $('h3', article).textContent,
  photo: $('img', article).src,
  unit: $('.row span', article).textContent.slice(2),
}))
const money = (n) => '$' + n.toLocaleString('es-CL')
const reduced = matchMedia('(prefers-reduced-motion: reduce)')

function setMenu(open) {
  header.classList.toggle('open', open)
  menu.setAttribute('aria-expanded', open)
  $('use', menu).setAttribute('href', open ? '#x' : '#lines')
}
menu.onclick = () => {
  setMenu(!header.classList.contains('open'))
  if (header.classList.contains('open')) links[0].focus({ preventScroll: true })
}
document.addEventListener('click', (e) => {
  if (!menu.contains(e.target)) setMenu(false)
})
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && header.classList.contains('open')) {
    setMenu(false)
    menu.focus()
  }
})
header.onfocusout = (e) => {
  if (e.relatedTarget && !header.contains(e.relatedTarget)) setMenu(false)
}
function trackScroll() {
  header.classList.toggle('solid', scrollY > 15)
  const end = window.innerHeight + scrollY >= document.documentElement.scrollHeight - 2
  const active = end
    ? location.hash === '#nosotros' &&
      $('#nosotros').getBoundingClientRect().top >= header.offsetHeight - 10
      ? links[2]
      : links.at(-1)
    : links.findLast((link) => $(link.hash).getBoundingClientRect().top <= header.offsetHeight + 12)
  for (const link of links) {
    if (active === link) link.setAttribute('aria-current', 'location')
    else link.removeAttribute('aria-current')
  }
}
window.addEventListener('hashchange', trackScroll)
window.addEventListener('scroll', trackScroll, { passive: true })
trackScroll()
for (const filter of all('.filters button')) {
  filter.onclick = () => {
    const category = filter.textContent
    for (const btn of all('.filters button')) btn.setAttribute('aria-pressed', btn === filter)
    for (const p of products) p.article.hidden = category !== 'Todos' && p.category !== category
    if (!reduced.matches)
      $('.products').animate(
        [
          { opacity: 0.4, translate: '0 6px' },
          { opacity: 1, translate: '0' },
        ],
        { duration: 220, easing: 'ease-out' },
      )
    $('#notice').textContent = all('article:not([hidden])').length + ' productos'
  }
}

// Solo se conservan cantidades válidas de productos de esta vitrina.
const key = 'venecia:bolsa:1'
const bag = {}
let saved
try {
  saved = JSON.parse(localStorage.getItem(key))
} catch {}
for (const p of products) {
  const n = saved?.[p.id]
  bag[p.id] = Number.isInteger(n) && n > 0 && n <= 99 ? n : 0
}
function quantity(el, p) {
  const n = bag[p.id]
  const focus = el.contains(document.activeElement)
  const down = document.activeElement?.classList.contains('down')
  if (n) {
    el.innerHTML =
      '<div class="step"><button class="down">−</button><span></span><button class="up">+</button></div>'
    $('span', el).textContent = n
    $('.down', el).setAttribute('aria-label', 'Quitar una unidad de ' + p.name)
    $('.down', el).onclick = () => update(p, -1)
    $('.up', el).disabled = n >= 99
  } else {
    el.innerHTML = '<button class="up add">Agregar</button>'
  }
  $('.up', el).setAttribute('aria-label', 'Agregar ' + p.name)
  $('.up', el).onclick = () => update(p, 1)
  if (focus) $(n && (down || n === 99) ? '.down' : '.up', el).focus({ preventScroll: true })
}
function countBag() {
  const count = Object.values(bag).reduce((a, b) => a + b, 0)
  $('.bag b').textContent = count
  $('.bag').setAttribute(
    'aria-label',
    'Mi bolsa, ' + count + (count === 1 ? ' producto' : ' productos'),
  )
}
function update(p, change) {
  bag[p.id] = Math.max(0, Math.min(99, bag[p.id] + change))
  try {
    localStorage.setItem(key, JSON.stringify(bag))
  } catch {}
  quantity($('.quantity', p.article), p)
  if (viewer.open) quantity($('.detail .quantity'), p)
  if (list.open) renderList()
  countBag()
  $('#notice').textContent = p.name + ', cantidad en la bolsa ' + bag[p.id]
}
countBag()
for (const p of products) {
  quantity($('.quantity', p.article), p)
  $('.photo', p.article).onclick = () => openViewer(p)
}

function renderList() {
  const items = $('.items')
  const focused = document.activeElement.closest('.item')
  const previous = all('.item', items).indexOf(focused)
  const down = document.activeElement.classList.contains('down')
  items.replaceChildren()
  let total = 0
  for (const p of products) {
    const n = bag[p.id]
    if (!n) continue
    const row = document.createElement('div')
    row.className = 'item'
    row.innerHTML = `<img alt="" src="${p.photo}" width="84" height="86"><div>
      <h3>${p.name}</h3><p>${money(+p.price)} / ${p.unit}</p>
      <div class="row"><div class="quantity"></div><strong>${money(n * p.price)}</strong></div></div>`
    quantity($('.quantity', row), p)
    items.append(row)
    total += n * p.price
  }
  $('.summary strong').textContent = money(total)
  $('.summary').hidden = !total
  $('.summary [role=status]').textContent = ''
  $('textarea').hidden = true
  if (!total)
    items.innerHTML = '<p>Tu bolsa está vacía. Elige algo de la vitrina para armar tu lista.</p>'
  if (previous >= 0) {
    const item = items.children[Math.min(previous, items.children.length - 1)]
    const target = $(down ? '.down' : '.up:enabled', item) || $('.down', item) || $('.browse')
    target.focus({ preventScroll: true })
  }
}
function openBag() {
  viewer.close()
  renderList()
  list.showModal()
}
$('.bag').onclick = $('.go-bag').onclick = openBag
$('.browse').onclick = () => list.close()
$('.copy').onclick = async () => {
  const lines = products
    .filter((p) => bag[p.id])
    .map((p) => `${bag[p.id]} × ${p.name} (${p.unit}) — ${money(p.price * bag[p.id])}`)
  const text = [
    'Panadería Venecia · Lista de ejemplo',
    ...lines,
    'Total estimado ' + $('.summary strong').textContent,
  ].join('\n')
  const status = $('.summary [role=status]')
  try {
    await navigator.clipboard.writeText(text)
    status.textContent = 'Lista copiada'
  } catch {
    const field = $('textarea')
    field.value = text
    field.hidden = false
    field.select()
    status.textContent = 'Copia el texto seleccionado.'
  }
}
for (const dialog of [viewer, list]) {
  $('.close', dialog).onclick = () => dialog.close()
  dialog.onclick = (e) => {
    if (e.target !== dialog) return
    const r = dialog.getBoundingClientRect()
    if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom)
      dialog.close()
  }
}

// Una foto sustituye al modelo sin WebGL.
const area = $('.canvas-area')
const tools = all('.tools button')
const status = $('.stage [role=status]')
let selected,
  studio,
  request = 0,
  group = products

const timing = { duration: turnDuration, ramp: rampDuration }
const pointers = new Set()
let autoTurn = !reduced.matches
let ready = false
let running = false
let resumeTimer = 0

// La pausa manual persiste al cambiar de producto. La pausa de un gesto
// termina al soltar el último dedo y esperar el mismo intervalo que en la portada.
function syncTurn() {
  const shouldRun =
    viewer.open && ready && autoTurn && !document.hidden && !pointers.size && !resumeTimer
  if (running === shouldRun) return
  running = shouldRun
  studio?.spin(running, timing)
}
function clearResume() {
  clearTimeout(resumeTimer)
  resumeTimer = 0
}
function rest() {
  clearResume()
  if (autoTurn && ready && !pointers.size) {
    resumeTimer = setTimeout(() => {
      resumeTimer = 0
      syncTurn()
    }, resumeDelay)
  }
  syncTurn()
}
function setAutoTurn(value) {
  autoTurn = value
  clearResume()
  tools[3].textContent = value ? 'Pausar' : 'Girar'
  tools[3].setAttribute('aria-pressed', value)
  syncTurn()
}
function release(e) {
  if (pointers.delete(e.pointerId)) rest()
}
function bindInteraction(canvas) {
  canvas.addEventListener(
    'pointerdown',
    (e) => {
      pointers.add(e.pointerId)
      rest()
    },
    { capture: true },
  )
  canvas.onpointerup = canvas.onpointercancel = canvas.onlostpointercapture = release
  canvas.onpointermove = (e) => {
    if (e.pointerType === 'mouse' && !pointers.size) rest()
  }
}
document.addEventListener('visibilitychange', syncTurn)
reduced.addEventListener('change', () => setAutoTurn(!reduced.matches))
function report(state) {
  if (!viewer.open) return
  ready = state === 'ready'
  if (!ready) clearResume()
  syncTurn()
  status.textContent = ready ? '' : 'Cargando vista 3D…'
  if (state === 'error') {
    const photo = new Image()
    photo.src = selected.photo
    photo.alt = selected.name
    area.replaceChildren(photo)
    status.textContent = 'Vista 3D no disponible. Mostrando foto.'
    pointers.clear()
    studio?.dispose()
    studio = null
  }
}
async function openViewer(p, showAll = false) {
  const version = ++request
  selected = p
  if (!viewer.open) {
    setAutoTurn(!reduced.matches)
    group = showAll ? products : products.filter((q) => !q.article.hidden)
    $('.prev').hidden = $('.next').hidden = group.length < 2
  }
  $('#product-name').textContent = p.name
  $('.detail h2 + p').textContent = p.description
  $('.detail .row p').innerHTML = $('.row p', p.article).innerHTML
  quantity($('.detail .quantity'), p)
  if (!viewer.open) viewer.showModal()
  report('loading')
  try {
    if (!studio) {
      const { createStudio } = await import('../panaderia-barcelona-src/src/studio.js')
      if (version !== request || !viewer.open) return
      const canvas = document.createElement('canvas')
      canvas.tabIndex = 0
      canvas.setAttribute(
        'aria-label',
        'Vista 3D. Gira con las flechas, acerca con +, aleja con − y restablece con 0.',
      )
      area.replaceChildren(canvas)
      studio = createStudio(canvas, report, (n) => (tools[1].textContent = n + '%'), rest)
      bindInteraction(canvas)
      canvas.onkeydown = (e) => {
        if (e.metaKey || e.ctrlKey || e.altKey) return
        const action = {
          ArrowLeft: () => studio.orbit(-1, 0),
          ArrowRight: () => studio.orbit(1, 0),
          ArrowUp: () => studio.orbit(0, -1),
          ArrowDown: () => studio.orbit(0, 1),
          '+': tools[2].onclick,
          '=': tools[2].onclick,
          '-': tools[0].onclick,
          0: tools[1].onclick,
        }[e.key]
        if (action) {
          e.preventDefault()
          action()
        }
      }
    }
    await studio.load(p.id)
  } catch {
    if (version === request) report('error')
  }
}
viewer.onclose = () => {
  request++
  ready = false
  clearResume()
  pointers.clear()
  syncTurn()
  studio?.dispose()
  studio = null
  area.replaceChildren()
  tools[1].textContent = '100%'
}
function advance(step) {
  openViewer(group[(group.indexOf(selected) + step + group.length) % group.length])
}
let featured = products[0]
$('.show3d').onclick = () => openViewer(featured, true)
$('.prev').onclick = () => advance(-1)
$('.next').onclick = () => advance(1)
function zoom(factor) {
  rest()
  studio?.zoomBy(factor)
}
tools[0].onclick = () => zoom(1 / 1.2)
tools[1].onclick = () => studio?.reset()
tools[2].onclick = () => zoom(1.2)
tools[3].onclick = () => setAutoTurn(!autoTurn)

// La portada sigue siendo navegable aunque no se puedan cargar Three o las texturas.
import('./loaf.js')
  .then(({ mount }) =>
    mount($('.loaf'), products, (product) => {
      featured = product ?? products[0]
      if (product) $('.show3d').setAttribute('aria-label', 'Explorar en 3D: ' + product.name)
      else $('.show3d').removeAttribute('aria-label')
    }),
  )
  .catch(() => $('.hero').classList.remove('interactive'))
