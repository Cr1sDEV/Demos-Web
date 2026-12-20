export const FEATURED_3D = {
  camion: {
    id: 'camion-mixer',
    num: '01',
    shortName: 'Camión Mixer RC',
    spec: 'Control remoto 2.4 GHz',
    title: 'Camión Mixer RC · 2.4 GHz',
    priceNum: 13990,
    price: '$13.990',
    desc: 'Camión mezclador con control remoto 2.4 GHz. Arrastra para rotar el modelo 3D.',
    glb: './models/camion-mixer.glb?v=20261218-1',
    fallbackImg: './assets/camion-mixer.webp',
    rotY: -0.55,
    maxSize: 2.35,
  },
  tren: {
    id: 'tren-spray',
    num: '02',
    shortName: 'Tren Spray con luces',
    spec: 'Luces, sonido y vapor',
    title: 'Tren Spray con luces y vapor',
    priceNum: 7990,
    price: '$7.990',
    desc: 'Locomotora de juguete con luces, sonido y efecto de vapor. Arrastra para rotar en 3D.',
    glb: './models/tren-spray.glb?v=20261218-1',
    fallbackImg: './assets/tren-spray.webp',
    rotY: -0.5,
    maxSize: 1.9,
  },
  olla: {
    id: 'olla-presion',
    num: '03',
    shortName: 'Olla a presión 7 litros',
    spec: 'Acero familiar 7 litros',
    title: 'Olla a presión 7 litros',
    priceNum: 21990,
    price: '$21.990',
    desc: 'Olla a presión familiar de 7 litros en acero con cierre de arco. Arrastra para girar en 3D.',
    glb: './models/olla-presion.glb?v=20261218-1',
    fallbackImg: './assets/olla-presion.webp',
    rotY: 0.35,
    maxSize: 2.0,
  },
};

export const FEATURED_KEYS = ['camion', 'tren', 'olla'];

export const PRODUCTS = [
  {
    id: 'camion-mixer',
    name: 'Camión Mixer RC',
    category: 'juguetes',
    categoryLabel: 'Juguetes y novedades',
    price: 13990,
    image: './assets/camion-mixer.webp',
    desc: 'Camión mezclador a control remoto 2.4 GHz. Disponible también en la vitrina 3D principal.',
    featured3d: 'camion',
  },
  {
    id: 'tren-spray',
    name: 'Tren Spray con luces',
    category: 'juguetes',
    categoryLabel: 'Juguetes y novedades',
    price: 7990,
    image: './assets/tren-spray.webp',
    desc: 'Tren de juguete con luces, sonido y efecto de vapor. Disponible también en la vitrina 3D principal.',
    featured3d: 'tren',
  },
  {
    id: 'olla-presion',
    name: 'Olla a presión 7 litros',
    category: 'hogar',
    categoryLabel: 'Hogar e iluminación',
    price: 21990,
    image: './assets/olla-presion.webp',
    desc: 'Olla a presión familiar de 7 litros en acero con cierre superior de arco. Disponible también en 3D.',
    featured3d: 'olla',
  },
  {
    id: 'box-squishy',
    name: 'Box Squishy Sorpresa',
    category: 'juguetes',
    categoryLabel: 'Juguetes y novedades',
    price: 10990,
    image: './assets/box-squishy.webp',
    desc: 'Incluye 5 squishis grandes no tóxicos, 1 dumpling sorpresa y 12 masitas foami.',
  },
  {
    id: 'especiero-9',
    name: 'Especiero giratorio 9 frascos',
    category: 'hogar',
    categoryLabel: 'Hogar e iluminación',
    price: 6990,
    image: './assets/especiero-9.webp',
    desc: 'Base giratoria compacta con 9 frascos de vidrio. También en versión de 12 frascos a $7.990.',
  },
  {
    id: 'bobbie-goods',
    name: 'Cuaderno Bobbie Goods tapa dura',
    category: 'libreria',
    categoryLabel: 'Librería y papelería',
    price: 1990,
    oldPrice: 3500,
    image: './assets/bobbie-goods.webp',
    desc: 'Cuaderno para colorear tapa extra dura de 48 hojas en precio rebajado.',
  },
  {
    id: 'puzzle-24',
    name: 'Puzzle 24 piezas grandes',
    category: 'juguetes',
    categoryLabel: 'Juguetes y novedades',
    price: 2500,
    coursePrice: 1990,
    image: './assets/puzzle-24.webp',
    desc: 'Rompecabezas infantil de 24 piezas grandes con tarifa rebajada para compras de curso.',
  },
  {
    id: 'ventilador-ampolleta',
    name: 'Ventilador con ampolleta',
    category: 'hogar',
    categoryLabel: 'Hogar e iluminación',
    price: 5990,
    image: './assets/ventilador-ampolleta.webp',
    desc: 'Ventilador compacto con luz LED integrada que se conecta directo al soquete tradicional.',
  },
  {
    id: 'bloques-magneticos',
    name: 'Bloques magnéticos 66 piezas',
    category: 'juguetes',
    categoryLabel: 'Juguetes y novedades',
    price: 21990,
    image: './assets/bloques-magneticos.webp',
    desc: 'Set de construcción magnética de 66 piezas traslúcidas para armar figuras 3D.',
  },
  {
    id: 'capibara-accesorios',
    name: 'Capibara con accesorios',
    category: 'juguetes',
    categoryLabel: 'Juguetes y novedades',
    price: 11990,
    image: './assets/capibara-accesorios.webp',
    desc: 'Set de juego de capibara con mini accesorios y figuras para niños.',
  },
  {
    id: 'lapices-bicolors',
    name: 'Set 30 lápices (60 colores)',
    category: 'libreria',
    categoryLabel: 'Librería y papelería',
    price: 3990,
    image: './assets/lapices-bicolors.webp',
    desc: 'Caja de 30 lápices doble punta Bicolors que rinden 60 tonos distintos.',
  },
  {
    id: 'antorcha-solar',
    name: 'Luz antorcha solar exterior',
    category: 'hogar',
    categoryLabel: 'Hogar e iluminación',
    price: 2500,
    image: './assets/antorcha-solar.webp',
    desc: 'Luminaria solar con efecto llama cálida para jardín o entrada, precio por unidad.',
  },
  {
    id: 'rodillo-pelusas',
    name: 'Rodillo quita pelusas + 3 repuestos',
    category: 'hogar',
    categoryLabel: 'Hogar e iluminación',
    price: 1200,
    image: './assets/rodillo-pelusas.webp',
    desc: 'Rodillo adhesivo para ropa y tapices con 3 rollos de repuesto incluidos.',
  },
  {
    id: 'squishy-paletas',
    name: 'Squishy de paletas',
    category: 'juguetes',
    categoryLabel: 'Juguetes y novedades',
    price: 1990,
    coursePrice: 1590,
    image: './assets/squishy-paletas.webp',
    desc: 'Squishies blandos con forma de paletas de helado en varios diseños.',
  },
  {
    id: 'burbujas-disenos',
    name: 'Burbujas con diseños 200 ml',
    category: 'libreria',
    categoryLabel: 'Librería y papelería',
    price: 1990,
    coursePrice: 1590,
    image: './assets/burbujas-disenos.webp',
    desc: 'Tubos de burbujas de 200 ml con figuras en la tapa, varios modelos.',
  },
  {
    id: 'pistola-agua',
    name: 'Pistola de agua Water Gun',
    category: 'juguetes',
    categoryLabel: 'Juguetes y novedades',
    price: 1500,
    image: './assets/pistola-agua.webp',
    desc: 'Pistola de agua liviana para verano, disponible en varios colores.',
  },
];

export const BRANCHES = {
  'san-javier': {
    name: 'San Javier',
    address: 'Miraflores 1380, San Javier (cerca de BancoEstado)',
    mapQuery: 'Miraflores 1380, San Javier, Chile',
    schedule: [
      { day: 1, label: 'Lunes', blocks: [[570, 1100]], text: '09:30 a 18:20' },
      { day: 2, label: 'Martes', blocks: [[570, 1100]], text: '09:30 a 18:20' },
      { day: 3, label: 'Miércoles', blocks: [[570, 1100]], text: '09:30 a 18:20' },
      { day: 4, label: 'Jueves', blocks: [[570, 1100]], text: '09:30 a 18:20' },
      { day: 5, label: 'Viernes', blocks: [[570, 1100]], text: '09:30 a 18:20' },
      { day: 6, label: 'Sábado', blocks: [[600, 950]], text: '10:00 a 15:50' },
      { day: 0, label: 'Domingo', blocks: [], text: 'Cerrado' },
    ],
  },
  linares: {
    name: 'Linares',
    address: 'Independencia 699-B, Linares (cerca de esquina Yumbel)',
    mapQuery: 'Independencia 699, Linares, Chile',
    schedule: [
      { day: 1, label: 'Lunes', blocks: [[570, 810], [870, 1080]], text: '09:30 a 13:30 · 14:30 a 18:00' },
      { day: 2, label: 'Martes', blocks: [[570, 810], [870, 1080]], text: '09:30 a 13:30 · 14:30 a 18:00' },
      { day: 3, label: 'Miércoles', blocks: [[570, 810], [870, 1080]], text: '09:30 a 13:30 · 14:30 a 18:00' },
      { day: 4, label: 'Jueves', blocks: [[570, 810], [870, 1080]], text: '09:30 a 13:30 · 14:30 a 18:00' },
      { day: 5, label: 'Viernes', blocks: [[570, 810], [870, 1105]], text: '09:30 a 13:30 · 14:30 a 18:25' },
      { day: 6, label: 'Sábado', blocks: [[600, 950]], text: '10:00 a 15:50' },
      { day: 0, label: 'Domingo', blocks: [], text: 'Cerrado' },
    ],
  },
};

export function formatCLP(amount) {
  return '$' + amount.toLocaleString('es-CL');
}

function formatMins(m) {
  const hh = String(Math.floor(m / 60)).padStart(2, '0');
  const mm = String(m % 60).padStart(2, '0');
  return `${hh}:${mm}`;
}

export function getChileNow() {
  const parts = new Intl.DateTimeFormat('en-US', {
    timeZone: 'America/Santiago',
    weekday: 'short',
    hour: '2-digit',
    minute: '2-digit',
    hourCycle: 'h23',
  }).formatToParts(new Date());
  const map = {};
  parts.forEach((p) => {
    map[p.type] = p.value;
  });
  const dayMap = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 };
  return {
    day: dayMap[map.weekday] ?? 1,
    mins: parseInt(map.hour || '12', 10) * 60 + parseInt(map.minute || '0', 10),
  };
}

export function getBranchStatus(branchKey) {
  const branch = BRANCHES[branchKey] || BRANCHES['san-javier'];
  const { day, mins } = getChileNow();
  const today = branch.schedule.find((d) => d.day === day);

  if (today && today.blocks.length) {
    for (const [start, end] of today.blocks) {
      if (mins >= start && mins < end) {
        return {
          open: true,
          day,
          shortText: `${branch.name} · Abierto`,
          detailText: `${branch.name}: abierto ahora · cierra a las ${formatMins(end)}`,
        };
      }
      if (mins < start) {
        return {
          open: false,
          day,
          shortText: `${branch.name} · Cerrado`,
          detailText: `${branch.name}: cerrado · abre hoy a las ${formatMins(start)}`,
        };
      }
    }
  }

  for (let offset = 1; offset <= 7; offset += 1) {
    const nextDay = (day + offset) % 7;
    const entry = branch.schedule.find((d) => d.day === nextDay);
    if (entry && entry.blocks.length) {
      const dayWord = offset === 1 ? `mañana ${entry.label.toLowerCase()}` : `el ${entry.label.toLowerCase()}`;
      return {
        open: false,
        day,
        shortText: `${branch.name} · Cerrado`,
        detailText: `${branch.name}: cerrado · abre ${dayWord} a las ${formatMins(entry.blocks[0][0])}`,
      };
    }
  }
  return { open: false, day, shortText: 'Cerrado', detailText: 'Horario referencial' };
}
