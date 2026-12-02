const cafeData = {
  categories: {
    desayunos: 'Desayunos',
    especialidades: 'Especialidades',
    ensaladas: 'Ensaladas y bowls',
    bebidas: 'Cafés y bebidas',
    postres: 'Postres',
  },
  // Sustituye null por el precio oficial como número en MXN.
  menu: [
    { name: 'Toast de aguacate', category: 'desayunos', description: 'Pan tostado con aguacate, una opción fresca para empezar el día.', image: 'toast', price: null },
    { name: 'Huevos árabes', category: 'especialidades', description: 'Una forma distinta de disfrutar huevos en el desayuno.', image: 'huevos', price: null },
    { name: 'Chilaquiles', category: 'desayunos', description: 'Totopos bañados en salsa, un clásico del desayuno mexicano.', image: 'chilaquiles', price: null },
    { name: 'Enchiladas', category: 'especialidades', description: 'Tortillas enrolladas y bañadas en salsa.', image: 'enchiladas', price: null },
    { name: 'Ensaladas', category: 'ensaladas', description: 'Una opción fresca y ligera. Consulta las variedades disponibles.', image: 'ensalada', price: null },
    { name: 'Bowl de fruta de temporada', category: 'ensaladas', description: 'Una selección de frutas frescas según la temporada.', image: 'fruta', price: null },
    { name: 'Pan francés', category: 'desayunos', description: 'Rebanadas doradas para un desayuno dulce.', image: 'pan-frances', price: null },
    { name: 'Waffles con helado', category: 'postres', description: 'Waffles dorados acompañados de helado.', image: 'waffles', price: null },
    { name: 'Crepas de frutos rojos', category: 'postres', description: 'Crepas suaves con el toque agridulce de los frutos rojos.', image: 'crepas', price: null },
    { name: 'Capuchino', category: 'bebidas', description: 'Espresso con leche vaporizada y una capa de espuma.', image: 'capuchino', price: null },
    { name: 'Affogato', category: 'bebidas', description: 'Helado bañado con un espresso.', image: 'affogato', price: null },
    { name: 'Malteadas', category: 'bebidas', description: 'Bebidas cremosas y frías. Pregunta por los sabores disponibles.', image: 'malteada', price: null },
  ],
  gallery: [
    { image: 'capuchino', caption: 'Capuchino con arte latte' },
    { image: 'desayuno', caption: 'Desayuno para compartir' },
    { image: 'chilaquiles', caption: 'Chilaquiles' },
    { image: 'crepas', caption: 'Crepas de frutos rojos' },
    { image: 'interior', caption: 'Interior de cafetería' },
    { image: 'mesas', caption: 'Mesas junto al ventanal' },
  ],
  // Agrega los horarios confirmados como líneas de texto.
  hours: [],
  // Agrega los perfiles confirmados como objetos con name y url.
  socials: [],
};
