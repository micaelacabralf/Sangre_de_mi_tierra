# Documentación del proyecto – Sangre de mi tierra

Sitio web institucional y portfolio de **Sangre de mi tierra**, estudio de diseño de parques y jardines.
Este documento sirve para entender cómo está armada la página, cómo modificarla y cómo publicarla.
Actualizalo cada vez que hagas un cambio importante (ver "Registro de cambios" al final).

---

## 1. Resumen rápido

| Tema | Detalle |
|---|---|
| Tipo de sitio | Sitio de 4 páginas (Inicio, Sobre mí, Servicios, Proyectos) + Contacto al final del Inicio, sin tienda ni precios |
| Tecnologías | HTML5 semántico, Tailwind CSS 3 (compilado), JavaScript puro |
| Tipografías | Cormorant Garamond (títulos) y Plus Jakarta Sans (textos), alojadas en el propio sitio |
| Formulario | Web3Forms (falta poner la Access Key) |
| Estado | Versión 2.0 – 4 páginas, fotos y textos propios (faltan datos de cada proyecto) |

---

## 2. Estructura de carpetas

```
Pagina Sangre de mi tierra/
├── index.html              ← Inicio: portada + 3 proyectos destacados + contacto
├── sobre-mi.html           ← sobre mí (quiénes somos y filosofía)
├── servicios.html          ← servicios (qué hacemos y cómo trabajamos)
├── proyectos.html          ← todos los proyectos, con filtros
├── 404.html                ← página de "no encontrado"
├── DOCUMENTACION.md        ← este archivo
├── prompt_implementaci_n_web_sangre_de_mi_tierra.md  ← brief original
│
├── src/
│   └── input.css           ← estilos FUENTE (se edita este)
├── assets/
│   ├── css/styles.css      ← estilos COMPILADOS (no editar a mano)
│   ├── js/main.js          ← interactividad
│   ├── js/proyectos-datos.js ← LISTA DE PROYECTOS (se edita para sumar proyectos)
│   ├── fonts/              ← tipografías .woff2
│   └── img/                ← fotos y logos (ver más abajo cuáles usa la web)
│
├── tailwind.config.js      ← colores y fuentes de la marca
├── package.json            ← comandos (npm run build: compila CSS y arma public/)
├── scripts/preparar-public.js ← arma la carpeta public/ para publicar
├── public/                 ← (se genera sola) lo que se publica; no editar
│
├── _headers                ← cabeceras de seguridad (Netlify / Cloudflare Pages)
├── vercel.json             ← cabeceras de seguridad (Vercel)
├── .htaccess               ← cabeceras de seguridad (hosting Apache / cPanel)
├── favicon.ico             ← ícono de la pestaña del navegador
├── robots.txt, sitemap.xml ← para buscadores
└── .gitignore              ← lo que no se sube al repositorio
```

---

## 3. Páginas y secciones

Cada archivo tiene al principio un comentario con su estructura, y cada sección tiene su propio comentario. El código está formateado con [Prettier](https://prettier.io) (si usás VS Code, la extensión "Prettier" lo mantiene ordenado al guardar).

**Menú:** Inicio · Sobre mí · Servicios · Proyectos · Contacto

| Página | Contenido |
|---|---|
| `index.html` (Inicio) | Portada con la foto `banner.webp` (título y subtítulo, sin botón) → **3 proyectos destacados** + botón "Ver todos" → **Contacto** al final (datos de contacto + formulario) |
| `sobre-mi.html` | Encabezado "Quiénes somos", foto de Aylén + presentación, "Nuestra filosofía" con 3 pilares (bajo mantenimiento, creatividad, líneas orgánicas) |
| `servicios.html` | Encabezado, Encabezado verde "Del diseño a la obra verde", 5 servicios en tarjetas, "Cómo trabajamos" (4 pasos sobre fondo verde) y frase de cierre |
| `proyectos.html` | Encabezado, **todos** los proyectos con filtros (Todos, Jardines Residenciales, Parques, Espacios Verdes), ficha en ventana emergente y llamado a contactar |

En todas las páginas se repiten igual: la **navbar**, el **footer** (compacto: descripción | logo + Instagram | contacto, y derechos centrados abajo) y el **botón de WhatsApp**. Si cambiás algo en ellos (por ejemplo un enlace del menú), hay que cambiarlo en `index.html`, `sobre-mi.html`, `servicios.html` y `proyectos.html`.

El menú "Contacto" lleva a `index.html#contacto` (el final del Inicio).
La navbar es transparente sobre la portada o el encabezado verde y se vuelve sólida al bajar. El enlace de la página actual queda subrayado.

### Imágenes que usa la web

| Archivo | Dónde | Original |
|---|---|---|
| `assets/img/banner.webp` | Portada del Inicio | `banner.jpeg` (4 MB → optimizada a ~470 KB) |
| `assets/img/logo-sitio.png` | Menú, pie y página 404 | `logo-web.png` (7 MB → 256 px, ~100 KB) |
| `favicon.ico`, `assets/img/favicon-32.png` | Ícono de la pestaña (monograma ST) | `logo-web.png` |
| `assets/img/apple-touch-icon.png` | Ícono al guardar la web en el celular | `logo-web.png` |
| `assets/img/sobre-mi.webp` | Foto de la página Sobre mí | `Sobre_mi.jpeg` (1100 px, ~140 KB) |
| `assets/img/proyectos/*.webp` | Fotos de los proyectos (portada y galería) | `diseño1..25.jpeg` (1600 px, 110–530 KB c/u) |

Los originales pesados se quedan en la carpeta como respaldo pero **no se publican**: `npm run build` solo copia a `public/` las imágenes que alguna página o script menciona.

### Paleta de colores (en `tailwind.config.js`)

| Nombre | Color | Uso |
|---|---|---|
| `fondo` | `#F2F2F2` | Fondo principal |
| `pino` | `#204037` | Textos principales, footer |
| `salvia` | `#5C736C` | Subtítulos, textos secundarios |
| `tierra-oscuro` | `#8A5A3F` | Etiquetas chicas sobre títulos ("QUIÉNES SOMOS"), botón secundario |
| `tierra` | `#A67458` | Botones y destacados |
| `arena` | `#D9BBA9` | Fondos secundarios y bordes |

Se usan como clases: `bg-pino`, `text-tierra`, `border-arena`, etc.

---

## 4. Cómo hacer cambios habituales

### Ver la página en tu computadora
Doble clic en `index.html` la abre en el navegador. (Algunas funciones como el formulario solo andan una vez publicada.)

### Cambiar textos
Editá directamente `index.html`. Los comentarios `<!-- ... -->` indican qué es cada parte.

### Agregar, editar o quitar un proyecto
Los proyectos **no están escritos en el HTML**: están todos en `assets/js/proyectos-datos.js`, y las páginas los arman solas.
1. Abrí `assets/js/proyectos-datos.js` (con el Bloc de notas o VS Code).
2. Copiá un bloque `{ ... },` completo y pegalo arriba de todo de la lista.
3. Cambiá los textos: `titulo`, `categoria` (`residencial`, `parque`, `espacio-verde` o `ambientacion`), `ubicacion`, `anio`, `superficie`, `concepto`, `alt`. Si ubicación, año o superficie quedan vacíos (`''`), no se muestran.
4. En `imagenes` poné las fotos del proyecto, una por renglón (ej. `'assets/img/proyectos/jardin-papiros-1.webp',`). La primera es la portada de la tarjeta; con más de una, el modal muestra flechas para pasar de foto (también con las flechas del teclado) y la tarjeta dice "N fotos".
5. `destacado: true` hace que aparezca en el Inicio (se muestran como máximo 3). Para cambiar los destacados, poné `true` en los que quieras y `false` en el resto.
6. Guardá y recargá la página.

### Conectar el formulario (Web3Forms)
1. Entrá a https://web3forms.com, escribí tu correo en "Create your Access Key" y confirmá.
2. Te llega un mail con la **Access Key** (un código largo tipo `a1b2c3d4-....`).
3. En `index.html` buscá `TU_ACCESS_KEY_WEB3FORMS` y reemplazalo por esa clave.
4. Los mensajes del formulario te llegan a ese correo. Para cambiar el correo, se pide una clave nueva con el otro mail.

Es gratis hasta 250 envíos por mes. La clave puede estar en el código sin riesgo: solo sirve para mandarte mensajes a vos.

### Cambiar fotos
Guardá las fotos en `assets/img/` (ver `assets/img/LEEME-imagenes.md`) y cambiá el `src` correspondiente, por ejemplo `src="assets/img/hero.webp"`.

### Cambiar estilos o usar clases de Tailwind nuevas
Tailwind genera solo las clases que encuentra en el HTML. Si agregás clases nuevas hay que recompilar:
1. Instalar [Node.js](https://nodejs.org) (una sola vez).
2. En la carpeta del proyecto, abrir una terminal y correr `npm install` (una sola vez).
3. `npm run build` → regenera `assets/css/styles.css`.
   Mientras trabajás, `npm run dev` lo recompila automáticamente al guardar.

Los estilos propios (botones, campos, animaciones) están comentados en `src/input.css`.

---

## 5. Seguridad

La página es **estática** (no tiene base de datos ni login), lo que ya elimina la mayoría de los riesgos. Además:

| Medida | Dónde | Para qué sirve |
|---|---|---|
| Content-Security-Policy (CSP) | todas las páginas + archivos de cabeceras | Solo permite cargar scripts y estilos propios, y enviar el formulario solo a `api.web3forms.com`. Bloquea inyección de código (XSS). |
| Sin JavaScript ni estilos "inline" | todo el sitio | Permite una CSP estricta, sin `unsafe-inline`. |
| Tailwind compilado (no por CDN) | `assets/css/styles.css` | El CDN de Tailwind ejecuta código en el navegador y obliga a relajar la CSP. |
| Fuentes alojadas localmente | `assets/fonts/` | No se envían datos de las visitas a Google; CSP más cerrada. |
| HSTS | cabeceras | Obliga a usar siempre HTTPS. |
| X-Frame-Options / frame-ancestors | cabeceras | Nadie puede incrustar el sitio en otro (clickjacking). |
| X-Content-Type-Options, Referrer-Policy, Permissions-Policy | cabeceras | Endurecen el comportamiento del navegador. |
| `textContent` en vez de `innerHTML` | `main.js` | El modal nunca interpreta HTML: no se puede inyectar código. |
| Validación del formulario | HTML + `main.js` | Campos obligatorios, largos máximos, formato de email y teléfono. |
| Casilla trampa anti-spam (`botcheck`) | formulario | Los robots la marcan y su envío se descarta. |
| `rel="noopener noreferrer"` | enlaces externos | La pestaña nueva no puede controlar la nuestra. |
| `.htaccess` bloquea archivos internos | Apache | No se pueden leer `.git`, `src`, `package.json`, `.md`, etc. |
| Sin secretos en el código | todo | No hay contraseñas ni claves privadas. La Access Key de Web3Forms es pública por diseño: solo permite enviarte mensajes. `.env` está en `.gitignore`. |

**Importante:** la validación del navegador es una ayuda para la persona; la protección real contra spam la hace Web3Forms en su servidor.

Después de publicar, se puede verificar la seguridad en:
- https://securityheaders.com (debería dar **A** o **A+**)
- https://observatory.mozilla.org

---

## 6. Checklist antes de publicar

- [x] Fotos propias en proyectos y en "Sobre mí"; Unsplash quitado de la CSP.
- [ ] Completar títulos, ubicación, año y superficie de cada proyecto (hoy son provisorios) en `proyectos-datos.js`.
- [x] Texto definitivo de "Sobre mí" y página Servicios.
- [ ] Pedir la Access Key en [Web3Forms](https://web3forms.com) y reemplazar `TU_ACCESS_KEY_WEB3FORMS` en `index.html` (ver sección 4, "Conectar el formulario").
- [x] WhatsApp de Aylén cargado: 2954-269778 (`wa.me/5492954269778`).
- [x] Email (Ay.len.sosa3130@gmail.com), teléfono e Instagram cargados en Contacto y en el pie.
- [x] Redes: Instagram @sangredemitierra.lp en el pie; WhatsApp en el botón flotante y en Contacto.
- [ ] Reemplazar `www.sangredemitierra.com` por el dominio real (las páginas `.html`, `robots.txt`, `sitemap.xml`).
- [ ] Subir una imagen `assets/img/og-imagen.jpg` (1200×630) para la vista previa al compartir.
- [x] Logo definitivo colocado (`assets/img/logo-web.png`, generado desde `logo.png`) y favicon creado.
- [ ] Revisar textos de proyectos (los actuales son de ejemplo).
- [ ] Correr `npm run build` después de cualquier cambio de clases.

---

## 7. Cómo publicar

Al correr `npm run build` se genera la carpeta **`public/`** con solo lo que la web necesita (páginas, `assets/`, íconos, `robots.txt`, `sitemap.xml`). Los archivos internos (`src/`, `node_modules/`, `package.json`, los `.md`) **no** se publican. Ese armado lo hace `scripts/preparar-public.js`.

### Publicar en Vercel (desde GitHub)
1. Guardá los cambios en GitHub: en VS Code, panel **Control de código fuente** → escribí un mensaje → **Confirmar (Commit)** → **Sincronizar cambios (Push)**. Vercel solo ve lo que está en GitHub.
2. En Vercel, el proyecto lee `vercel.json`, que ya le indica todo: comando `npm run build` y carpeta de salida `public`. Si en **Settings → Build and Deployment** hay valores escritos a mano en *Build Command* u *Output Directory*, borrálos (o apagá el "Override") para que use los de `vercel.json`. *Framework Preset*: **Other**.
3. Cada push a GitHub vuelve a publicar la web sola.

### Hosting tradicional (cPanel / Apache)
Corré `npm run build` y subí **el contenido** de la carpeta `public/` (más el archivo `.htaccess`) a la carpeta `public_html` del hosting.

| Opción | Costo | Cabeceras de seguridad |
|---|---|---|
| **Netlify** o **Cloudflare Pages** (recomendado) | Gratis | Usa `_headers` automáticamente |
| **Vercel** | Gratis | Usa `vercel.json` automáticamente |
| Hosting tradicional (cPanel / Apache) | Pago | Usa `.htaccess` automáticamente |

En todos los casos activar **HTTPS** (certificado SSL gratuito, suele venir incluido).

---

## 8. Pendientes / ideas a futuro

- Página individual por proyecto con galería de varias fotos.
- Convertir navbar y footer en un componente único (con un generador de sitios) para no repetirlos en cada página.
- Sección de testimonios de clientes.
- Versión en inglés.
- Aviso de privacidad (si el formulario guarda datos personales).

---

## 9. Registro de cambios

| Fecha | Versión | Cambio |
|---|---|---|
| 19/12/2026 | 2.2 | Viñeta oscura en la foto de portada (clase `vineta`). En la web se nombra solo a "Aylén" (Sobre mí y pie de página). |
| 19/12/2026 | 2.1 | Se quitaron los botones de Sobre mí, Servicios ("Pedí tu presupuesto") y Proyectos ("Contactanos"): el contacto ya está en el menú. En Servicios queda un solo título, "Del diseño a la obra verde", en el encabezado verde. |
| 19/12/2026 | 2.0 | Textos propios en Sobre mí (quiénes somos y filosofía). Nueva página Servicios (qué hacemos y cómo trabajamos) y su lugar en el menú. Etiquetas de sección en color tierra oscuro y palabras destacadas de los títulos en tierra, para que resalten. Nuevo botón secundario. |
| 19/12/2026 | 1.9 | Fotos reales: 25 fotos agrupadas en 16 proyectos (`assets/img/proyectos/`), con galería en el modal (flechas, contador y teclado). Nueva categoría y filtro "Ambientación". Foto propia en Sobre mí. Se quitó Unsplash de la CSP: la web solo carga imágenes propias. |
| 19/12/2026 | 1.8 | Pie más compacto: una fila con descripción, logo + Instagram al centro y contacto; derechos centrados. Se quitó WhatsApp del pie (ya está el botón flotante). |
| 19/12/2026 | 1.7 | Pie de página nuevo: logo centrado, Instagram y WhatsApp, descripción con el nombre de Aylén Sosa Cañas y datos de contacto. Datos reales de contacto (email, WhatsApp 2954-269778, Instagram @sangredemitierra.lp) en el pie, la sección Contacto y el botón flotante. |
| 19/12/2026 | 1.6 | Portada: sombra del texto más marcada, foto un poco más oscura y se quitó el botón "Ver Proyectos" (ya hay otros enlaces a proyectos). |
| 19/12/2026 | 1.5 | Sombra suave en el título y subtítulo de la portada (clase `sombra-texto` en `src/input.css`). Se corrigió una etiqueta `<main>` duplicada y se ordenó/indentó todo el HTML y JS con Prettier. Se borraron `servicios.html` y `estudio.html`. |
| 19/12/2026 | 1.4 | Se quitó la página Servicios y sus enlaces. Menú nuevo: Inicio, Sobre mí, Proyectos, Contacto. `estudio.html` pasa a `sobre-mi.html` (texto en primera persona). Portada con la foto `banner`. Logo en alta calidad (`logo-sitio.png`) y favicons regenerados. `npm run build` publica solo las páginas de la lista y las imágenes que se usan. |
| 17/12/2026 | 1.3 | Arreglo para Vercel: `npm run build` ahora arma la carpeta `public/` (script `scripts/preparar-public.js`) y `vercel.json` indica comando y carpeta de salida. |
| 17/12/2026 | 1.2 | Logo definitivo (`assets/img/logo-web.png`, recortado en círculo con fondo transparente desde `logo.png`). Favicon nuevo con el monograma ST: `favicon.ico` (raíz), `assets/img/favicon-32.png` y `assets/img/apple-touch-icon.png` (ícono para celulares). |
| 17/12/2026 | 1.1 | Sitio dividido en páginas (Inicio, Proyectos, Servicios, Estudio). Formulario pasado de Formspree a Web3Forms. Inicio con 3 proyectos destacados y contacto al final, en dos bloques. Proyectos centralizados en `proyectos-datos.js`. Foto de portada propia (`hero_portada.webp`). |
| 17/12/2026 | 1.0 | Primera versión: estructura completa con Tailwind, navbar, hero, proyectos con filtros y modal, servicios, estudio, contacto, footer, WhatsApp, seguridad y documentación. |
