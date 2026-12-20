import products from './catalogo.json'

const photos = import.meta.glob('./fotos/*.webp', { eager: true, import: 'default' })
export const covers = Object.values(import.meta.glob('./categoria*.webp', { eager: true, import: 'default' }))
export const categories = ['Maquillaje', 'Cuidado facial', 'Uñas', 'Accesorios']
export const maps =
  'https://www.google.com/maps/search/?api=1&query=' +
  encodeURIComponent('Arturo Prat 2305, 3660491 San Javier de Loncomilla, Maule, Chile')
export const byId = new Map(products.map((product) => [product.id, product]))
export { products }
const money = new Intl.NumberFormat('es-CL', { style: 'currency', currency: 'CLP', maximumFractionDigits: 0 })
export const price = (value) => money.format(value)
export const photo = (id, tone = 0) => photos['./fotos/' + id + '-' + tone + '.webp']
export const normalized = (text) =>
  text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
