/**
 * ================================================================
 *  PREPARAR CARPETA "public" PARA PUBLICAR
 * ================================================================
 *  Vercel (y otros servicios) publican SOLO el contenido de la
 *  carpeta "public". Este script la arma copiando únicamente lo que
 *  la web necesita, así NO quedan a la vista archivos internos
 *  (src/, node_modules/, package.json, los .md) ni fotos originales
 *  pesadas que la web no usa.
 *
 *  Se ejecuta solo al correr:  npm run build
 *
 *  SI AGREGÁS UNA PÁGINA NUEVA (.html), sumala a la lista PAGINAS.
 *  Las imágenes se copian solas si alguna página o archivo .js las
 *  menciona (por ejemplo, una foto nueva en proyectos-datos.js).
 * ================================================================
 */
const fs = require('fs');
const path = require('path');

const raiz = path.join(__dirname, '..');
const destino = path.join(raiz, 'public');

// Páginas que se publican (las que no estén acá NO se publican).
const PAGINAS = ['index.html', 'sobre-mi.html', 'servicios.html', 'proyectos.html', '404.html'];
// Otros archivos sueltos de la raíz.
const OTROS = ['favicon.ico', 'robots.txt', 'sitemap.xml', '_headers'];

// 1) Empezamos de cero cada vez (borra la carpeta public anterior).
fs.rmSync(destino, { recursive: true, force: true });
fs.mkdirSync(destino);

// 2) Copiamos páginas y archivos sueltos.
[...PAGINAS, ...OTROS].forEach((f) => {
  const origen = path.join(raiz, f);
  if (fs.existsSync(origen)) fs.copyFileSync(origen, path.join(destino, f));
  else console.warn(`Aviso: no existe ${f}`);
});

// 3) Texto de todas las páginas y scripts, para saber qué imágenes se usan.
const textoUsado = [
  ...PAGINAS.map((f) => path.join(raiz, f)),
  ...fs.readdirSync(path.join(raiz, 'assets/js')).map((f) => path.join(raiz, 'assets/js', f)),
]
  .filter((f) => fs.existsSync(f))
  .map((f) => fs.readFileSync(f, 'utf8'))
  .join('\n');

// 4) Carpeta assets: css, js y fuentes completas; de img solo lo que se usa.
let omitidas = 0;
fs.cpSync(path.join(raiz, 'assets'), path.join(destino, 'assets'), {
  recursive: true,
  filter: (origen) => {
    if (origen.endsWith('.md')) return false;
    const rel = path.relative(raiz, origen).split(path.sep).join('/');
    if (rel.startsWith('assets/img/') && fs.statSync(origen).isFile()) {
      const usada = textoUsado.includes(rel);
      if (!usada) omitidas++;
      return usada;
    }
    return true;
  },
});

console.log(`Carpeta public lista. Imágenes no usadas que no se publican: ${omitidas}`);
