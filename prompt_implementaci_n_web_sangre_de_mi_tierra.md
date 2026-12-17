# Prompt de Implementación Web: Sangre de mi tierra

Actúa como un diseñador UI/UX senior y desarrollador frontend experto. Crea una página web moderna, elegante y completamente responsive para **"Sangre de mi tierra"**, un estudio dedicado al diseño de parques y jardines.

---

## 1. Stack Tecnológico y Arquitectura
- **Tecnologías:** HTML5 semántico, **Tailwind CSS** (configurado vía CDN con tema personalizado o listo para Tailwind CLI) y JavaScript puro (Vanilla JS) sin frameworks externos pesados.
- **Estructura sugerida:**
  - `index.html` (estructura principal con configuración de colores y fuentes).
  - `assets/js/main.js` (interactividad: scroll de navbar, menú móvil, filtros de proyectos, modal y animaciones).
  - `assets/img/` (imágenes optimizadas en `.webp` con `loading="lazy"`).

---

## 2. Estilo Visual y Referencia
- Estética editorial, minimalista, moderna y profundamente orgánica, inspirada en portfolios de paisajismo de alto nivel (como referencia de ritmo visual y scroll: `cmpaisajismo.com/proyectos/`).
- Mucho espacio en blanco, foco absoluto en la fotografía y scroll fluido con animaciones suaves tipo *fade-in* al desplazarse.
- **IMPORTANTE:** NO incluir sección de "Tienda", carrito de compras ni precios. Es un sitio institucional y de portfolio.

---

## 3. Identidad y Paleta de Colores (Tailwind Custom Theme)
Registrar estos colores exactos en `tailwind.config`:
- `fondo`: `#F2F2F2` (Blanco grisáceo muy suave, limpio y luminoso para el fondo principal).
- `pino`: `#204037` (Verde pino profundo para textos principales, navbar activa y footer).
- `salvia`: `#5C736C` (Gris verdoso apagado para subtítulos, etiquetas y textos secundarios).
- `tierra`: `#A67458` (Tierra/óxido apagado para botones CTA, enlaces activos y destaques).
- `arena`: `#D9BBA9` (Arena/terracota claro para fondos de secciones secundarias, tarjetas o bordes sutiles).

---

## 4. Tipografía (Google Fonts)
- **Títulos (`font-serif`):** Serif elegante y clásica (`Cormorant Garamond` o `Playfair Display`).
- **Textos y navegación (`font-sans`):** Sans-serif limpia, legible y moderna (`Plus Jakarta Sans` o `Montserrat`).

---

## 5. Estructura y Plan de Implementación por Secciones

1. **Barra de navegación (Navbar):**
   - Fija en la parte superior (`fixed top-0 w-full z-50`), transparente sobre el Hero y con transición suave a fondo sólido `#F2F2F2` (`bg-fondo/95 backdrop-blur shadow-sm`) al hacer scroll.
   - Logo circular de "Sangre de mi tierra" a la izquierda y enlaces limpios a la derecha: *Inicio, Proyectos, Servicios, Estudio, Contacto*.
   - Menú hamburguesa responsive para dispositivos móviles (`md:hidden`).

2. **Hero Section (Portada):**
   - Imagen a pantalla completa (`h-screen`) de un parque/jardín de diseño con un overlay oscuro sutil para garantizar legibilidad.
   - Título principal **"SANGRE DE MI TIERRA"** y subtítulo **"Diseño de parques y jardines"** en tamaño destacado.
   - Botón CTA en tono tierra (`#A67458`) con hover a verde pino (`#204037`) que diga **"Ver Proyectos"**.

3. **Sección Proyectos (Foco principal):**
   - Galería en grilla responsive (`grid-cols-1 md:grid-cols-2 lg:grid-cols-3`) con proporción consistente en las fotos (`aspect-[4/3]`).
   - Botones de filtro por categoría manejados con JavaScript y atributos `data-category` (*Todos, Jardines Residenciales, Parques, Espacios Verdes*).
   - Efecto hover con zoom suave (`group-hover:scale-105`) mostrando nombre del proyecto y ubicación.
   - **Modal interactivo:** Al hacer clic en un proyecto, abrir un modal con imagen ampliada y ficha técnica (ubicación, año, superficie y concepto).

4. **Sección Servicios:**
   - Bloques limpios (`grid-cols-1 sm:grid-cols-2 lg:grid-cols-4`) con íconos SVG minimalistas en tonos `#5C736C` y `#A67458`:
     - *Diseño Paisajístico*
     - *Ejecución de Obras*
     - *Sistemas de Riego*
     - *Asesoramiento y Mantenimiento*

5. **Sección El Estudio (Nosotros):**
   - Layout dividido en dos columnas (`grid-cols-1 lg:grid-cols-2`) sobre un fondo suave (`bg-arena/25`): fotografía editorial a un lado y texto al otro contando la filosofía de "Sangre de mi tierra" (conexión con el entorno, especies adaptadas y diseño a medida).

6. **Contacto y Footer:**
   - Formulario minimalista con inputs estilizados (`border-b border-salvia bg-transparent focus:border-tierra`), listo para conectar a Formspree o Web3Forms. Botón de envío en `#A67458`.
   - Botón flotante de acceso directo a WhatsApp (`fixed bottom-6 right-6`).
   - Footer en verde pino oscuro (`#204037`) con tipografía en tono fondo/arena y enlaces a redes sociales.

---

## 6. Requisitos Técnicos y de UX
- Enfoque **Mobile-First**, 100% adaptable a celulares, tablets y escritorio.
- Animaciones suaves al hacer scroll implementadas con `IntersectionObserver` (efecto sutil de aparición sin recargar la experiencia).
- Código limpio, comentado y bien organizado. Usar imágenes de alta calidad de Unsplash relacionadas con paisajismo y jardines modernos como marcadores de posición.