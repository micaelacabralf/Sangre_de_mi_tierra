/**
 * ================================================================
 *  LISTA DE PROYECTOS – Sangre de mi tierra
 * ================================================================
 *  Este es el ÚNICO archivo que hay que tocar para agregar, quitar
 *  o editar proyectos. Las páginas los muestran solas:
 *    - Inicio (index.html)       → solo los que tienen destacado: true (máximo 3)
 *    - Proyectos (proyectos.html) → todos, en el orden de esta lista
 *
 *  CÓMO AGREGAR UN PROYECTO NUEVO:
 *    1. Copiá un bloque completo { ... }, desde la llave que abre
 *       hasta la llave que cierra y la coma.
 *    2. Pegalo arriba de todo de la lista (así aparece primero).
 *    3. Cambiá los textos entre comillas.
 *    4. Guardá las fotos (mejor en .webp) en assets/img/proyectos/ y
 *       poné sus rutas en "imagenes", una por renglón. La PRIMERA es
 *       la portada de la tarjeta; las demás se ven en la galería del
 *       modal con las flechas.
 *
 *  CAMPOS:
 *    titulo      → nombre del proyecto
 *    categoria   → SOLO uno de estos:
 *                  'residencial' | 'parque' | 'espacio-verde' | 'ambientacion'
 *    ubicacion   → ciudad / provincia  (si queda '' no se muestra)
 *    anio        → año de realización  (si queda '' no se muestra)
 *    superficie  → ej. '850 m²'        (si queda '' no se muestra)
 *    concepto    → texto corto que explica la idea del diseño
 *    imagenes    → lista de rutas de fotos del mismo proyecto
 *    alt         → descripción de las fotos (para accesibilidad y Google)
 *    destacado   → true si querés que aparezca en el Inicio
 *
 *  PENDIENTE: los títulos y textos son provisorios (descriptivos).
 *  Completá ubicación, año y superficie cuando los tengas.
 *
 *  CUIDADO: cada texto va entre comillas simples ' '. Si el texto
 *  lleva un apóstrofe, escribilo así: \'  (barra invertida antes).
 * ================================================================
 */

// eslint-disable-next-line no-unused-vars
const PROYECTOS = [
  {
    titulo: 'Stand PRANA: jardines verticales',
    categoria: 'ambientacion',
    ubicacion: '',
    anio: '',
    superficie: '',
    concepto:
      'Ambientación de un stand con cuadros de jardín vertical, musgo preservado y plantas de interior que acompañan el mobiliario y le dan vida al espacio.',
    imagenes: [
      'assets/img/proyectos/stand-prana-1.webp',
      'assets/img/proyectos/stand-prana-2.webp',
      'assets/img/proyectos/stand-prana-3.webp',
      'assets/img/proyectos/stand-prana-4.webp',
    ],
    alt: 'Living con sillones, cuadros de jardín vertical y plantas de interior',
    destacado: true,
  },
  {
    titulo: 'Jardín con papiros',
    categoria: 'residencial',
    ubicacion: '',
    anio: '',
    superficie: '',
    concepto:
      'Césped amplio y canteros con papiros, gramíneas y arbustos que suavizan las líneas rectas de una casa moderna.',
    imagenes: ['assets/img/proyectos/jardin-papiros-1.webp', 'assets/img/proyectos/jardin-papiros-2.webp'],
    alt: 'Jardín con césped y cantero de papiros frente a una casa moderna',
    destacado: true,
  },
  {
    titulo: 'Cantero junto al muro ocre',
    categoria: 'residencial',
    ubicacion: '',
    anio: '',
    superficie: '',
    concepto:
      'Cantero con mulch de corteza, lavandas, gramíneas y flores de estación que se recortan contra un muro de color.',
    imagenes: [
      'assets/img/proyectos/muro-ocre-1.webp',
      'assets/img/proyectos/muro-ocre-2.webp',
      'assets/img/proyectos/muro-ocre-3.webp',
    ],
    alt: 'Cantero con lavandas y gramíneas junto a un muro ocre',
    destacado: true,
  },
  {
    titulo: 'Frente con canto rodado blanco',
    categoria: 'residencial',
    ubicacion: '',
    anio: '',
    superficie: '',
    concepto:
      'Canteros bordeados con piedras sobre canto rodado blanco, pensados para un frente prolijo y de bajo mantenimiento.',
    imagenes: [
      'assets/img/proyectos/frente-canto-rodado-1.webp',
      'assets/img/proyectos/frente-canto-rodado-2.webp',
      'assets/img/proyectos/frente-canto-rodado-3.webp',
    ],
    alt: 'Frente de casa con canto rodado blanco y canteros junto a la reja',
    destacado: false,
  },
  {
    titulo: 'Jardín seco con cactus',
    categoria: 'residencial',
    ubicacion: '',
    anio: '',
    superficie: '',
    concepto: 'Cantero curvo de piedra blanca con cactus y suculentas: un jardín que casi no necesita riego.',
    imagenes: ['assets/img/proyectos/jardin-cactus-1.webp'],
    alt: 'Cantero curvo de piedra blanca con cactus en el fondo de una casa',
    destacado: false,
  },
  {
    titulo: 'Sendero de piedra blanca',
    categoria: 'residencial',
    ubicacion: '',
    anio: '',
    superficie: '',
    concepto: 'Sendero de piedra blanca con lajas y canteros florales a lo largo del muro.',
    imagenes: ['assets/img/proyectos/sendero-piedra-1.webp'],
    alt: 'Sendero de piedra blanca con lajas y canteros con flores',
    destacado: false,
  },
  {
    titulo: 'Patio con escultura',
    categoria: 'residencial',
    ubicacion: '',
    anio: '',
    superficie: '',
    concepto: 'Cantero de piedra blanca con gramíneas que enmarca una escultura de metal oxidado en el frente.',
    imagenes: ['assets/img/proyectos/patio-escultura-1.webp'],
    alt: 'Cantero de piedra blanca con gramíneas y una escultura de metal',
    destacado: false,
  },
  {
    titulo: 'Galería con enredadera',
    categoria: 'residencial',
    ubicacion: '',
    anio: '',
    superficie: '',
    concepto: 'Césped, enredaderas y arbustos que integran la galería con el resto del jardín.',
    imagenes: ['assets/img/proyectos/galeria-enredadera-1.webp'],
    alt: 'Galería de una casa rodeada de césped y enredaderas',
    destacado: false,
  },
  {
    titulo: 'Cantero de entrada',
    categoria: 'residencial',
    ubicacion: '',
    anio: '',
    superficie: '',
    concepto: 'Cantero curvo con mulch y plantas de follaje que recibe en la entrada de la casa.',
    imagenes: ['assets/img/proyectos/cantero-entrada-1.webp'],
    alt: 'Cantero curvo con mulch y plantas en la entrada de una casa',
    destacado: false,
  },
  {
    titulo: 'Rincón de piedras y gramíneas',
    categoria: 'residencial',
    ubicacion: '',
    anio: '',
    superficie: '',
    concepto: 'Rincón de grava con piedras grandes, gramíneas y arbustos junto a un muro de ladrillo.',
    imagenes: ['assets/img/proyectos/rincon-piedras-1.webp'],
    alt: 'Rincón con grava, piedras y gramíneas junto a una pared de ladrillo',
    destacado: false,
  },
  {
    titulo: 'Patio con césped',
    categoria: 'residencial',
    ubicacion: '',
    anio: '',
    superficie: '',
    concepto: 'Patio amplio de césped con árboles y cercos verdes en el perímetro.',
    imagenes: ['assets/img/proyectos/patio-cesped-1.webp'],
    alt: 'Patio amplio con césped y árboles',
    destacado: false,
  },
  {
    titulo: 'Bajo la escalera',
    categoria: 'ambientacion',
    ubicacion: '',
    anio: '',
    superficie: '',
    concepto: 'Maceteros y una palmera que aprovechan el espacio debajo de la escalera.',
    imagenes: ['assets/img/proyectos/bajo-escalera-1.webp'],
    alt: 'Macetero con plantas y una palmera debajo de una escalera de madera',
    destacado: false,
  },
  {
    titulo: 'Contenedor con palmeras',
    categoria: 'ambientacion',
    ubicacion: '',
    anio: '',
    superficie: '',
    concepto: 'Ambientación de un espacio al aire libre con palmeras en macetas grandes.',
    imagenes: ['assets/img/proyectos/contenedor-palmeras-1.webp'],
    alt: 'Contenedor azul ambientado con palmeras en macetas',
    destacado: false,
  },
  {
    titulo: 'Plaza con canteros y flores',
    categoria: 'parque',
    ubicacion: '',
    anio: '',
    superficie: '',
    concepto: 'Canteros con flores y bancos de hormigón para un espacio verde compartido.',
    imagenes: ['assets/img/proyectos/plaza-canteros-1.webp'],
    alt: 'Espacio público con bancos de hormigón y canteros con flores',
    destacado: false,
  },
  {
    titulo: 'Vereda arbolada',
    categoria: 'espacio-verde',
    ubicacion: '',
    anio: '',
    superficie: '',
    concepto: 'Recuperación del césped de la vereda, respetando los árboles existentes.',
    imagenes: ['assets/img/proyectos/vereda-arbolada-1.webp'],
    alt: 'Vereda con césped nuevo y árboles',
    destacado: false,
  },
  {
    titulo: 'Del boceto al jardín',
    categoria: 'residencial',
    ubicacion: '',
    anio: '',
    superficie: '',
    concepto: 'Así trabajamos: primero el diseño en 3D para imaginar el resultado, después la obra con nuestras manos.',
    imagenes: ['assets/img/proyectos/boceto-jardin-1.webp', 'assets/img/proyectos/boceto-jardin-2.webp'],
    alt: 'Diseños en 3D de canteros y fotos del trabajo en obra',
    destacado: false,
  },
];
