# Carpeta de imágenes

Acá van las fotos propias del sitio. Recomendaciones:

- Formato **.webp** (pesa mucho menos que .jpg). Se puede convertir gratis en https://squoosh.app
- Ancho máximo: 2000 px para la portada (hero), 1600 px para proyectos.
- Nombres sin espacios ni tildes: `hero.webp`, `proyecto-la-pampa.webp`, `estudio.webp`.
- Antes de subir, borrar los datos de ubicación GPS de las fotos (metadatos EXIF).

Las fotos de los proyectos van en `proyectos/`, con el nombre del proyecto y un
número: `jardin-papiros-1.webp`, `jardin-papiros-2.webp`... Después se agregan a
la lista `imagenes` del proyecto en `assets/js/proyectos-datos.js`.

La web ya no usa fotos externas: la CSP solo permite imágenes del propio sitio.
Si alguna vez se usa una foto de otro sitio, hay que agregar ese dominio a `img-src`
(en las 3 páginas, `_headers`, `.htaccess` y `vercel.json`).
