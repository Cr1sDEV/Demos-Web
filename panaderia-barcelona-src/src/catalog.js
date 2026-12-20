export const products = [
  {
    id: 'marraqueta-pan',
    name: 'Marraqueta',
    category: 'Panes',
    unit: '½ kg',
    price: 1100,
    description:
      'Corteza crujiente y miga aireada. Ábrela en cuartos y ponle mantequilla mientras está tibia.',
  },
  {
    id: 'hallulla-pan',
    name: 'Hallulla',
    category: 'Panes',
    unit: '½ kg',
    price: 1100,
    description:
      'Redonda, de miga compacta y con un toque de manteca. Para partir por la mitad y rellenar con queso.',
  },
  {
    id: 'pan-amasado',
    name: 'Pan amasado',
    category: 'Panes',
    unit: '4 unidades',
    price: 1800,
    description:
      'Pan de corteza suave y miga apretada. Pruébalo tostado con palta y un poco de sal.',
  },
  {
    id: 'empanada-pino',
    name: 'Empanada de pino',
    category: 'Salados',
    unit: 'unidad',
    price: 2200,
    description:
      'Masa al horno con pino de carne y cebolla, huevo duro y aceituna.',
  },
  {
    id: 'kuchen-frambuesa',
    name: 'Kuchen de frambuesa',
    category: 'Dulces',
    unit: 'porción',
    price: 2400,
    description:
      'Una base de masa dulce con crema y la acidez de las frambuesas.',
  },
  {
    id: 'torta-pasteleria',
    name: 'Torta de mil hojas',
    category: 'Dulces',
    unit: 'porción',
    price: 2600,
    description: 'Capas finas de masa crujiente con manjar entre cada hoja.',
  },
]
export const categories = ['Todo', ...new Set(products.map((p) => p.category))]
export const featured = [products[0], products[3], products[4]]
const photos = import.meta.glob(
  '../../panaderia-freire/assets/{marraqueta-pan,hallulla-pan,pan-amasado,empanada-pino,kuchen-frambuesa,torta-pasteleria}.webp',
  { eager: true, import: 'default' },
)
export const photo = (product) =>
  photos['../../panaderia-freire/assets/' + product.id + '.webp']
const currency = new Intl.NumberFormat('es-CL', {
  style: 'currency',
  currency: 'CLP',
})
export const money = (value) => currency.format(value)
export const maps =
  'https://www.google.com/maps/search/?api=1&query=Panader%C3%ADa+Barcelona+Tacna+1292+San+Javier+de+Loncomilla+Chile'
export const storageKey = 'panaderia-barcelona:bag:v1'
export const limit = 99
export function loadBag() {
  try {
    const data = JSON.parse(localStorage.getItem(storageKey))
    const bag = {}
    for (const { id } of products) {
      const n = data?.[id]
      if (Number.isInteger(n) && n > 0 && n <= limit) bag[id] = n
    }
    return bag
  } catch {
    return {}
  }
}
