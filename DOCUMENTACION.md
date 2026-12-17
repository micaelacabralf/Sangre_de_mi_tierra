# Documentación del proyecto – Sangre de mi tierra

Sitio web institucional y portfolio de **Sangre de mi tierra**, estudio de diseño de parques y jardines.
Este documento sirve para entender cómo está armada la página, cómo modificarla y cómo publicarla.
Actualizalo cada vez que hagas un cambio importante (ver "Registro de cambios" al final).

---

## 1. Resumen rápido

| Tema | Detalle |
|---|---|
| Tipo de sitio | Sitio de 4 páginas (Inicio, Proyectos, Servicios, Estudio), sin tienda ni precios |
| Tecnologías | HTML5 semántico, Tailwind CSS 3 (compilado), JavaScript puro |
| Tipografías | Cormorant Garamond (títulos) y Plus Jakarta Sans (textos), alojadas en el propio sitio |
| Formulario | Web3Forms (falta poner la Access Key) |
| Estado | Versión 1.1 – sitio en páginas separadas, foto de portada propia, proyectos de muestra |

---

## 2. Estructura de carpetas

```
Pagina Sangre de mi tierra/
├── index.html              ← Inicio: portada + 3 proyectos destacados + contacto
├── proyectos.html          ← todos los proyectos, con filtros
├── servicios.html          ← servicios
├── estudio.html            ← el estudio (nosotros)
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
│   └── img/                ← logo, favicon y (a futuro) fotos propias
│
├── tailwind.config.js      ← colores y fuentes de la marca
├── package.json            ← comandos para compilar el CSS
│
├── _headers                ← cabeceras de seguridad (Netlify / Cloudflare Pages)
├── vercel.json             ← cabeceras de seguridad (Vercel)
├── .htaccess               ← cabeceras de seguridad (hosting Apache / cPanel)
├── robots.txt, sitemap.xml ← para buscadores
└── .gitignore              ← lo que no se sube al repositorio
```

---

## 3. Páginas y secciones

Cada archivo tiene al principio un comentario con su estructura, y cada sección tiene su propio comentario.

| Página | Contenido |
|---|---|
| `index.html` (Inicio) | Portada con foto (`hero_portada.webp`) y botón "Ver Proyectos" → **3 proyectos destacados** + botón "Ver todos" → **Contacto** al final, dividido en datos de contacto y formulario |
| `proyectos.html` | Encabezado, **todos** los proyectos con filtros (Todos, Jardines Residenciales, Parques, Espacios Verdes), ficha en ventana emergente y llamado a contactar |
| `servicios.html` | Encabezado, los 4 servicios con íconos y llamado a contactar |
| `estudio.html` | Encabezado, foto + filosofía del estudio y botón a contacto |

En todas las páginas se repiten igual: la **navbar**, el **footer** y el **botón de WhatsApp**. Si cambiás algo en ellos (por ejemplo un enlace del menú), hay que cambiarlo en los 4 archivos.

El menú "Contacto" lleva a `index.html#contacto` (el final del Inicio).
La navbar es transparente sobre la portada o el encabezado verde y se vuelve sólida al bajar. El enlace de la página actual queda subrayado.

### Paleta de colores (en `tailwind.config.js`)

| Nombre | Color | Uso |
|---|---|---|
| `fondo` | `#F2F2F2` | Fondo principal |
| `pino` | `#204037` | Textos principales, footer |
| `salvia` | `#5C736C` | Subtítulos, textos secundarios |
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
3. Cambiá los textos: `titulo`, `categoria` (`residencial`, `parque` o `espacio-verde`), `ubicacion`, `anio`, `superficie`, `concepto`, `imagen`, `alt`.
4. `destacado: true` hace que aparezca en el Inicio (se muestran como máximo 3). Para cambiar los destacados, poné `true` en los que quieras y `false` en el resto.
5. Guardá y recargá la página.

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
| Content-Security-Policy (CSP) | las 4 páginas + archivos de cabeceras | Solo permite cargar scripts y estilos propios, y enviar el formulario solo a `api.web3forms.com`. Bloquea inyección de código (XSS). |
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

- [ ] Reemplazar las fotos de Unsplash de proyectos y estudio por fotos propias en `.webp` y quitar `https://images.unsplash.com` de la CSP (en `index.html`, `_headers`, `vercel.json`, `.htaccess`).
- [ ] Pedir la Access Key en [Web3Forms](https://web3forms.com) y reemplazar `TU_ACCESS_KEY_WEB3FORMS` en `index.html` (ver sección 4, "Conectar el formulario").
- [ ] Reemplazar el número de WhatsApp `5490000000000` (formato: 549 + código de área + número, sin espacios).
- [ ] Poner email y datos de contacto reales en la sección Contacto.
- [ ] Poner los enlaces reales de Instagram / Facebook / Pinterest (o borrar los que no se usen).
- [ ] Reemplazar `www.sangredemitierra.com` por el dominio real (las 4 páginas `.html`, `robots.txt`, `sitemap.xml`).
- [ ] Subir una imagen `assets/img/og-imagen.jpg` (1200×630) para la vista previa al compartir.
- [ ] Reemplazar el logo provisorio `assets/img/logo.svg` por el definitivo.
- [ ] Revisar textos de proyectos (los actuales son de ejemplo).
- [ ] Correr `npm run build` después de cualquier cambio de clases.

---

## 7. Cómo publicar

Qué archivos subir: **todo menos** `node_modules/`, `src/`, `package.json`, `package-lock.json`, `tailwind.config.js`, `.git/` y los `.md`.
(En Netlify/Vercel/Cloudflare no molesta subirlos, pero en un hosting tradicional conviene no hacerlo.)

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
| 17/12/2026 | 1.1 | Sitio dividido en páginas (Inicio, Proyectos, Servicios, Estudio). Formulario pasado de Formspree a Web3Forms. Inicio con 3 proyectos destacados y contacto al final, en dos bloques. Proyectos centralizados en `proyectos-datos.js`. Foto de portada propia (`hero_portada.webp`). |
| 17/12/2026 | 1.0 | Primera versión: estructura completa con Tailwind, navbar, hero, proyectos con filtros y modal, servicios, estudio, contacto, footer, WhatsApp, seguridad y documentación. |
