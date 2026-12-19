/**
 * ============================================================
 *  CONFIGURACIÓN DE TAILWIND – Sangre de mi tierra
 * ============================================================
 *  Acá se registra la identidad visual del sitio (colores y
 *  tipografías). Todas las clases como `bg-pino`, `text-tierra`
 *  o `font-serif` salen de este archivo.
 *
 *  Para regenerar el CSS después de cambiar el HTML o este
 *  archivo, ejecutá en la carpeta del proyecto:
 *      npm run build      (una vez, minificado)
 *      npm run dev        (se recompila solo mientras editás)
 * ============================================================
 */

/** @type {import('tailwindcss').Config} */
module.exports = {
  // Archivos donde Tailwind busca clases. Si agregás páginas
  // nuevas (.html) o scripts que usen clases, sumalos acá.
  content: ['./*.html', './assets/js/**/*.js'],

  theme: {
    extend: {
      // ---------- Paleta de marca (colores exactos del brief) ----------
      colors: {
        fondo: '#F2F2F2', // Fondo principal, blanco grisáceo luminoso
        pino: '#204037', // Verde pino: textos principales, navbar activa, footer
        salvia: '#5C736C', // Gris verdoso: subtítulos, etiquetas, texto secundario
        tierra: '#A67458', // Tierra/óxido: botones CTA, enlaces activos, destaques
        'tierra-oscuro': '#8A5A3F', // Tierra más oscuro: etiquetas chicas (se lee mejor sobre fondo claro)
        arena: '#D9BBA9', // Arena claro: fondos secundarios, tarjetas, bordes
      },

      // ---------- Tipografías (alojadas en assets/fonts, sin Google) ----------
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'Georgia', 'serif'], // Títulos
        sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'], // Textos y menú
      },

      // ---------- Animación de aparición al hacer scroll ----------
      transitionDuration: {
        900: '900ms',
      },
    },
  },
  plugins: [],
};
