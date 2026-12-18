const ilustracion = (humor) => {
  const scenes = {
    Ola: ["#f2c14e", "#d96c3b", "#006d77", `<path d="M0 150 Q35 125 70 150 T140 150 T210 150 T280 150 V220 H0Z" fill="#006d77"/><path d="M0 178 Q35 153 70 178 T140 178 T210 178 T280 178" fill="none" stroke="#d5ebe8" stroke-width="6"/>`],
    Altura: ["#d5ebe8", "#8ab17d", "#386641", `<path d="M0 190 72 82l45 58 45-80 118 130v30H0Z" fill="#386641"/><path d="m93 112 24 28 45-80 27 45-27-16-20 38-22-17Z" fill="#f5f0e6"/>`],
    Pueblo: ["#f5e6c8", "#e9a23b", "#386641", `<path d="M0 150 70 102l65 48 60-54 85 54v70H0Z" fill="#386641"/><path d="M32 143h52v62H32zm77 5h60v57h-60zm87-10h52v67h-52z" fill="#e9a23b"/><path d="M47 158h13v18H47zm78 0h14v18h-14zm81-3h14v18h-14z" fill="#006d77"/>`],
    Memoria: ["#f5f0e6", "#d96c3b", "#6b3a22", `<path d="M0 186 44 140h192l44 46v34H0Z" fill="#6b3a22"/><path d="M68 136h144v-24H68zm20-24 52-54 52 54z" fill="#d96c3b"/><path d="M127 81h26v31h-26z" fill="#f5e6c8"/>`]
  };
  const [sky, sun, ground, landscape] = scenes[humor];
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 280 220"><rect width="280" height="220" fill="${sky}"/><circle cx="224" cy="45" r="24" fill="${sun}"/>${landscape}<path d="M0 213h280v7H0z" fill="${ground}"/></svg>`;
  return `data:image/svg+xml,${encodeURIComponent(svg)}`;
};
const sitios = [
  ["el-tunco", "El Tunco", "La Libertad", "Playa", "Ola", "Pueblo de tabla y atardecer. La ola es el reloj: amanecer en el pico, tarde en la hamaca, noche con los parlantes bajitos.", 45],
  ["el-zonte", "El Zonte", "La Libertad", "Playa", "Ola", "Más quieto que su vecino. Pozas entre rocas, surf de marea baja y un malecón donde cabe todo el atardecer.", 40],
  ["los-cobanos", "Los Cóbanos", "Sonsonate", "Arrecife", "Ola", "El único arrecife de coral del país. Se entra con snorkel, se sale con sal en el pelo y ganas de mariscada.", 55],
  ["las-flores", "Las Flores", "San Miguel", "Playa", "Ola", "Una derecha larga frente a un pueblo pesquero. Quien no surfea igual se queda por las lanchas y el pescado del día.", 50],
  ["volcan-santa-ana", "Volcán de Santa Ana", "Santa Ana", "Volcán", "Altura", "Subida entre pino y lava vieja. Arriba espera una laguna verde que parece dibujada con acuarela.", 35],
  ["lago-coatepeque", "Lago de Coatepeque", "Santa Ana", "Lago", "Altura", "Cráter lleno de agua azul. Kayak temprano, mirador al mediodía y un elote con limón que sabe mejor con vista.", 50],
  ["el-boqueron", "El Boquerón", "San Salvador", "Mirador", "Altura", "El cráter del volcán de San Salvador, a un rato de la ciudad. El sendero baja al jardín que creció dentro de la boca.", 25],
  ["suchitoto", "Suchitoto", "Cuscatlán", "Colonial", "Pueblo", "Empedrado, portales y el lago Suchitlán al fondo. Los sábados hay gallo de arte y café en taza pequeña.", 45],
  ["juayua", "Juayúa", "Sonsonate", "Sabor", "Pueblo", "La feria gastronómica del fin de semana es el plan. Después, los Chorros de la Calera enfrían lo que la brasa calentó.", 40],
  ["ataco", "Concepción de Ataco", "Ahuachapán", "Café", "Pueblo", "Paredes pintadas, cafés de altura y una neblina que llega antes que el abrigo. Ideal para perderse sin apuro.", 45],
  ["ruta-flores", "Ruta de las Flores", "Ahuachapán y Sonsonate", "Ruta", "Pueblo", "Nahuizalco, Salcoatitán, Juayúa, Apaneca y Ataco en una sola carretera de curvas. Cada pueblo tiene un motivo para bajarse.", 60],
  ["joya-ceren", "Joya de Cerén", "La Libertad", "Historia", "Memoria", "Una aldea maya sepultada por el volcán Loma Caldera. La llaman la Pompeya de América porque la vida cotidiana se quedó en su sitio.", 25],
  ["tazumal", "Tazumal", "Santa Ana", "Historia", "Memoria", "Pirámide en el corazón de Chalchuapa. Se visita en la mañana, cuando la piedra todavía no quema y el museo está fresco.", 25],
  ["perquin", "Perquín", "Morazán", "Bosque", "Memoria", "Pino, río y la historia reciente del país contada sin apuro. De aquí sale la ruta hacia el bosque de la montaña.", 50]
];
window.destinos = sitios.map(([id, nombre, departamento, tipo, humor, descripcion, costo]) => ({
  id, nombre, departamento, tipo, humor, descripcion, costo,
  imagen: ilustracion(humor)
}));
];
