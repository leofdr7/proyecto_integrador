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
const datosPracticos = {
  "el-tunco": { comoLlegar: "Desde San Salvador, tomá la carretera al Puerto de La Libertad y seguí por el bypass de Surf City hacia el km 43.", mejorEpoca: "Noviembre a abril suele ser más seco; el surf se disfruta todo el año, según oleaje.", duracion: "1–2 días" },
  "el-zonte": { comoLlegar: "Tomá la carretera al Puerto de La Libertad y continuá por el bypass de Surf City y la carretera Litoral hacia el oeste.", mejorEpoca: "Noviembre a abril suele ser más seco; revisá el oleaje antes de surfear.", duracion: "1–2 días" },
  "los-cobanos": { comoLlegar: "Conducí hacia Sonsonate y Acajutla; desde allí seguí los desvíos locales hacia Los Cóbanos.", mejorEpoca: "La temporada seca facilita el acceso; consultá operadores locales para snorkel y condiciones del mar.", duracion: "1 día" },
  "las-flores": { comoLlegar: "Desde San Salvador, seguí la carretera Litoral hacia San Miguel y tomá el desvío local hacia El Cuco y Las Flores.", mejorEpoca: "Noviembre a abril suele ofrecer días más secos; el oleaje cambia durante el año.", duracion: "2 días" },
  "volcan-santa-ana": { comoLlegar: "Viajá por la carretera Panamericana hacia Santa Ana y continuá hacia Cerro Verde; confirmá previamente el acceso y el acompañamiento requerido.", mejorEpoca: "La época seca suele dar mejores vistas; llevá abrigo y verificá condiciones antes del ascenso.", duracion: "1 día" },
  "lago-coatepeque": { comoLlegar: "Desde San Salvador, tomá la carretera Panamericana hacia Santa Ana y seguí la señalización al lago Coatepeque.", mejorEpoca: "Diciembre a abril suele ser más seco; las mañanas acostumbran tener mejor visibilidad.", duracion: "1–2 días" },
  "el-boqueron": { comoLlegar: "Subí desde San Salvador por Santa Tecla y seguí la carretera señalizada hacia el Parque Nacional El Boquerón.", mejorEpoca: "Se puede visitar todo el año; la mañana suele tener cielos más despejados.", duracion: "Medio día" },
  "suchitoto": { comoLlegar: "Desde San Salvador, conducí hacia el norte por Aguilares y seguí la carretera señalizada a Suchitoto.", mejorEpoca: "Noviembre a abril suele ser más seco; los fines de semana hay más actividad en el pueblo.", duracion: "1–2 días" },
  "juayua": { comoLlegar: "Tomá la carretera hacia Sonsonate y seguí la ruta señalizada hacia Juayúa y la Ruta de las Flores.", mejorEpoca: "La temporada seca facilita recorrer el pueblo y sus alrededores; la feria suele animarse los fines de semana.", duracion: "1–2 días" },
  ataco: { comoLlegar: "Viajá hacia Sonsonate y continuá por la carretera de la Ruta de las Flores hasta Concepción de Ataco.", mejorEpoca: "Todo el año; entre noviembre y abril suele llover menos. Llevá una capa ligera por la neblina.", duracion: "1–2 días" },
  "ruta-flores": { comoLlegar: "Desde San Salvador, dirigite a Sonsonate y recorré la carretera de montaña que conecta Nahuizalco, Juayúa, Apaneca y Ataco.", mejorEpoca: "Noviembre a abril suele facilitar el recorrido; reservá más tiempo si querés parar en cada pueblo.", duracion: "2–3 días" },
  "joya-ceren": { comoLlegar: "Tomá la carretera hacia San Juan Opico y seguí las señales al Parque Arqueológico Joya de Cerén, en La Libertad.", mejorEpoca: "Todo el año; la mañana ayuda a recorrer el sitio con menos calor.", duracion: "Medio día" },
  tazumal: { comoLlegar: "Viajá por la carretera Panamericana hacia Santa Ana y continuá hasta Chalchuapa, donde está el sitio arqueológico.", mejorEpoca: "Todo el año; visitá temprano para caminar con menos calor.", duracion: "Medio día" },
  perquin: { comoLlegar: "Desde San Salvador, viajá hacia San Miguel y continuá al norte por San Francisco Gotera hasta Perquín.", mejorEpoca: "Noviembre a abril suele ser más seco; llevá abrigo para las noches frescas.", duracion: "2–3 días" }
};
window.destinos = sitios.map(([id, nombre, departamento, tipo, humor, descripcion, costo]) => ({
  id, nombre, departamento, tipo, humor, descripcion, costo, ...datosPracticos[id],
  imagen: ilustracion(humor)
}));
