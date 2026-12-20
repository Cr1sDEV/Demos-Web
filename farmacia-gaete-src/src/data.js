export const phone = 'tel:+56732321902'
export const number = '+56 73 232 1902'
export const address = 'Arturo Prat 2464, San Javier de Loncomilla, Maule'
export const maps =
  'https://www.google.com/maps/dir/?api=1&destination=' + encodeURIComponent(address + ', Chile')
export const turns = 'https://seremienlinea.minsal.cl/asdigital/index.php?mfarmacias'
export const community = 'https://farmaciacomunalonline.cl/Consultor?farmacia=San%20Javier'
export const categories = ['Primeros auxilios', 'Cuidado personal', 'Bebé y maternidad', 'Cuidado de la piel']
const files = import.meta.glob('./imagenes/*.webp', { eager: true, import: 'default' })
export const normalize = (text) =>
  text
    .trim()
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
export const products = [
  ['Botiquín portátil', 'estuche maletin'],
  ['Venda de gasa', 'rollo vendas'],
  ['Parches adhesivos', 'parche curitas curita venditas banditas'],
  ['Tijeras para vendas', 'tijera'],
  ['Jabón líquido', 'manos jabonera'],
  ['Cepillo de dientes', 'dental bucal'],
  ['Pasta dental', 'dientes dentifrico bucal'],
  ['Champú', 'shampoo pelo cabello'],
  ['Mamadera', 'biberon'],
  ['Chupete', 'entretencion'],
  ['Toallitas húmedas', 'toalla pañitos'],
  ['Pañales', 'pañal'],
  ['Protector solar', 'bloqueador sol'],
  ['Crema hidratante', 'hidratacion humectante'],
  ['Bálsamo labial', 'labios hidratante'],
  ['Gel de aloe vera', 'sabila'],
].map(([name, tags], id) => ({
  id,
  name,
  category: Math.floor(id / 4),
  image: files['./imagenes/' + id + '.webp'],
  keywords: normalize([name, tags, categories[Math.floor(id / 4)]].join(' ')),
}))
export const weekdays = ['dom', 'lun', 'mar', 'mié', 'jue', 'vie', 'sáb']
export const hours = [
  ['Lunes a viernes', '09:15 – 20:00'],
  ['Sábado', '09:30 – 14:30'],
  ['Domingo', 'Cerrado'],
]
export function today() {
  const day = new Intl.DateTimeFormat('es-CL', { weekday: 'short', timeZone: 'America/Santiago' })
    .format(new Date())
    .slice(0, 3)
  const index = weekdays.indexOf(day)
  return index === 0 ? 2 : index === 6 ? 1 : index > 0 ? 0 : -1
}
