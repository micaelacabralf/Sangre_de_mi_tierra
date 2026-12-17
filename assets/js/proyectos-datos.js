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
 *    4. Guardá la foto en assets/img/ y poné su nombre en "imagen",
 *       por ejemplo: imagen: 'assets/img/jardin-lujan.webp'
 *
 *  CAMPOS:
 *    titulo      → nombre del proyecto
 *    categoria   → SOLO uno de estos: 'residencial' | 'parque' | 'espacio-verde'
 *    ubicacion   → ciudad / provincia
 *    anio        → año de realización
 *    superficie  → ej. '850 m²' o '2,5 ha'
 *    concepto    → texto corto que explica la idea del diseño
 *    imagen      → ruta de la foto
 *    alt         → descripción de la foto (para accesibilidad y Google)
 *    destacado   → true si querés que aparezca en el Inicio
 *
 *  CUIDADO: cada texto va entre comillas simples ' '. Si el texto
 *  lleva un apóstrofe, escribilo así: \'  (barra invertida antes).
 * ================================================================
 */

// eslint-disable-next-line no-unused-vars
const PROYECTOS = [
  {
    titulo: 'Jardín Residencial – La Pampa',
    categoria: 'residencial',
    ubicacion: 'La Pampa, Argentina',
    anio: '2024',
    superficie: '850 m²',
    concepto:
      'Jardín residencial de bajo mantenimiento con senderos de piedra natural, gramíneas nativas y una paleta de verdes que acompaña la arquitectura de la casa.',
    imagen: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=75',
    alt: 'Casa moderna rodeada de jardín con senderos de piedra',
    destacado: true,
  },
  {
    titulo: 'Parque de Campo',
    categoria: 'parque',
    ubicacion: 'Provincia de Buenos Aires',
    anio: '2023',
    superficie: '2,5 ha',
    concepto:
      'Parque de campo abierto que respeta la línea del horizonte: grandes praderas de césped, arboledas existentes recuperadas y caminos que invitan a recorrerlo.',
    imagen: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1200&q=75',
    alt: 'Pradera verde abierta con árboles al fondo',
    destacado: true,
  },
  {
    titulo: 'Casa de las Sierras',
    categoria: 'residencial',
    ubicacion: 'Córdoba, Argentina',
    anio: '2024',
    superficie: '1.200 m²',
    concepto:
      'Jardín con piscina integrada al paisaje serrano: borduras de aromáticas, especies resistentes a la sequía y riego por goteo sectorizado.',
    imagen: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=75',
    alt: 'Casa con jardín amplio y canteros de plantas',
    destacado: true,
  },
  {
    titulo: 'Bosque Urbano',
    categoria: 'espacio-verde',
    ubicacion: 'Mendoza, Argentina',
    anio: '2022',
    superficie: '4.000 m²',
    concepto:
      'Espacio verde comunitario pensado como bosque urbano: arbolado nativo para sombra, áreas de descanso y suelos absorbentes que aprovechan el agua de lluvia.',
    imagen: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=1200&q=75',
    alt: 'Arboleda con luz filtrada entre las copas',
    destacado: false,
  },
  {
    titulo: 'Patio con Piscina',
    categoria: 'residencial',
    ubicacion: 'Rosario, Santa Fe',
    anio: '2025',
    superficie: '600 m²',
    concepto:
      'Patio contemporáneo con piscina y canteros elevados: contraste entre superficies duras y masas vegetales que dan privacidad durante todo el año.',
    imagen: 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&w=1200&q=75',
    alt: 'Casa moderna con piscina y jardín',
    destacado: false,
  },
  {
    titulo: 'Terraza Polinizadora',
    categoria: 'espacio-verde',
    ubicacion: 'Ciudad de Buenos Aires',
    anio: '2023',
    superficie: '320 m²',
    concepto:
      'Terraza verde y huerta compartida: macetas de gran porte, trepadoras y especies polinizadoras para atraer aves y mariposas al centro de la ciudad.',
    imagen: 'https://images.unsplash.com/photo-1416879595882-3373a0480b5b?auto=format&fit=crop&w=1200&q=75',
    alt: 'Plantas en macetas de distintos tamaños',
    destacado: false,
  },
];
