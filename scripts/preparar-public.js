/**
 * ================================================================
 *  PREPARAR CARPETA "public" PARA PUBLICAR
 * ================================================================
 *  Vercel (y otros servicios) publican SOLO el contenido de la
 *  carpeta "public". Este script la arma copiando únicamente los
 *  archivos que necesita la web, así NO quedan a la vista archivos
 *  internos como src/, node_modules/, package.json o los .md.
 *
 *  Se ejecuta solo al correr:  npm run build
 *  No hace falta tocar nada acá salvo que agregues archivos nuevos
 *  en la raíz (por ejemplo otra página .html se copia sola).
 * ================================================================
 */
const fs = require('fs');
const path = require('path');

const raiz = path.join(__dirname, '..');
const destino = path.join(raiz, 'public');

// 1) Empezamos de cero cada vez (borra la carpeta public anterior).
fs.rmSync(destino, { recursive: true, force: true });
fs.mkdirSync(destino);

// 2) Archivos sueltos de la raíz: todas las páginas .html y los de buscadores/íconos.
const sueltos = fs
  .readdirSync(raiz)
  .filter((f) => f.endsWith('.html') || ['favicon.ico', 'robots.txt', 'sitemap.xml', '_headers'].includes(f));
sueltos.forEach((f) => fs.copyFileSync(path.join(raiz, f), path.join(destino, f)));

// 3) Carpeta assets completa (css, js, fuentes e imágenes), sin los .md de notas.
fs.cpSync(path.join(raiz, 'assets'), path.join(destino, 'assets'), {
  recursive: true,
  filter: (origen) => !origen.endsWith('.md'),
});

console.log(`Carpeta public lista: ${sueltos.length} archivos en la raíz + assets/`);
