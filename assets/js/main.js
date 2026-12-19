/**
 * ================================================================
 *  SANGRE DE MI TIERRA – Interactividad del sitio (main.js)
 * ================================================================
 *  JavaScript puro, sin librerías. Cada bloque está separado y
 *  comentado. Índice:
 *    1. Arranque
 *    2. Navbar: cambio de fondo al hacer scroll
 *    3. Menú de celular (hamburguesa)
 *    4. Armado de las tarjetas de proyectos (desde proyectos-datos.js)
 *    5. Animaciones de aparición (IntersectionObserver)
 *    6. Filtros de proyectos
 *    7. Modal (ficha técnica y galería de fotos de cada proyecto)
 *    8. Formulario de contacto: validación y envío seguro
 *    9. Año actual en el footer
 *
 *  SEGURIDAD: en todo el archivo se usa textContent (nunca innerHTML)
 *  para escribir texto en la página. Así, aunque un dato tuviera
 *  código, el navegador lo muestra como texto y no lo ejecuta.
 * ================================================================
 */

'use strict';

/* ----------------------------------------------------------------
   1. ARRANQUE
   Quitamos la clase "sin-js" del <html>. Si JavaScript está
   desactivado, esa clase queda y el CSS muestra todo sin animar.
   ---------------------------------------------------------------- */
document.documentElement.classList.remove('sin-js');

document.addEventListener('DOMContentLoaded', () => {
  iniciarNavbar();
  iniciarMenuMovil();
  dibujarProyectos(); // antes de las animaciones, filtros y modal
  iniciarAnimaciones();
  iniciarFiltros();
  iniciarModal();
  iniciarFormulario();
  ponerAnioActual();
});

/* ----------------------------------------------------------------
   2. NAVBAR
   Transparente arriba de todo (sobre la foto del Hero). Al bajar
   más de 60px, se le agrega la clase "solida" y el CSS le pone
   fondo claro, desenfoque y sombra.
   ---------------------------------------------------------------- */
function iniciarNavbar() {
  const navbar = document.getElementById('navbar');
  if (!navbar) return;

  const actualizar = () => {
    const menuAbierto = document.getElementById('btn-menu')?.getAttribute('aria-expanded') === 'true';
    navbar.classList.toggle('solida', window.scrollY > 60 || menuAbierto);
  };

  actualizar();
  // { passive: true } mejora el rendimiento del scroll.
  window.addEventListener('scroll', actualizar, { passive: true });
}

/* ----------------------------------------------------------------
   3. MENÚ DE CELULAR
   Abre/cierra el panel con los enlaces. Se cierra solo al tocar
   un enlace o al presionar Escape.
   ---------------------------------------------------------------- */
function iniciarMenuMovil() {
  const boton = document.getElementById('btn-menu');
  const menu = document.getElementById('menu-movil');
  const navbar = document.getElementById('navbar');
  if (!boton || !menu || !navbar) return;

  const cambiar = (abrir) => {
    menu.classList.toggle('hidden', !abrir);
    boton.setAttribute('aria-expanded', String(abrir));
    boton.setAttribute('aria-label', abrir ? 'Cerrar menú' : 'Abrir menú');
    // Con el menú abierto la navbar siempre va sólida para que se lea.
    navbar.classList.toggle('solida', abrir || window.scrollY > 60);
  };

  boton.addEventListener('click', () => cambiar(menu.classList.contains('hidden')));
  menu.querySelectorAll('a').forEach((enlace) => enlace.addEventListener('click', () => cambiar(false)));
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !menu.classList.contains('hidden')) cambiar(false);
  });
}

/* ----------------------------------------------------------------
   4. TARJETAS DE PROYECTOS
   Lee la lista PROYECTOS (assets/js/proyectos-datos.js) y arma una
   tarjeta por cada uno dentro de <ul id="grilla-proyectos">.
     data-mostrar="destacados" → solo los destacados (máx. 3) – Inicio
     data-mostrar="todos"      → todos – página Proyectos
   Cada tarjeta guarda su ficha en atributos data-* que después usan
   los filtros y el modal.
   SEGURIDAD: se crean los elementos uno por uno con createElement y
   textContent (nunca innerHTML), así ningún texto se ejecuta como código.
   ---------------------------------------------------------------- */
const NOMBRE_CATEGORIA = {
  residencial: 'Jardín residencial',
  parque: 'Parque',
  'espacio-verde': 'Espacio verde',
  ambientacion: 'Ambientación',
};

// Guarda la lista de fotos de cada tarjeta para que la use la galería del modal.
const FOTOS_DE_TARJETA = new WeakMap();

function dibujarProyectos() {
  const grilla = document.getElementById('grilla-proyectos');
  if (!grilla || typeof PROYECTOS === 'undefined') return;

  const lista = grilla.dataset.mostrar === 'destacados' ? PROYECTOS.filter((p) => p.destacado).slice(0, 3) : PROYECTOS;

  // Pequeña ayuda para crear un elemento con clases y texto.
  const crear = (etiqueta, clases, texto) => {
    const el = document.createElement(etiqueta);
    if (clases) el.className = clases;
    if (texto) el.textContent = texto;
    return el;
  };

  lista.forEach((p) => {
    // <li> con la ficha técnica en data-*
    const li = crear('li', 'proyecto revelar');
    li.dataset.category = p.categoria;
    li.dataset.ubicacion = p.ubicacion || '';
    li.dataset.anio = p.anio || '';
    li.dataset.superficie = p.superficie || '';
    li.dataset.concepto = p.concepto || '';

    // La tarjeta es un <button> para que funcione con teclado.
    const boton = crear('button', 'group block w-full text-left');
    boton.type = 'button';
    boton.setAttribute('aria-haspopup', 'dialog');

    // Foto con zoom suave al pasar el mouse
    const marco = crear('div', 'relative aspect-[4/3] overflow-hidden bg-arena/40');
    const img = crear('img', 'h-full w-full object-cover transition-transform duration-700 group-hover:scale-105');
    // Fotos del proyecto: "imagenes" (lista) o, en proyectos viejos, "imagen" (una sola).
    const fotos = Array.isArray(p.imagenes) && p.imagenes.length ? p.imagenes : [p.imagen].filter(Boolean);
    FOTOS_DE_TARJETA.set(li, fotos);
    img.src = fotos[0] || '';
    img.alt = p.alt || p.titulo;
    img.loading = 'lazy';
    img.width = 1200;
    img.height = 900;

    // Capa "Ver ficha" que aparece con el hover
    const capa = crear(
      'div',
      'absolute inset-0 flex items-end bg-pino/0 p-6 transition-colors duration-500 group-hover:bg-pino/40',
    );
    capa.append(
      crear(
        'span',
        'translate-y-2 text-sm uppercase tracking-[0.2em] text-fondo opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100',
        'Ver ficha',
      ),
    );
    marco.append(img, capa);

    // Título y línea "Ubicación · Categoría"
    const titulo = crear('h3', 'proyecto-titulo mt-5 font-serif text-2xl text-pino', p.titulo);
    const ciudad = (p.ubicacion || '').split(',')[0].trim();
    const textoSub = [ciudad, NOMBRE_CATEGORIA[p.categoria]].filter(Boolean).join(' · ');
    const sub = crear('p', 'mt-1 text-sm text-salvia', textoSub);
    // Si hay más de una foto, lo avisamos en la tarjeta.
    if (fotos.length > 1) {
      marco.append(
        crear(
          'span',
          'absolute right-3 top-3 bg-pino/80 px-2 py-1 text-xs tracking-wider text-fondo',
          `${fotos.length} fotos`,
        ),
      );
    }

    boton.append(marco, titulo, sub);
    li.append(boton);
    grilla.append(li);
  });
}

/* ----------------------------------------------------------------
   5. ANIMACIONES AL HACER SCROLL
   Todo elemento con la clase "revelar" aparece suavemente cuando
   entra en pantalla. Se observa una sola vez (después se deja de
   vigilar para no gastar recursos).
   ---------------------------------------------------------------- */
function iniciarAnimaciones() {
  const elementos = document.querySelectorAll('.revelar');

  // Navegadores muy viejos: mostramos todo directamente.
  if (!('IntersectionObserver' in window)) {
    elementos.forEach((el) => el.classList.add('visible'));
    return;
  }

  const observador = new IntersectionObserver(
    (entradas, obs) => {
      entradas.forEach((entrada) => {
        if (entrada.isIntersecting) {
          entrada.target.classList.add('visible');
          obs.unobserve(entrada.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -40px 0px' },
  );

  elementos.forEach((el) => observador.observe(el));
}

/* ----------------------------------------------------------------
   6. FILTROS DE PROYECTOS
   Cada botón tiene data-filtro="residencial|parque|espacio-verde|ambientacion|todos".
   Cada proyecto tiene data-category con su categoría.
   Se muestran solo los que coinciden.
   ---------------------------------------------------------------- */
function iniciarFiltros() {
  const botones = document.querySelectorAll('[data-filtro]');
  const proyectos = document.querySelectorAll('.proyecto');
  const sinResultados = document.getElementById('sin-resultados');

  botones.forEach((boton) => {
    boton.addEventListener('click', () => {
      const filtro = boton.dataset.filtro;

      // Marcamos el botón activo (aria-pressed también lo usa el CSS).
      botones.forEach((b) => b.setAttribute('aria-pressed', String(b === boton)));

      let visibles = 0;
      proyectos.forEach((proyecto) => {
        const coincide = filtro === 'todos' || proyecto.dataset.category === filtro;
        proyecto.classList.toggle('hidden', !coincide);
        if (coincide) {
          proyecto.classList.add('visible'); // por si todavía no se había animado
          visibles++;
        }
      });

      sinResultados?.classList.toggle('hidden', visibles > 0);
    });
  });
}

/* ----------------------------------------------------------------
   7. MODAL DE PROYECTO (con galería de fotos)
   Al tocar una tarjeta, se copian sus datos al <dialog> y se abre.
   Si el proyecto tiene varias fotos, aparecen las flechas ‹ › y el
   contador "1 / 4". También se puede pasar de foto con las flechas
   del teclado. Se cierra con la X, con Escape (lo hace el
   navegador) o tocando fuera de la ventana.
   ---------------------------------------------------------------- */
function iniciarModal() {
  const modal = document.getElementById('modal-proyecto');
  if (!modal || typeof modal.showModal !== 'function') return;

  const campos = {
    imagen: document.getElementById('modal-imagen'),
    titulo: document.getElementById('modal-titulo'),
    ubicacion: document.getElementById('modal-ubicacion'),
    anio: document.getElementById('modal-anio'),
    superficie: document.getElementById('modal-superficie'),
    concepto: document.getElementById('modal-concepto'),
  };
  const btnAnterior = document.getElementById('modal-anterior');
  const btnSiguiente = document.getElementById('modal-siguiente');
  const contador = document.getElementById('modal-contador');

  // Estado de la galería abierta.
  let fotos = [];
  let actual = 0;
  let textoAlt = '';

  const mostrarFoto = (indice) => {
    if (!fotos.length) return;
    actual = (indice + fotos.length) % fotos.length; // da la vuelta al llegar al final
    campos.imagen.src = fotos[actual];
    campos.imagen.alt = fotos.length > 1 ? `${textoAlt} (foto ${actual + 1} de ${fotos.length})` : textoAlt;
    if (contador) contador.textContent = `${actual + 1} / ${fotos.length}`;
  };

  // Escribe un dato de la ficha; si está vacío, oculta su renglón.
  const ponerDato = (campo, valor) => {
    if (!campo) return;
    campo.textContent = valor;
    campo.parentElement?.classList.toggle('hidden', !valor);
  };

  document.querySelectorAll('.proyecto').forEach((proyecto) => {
    const boton = proyecto.querySelector('button');
    const img = proyecto.querySelector('img');
    const titulo = proyecto.querySelector('.proyecto-titulo');

    boton?.addEventListener('click', () => {
      fotos = FOTOS_DE_TARJETA.get(proyecto) || [img.src];
      textoAlt = img.alt;
      const varias = fotos.length > 1;
      [btnAnterior, btnSiguiente, contador].forEach((el) => el?.classList.toggle('hidden', !varias));
      mostrarFoto(0);

      // textContent = siempre texto plano (seguro).
      campos.titulo.textContent = titulo?.textContent.trim() ?? '';
      ponerDato(campos.ubicacion, proyecto.dataset.ubicacion);
      ponerDato(campos.anio, proyecto.dataset.anio);
      ponerDato(campos.superficie, proyecto.dataset.superficie);
      campos.concepto.textContent = proyecto.dataset.concepto ?? '';
      // Si no quedó ningún dato, ocultamos también la línea de la ficha.
      const lista = campos.ubicacion?.closest('dl');
      lista?.classList.toggle('hidden', !lista.querySelector('div:not(.hidden)'));

      modal.showModal();
      document.body.classList.add('overflow-hidden'); // evita que se mueva el fondo
    });
  });

  btnAnterior?.addEventListener('click', () => mostrarFoto(actual - 1));
  btnSiguiente?.addEventListener('click', () => mostrarFoto(actual + 1));

  // Flechas del teclado para pasar de foto.
  modal.addEventListener('keydown', (e) => {
    if (fotos.length < 2) return;
    if (e.key === 'ArrowLeft') mostrarFoto(actual - 1);
    if (e.key === 'ArrowRight') mostrarFoto(actual + 1);
  });

  const cerrar = () => modal.close();
  document.getElementById('modal-cerrar')?.addEventListener('click', cerrar);

  // Clic en el fondo oscuro (fuera del contenido) = cerrar.
  modal.addEventListener('click', (e) => {
    if (e.target === modal) cerrar();
  });

  // Al cerrarse por cualquier vía, devolvemos el scroll a la página.
  modal.addEventListener('close', () => document.body.classList.remove('overflow-hidden'));
}

/* ----------------------------------------------------------------
   8. FORMULARIO DE CONTACTO
   - Valida cada campo antes de enviar y muestra mensajes claros.
   - Envía con fetch a Web3Forms (sin recargar la página).
   - Bloquea el botón mientras envía (evita envíos duplicados).
   - Si la Access Key de Web3Forms todavía no se configuró, avisa y no envía.
   NOTA: la validación del navegador ayuda a la persona, pero la
   protección real la hace el servidor (Web3Forms filtra spam y
   limita envíos). Nunca confiar solo en la validación del front.
   ---------------------------------------------------------------- */
function iniciarFormulario() {
  const form = document.getElementById('form-contacto');
  const estado = document.getElementById('estado-form');
  if (!form || !estado) return;

  // Mensajes de error en español para cada tipo de problema.
  const mensajeDeError = (campo) => {
    const v = campo.validity;
    if (v.valueMissing) return 'Este campo es obligatorio.';
    if (v.typeMismatch && campo.type === 'email') return 'Ingresá un email válido (ej. nombre@correo.com).';
    if (v.tooShort) return `Escribí al menos ${campo.minLength} caracteres.`;
    if (v.tooLong) return `Máximo ${campo.maxLength} caracteres.`;
    if (v.patternMismatch) return 'Usá solo números, espacios, +, - o paréntesis.';
    return '';
  };

  // Muestra u oculta el error debajo de un campo. Devuelve true si es válido.
  const validarCampo = (campo) => {
    // Quitamos espacios sobrantes antes de validar.
    if (campo.type !== 'email' && typeof campo.value === 'string') {
      campo.value = campo.value.replace(/^\s+/, '');
    }
    const error = campo.parentElement.querySelector('.error');
    const texto = campo.checkValidity() ? '' : mensajeDeError(campo);
    campo.setAttribute('aria-invalid', String(Boolean(texto)));
    if (error) {
      error.textContent = texto;
      error.classList.toggle('hidden', !texto);
    }
    return !texto;
  };

  const camposValidables = form.querySelectorAll('input:not([type="hidden"]):not([name="botcheck"]), textarea');

  // Validamos al salir de cada campo (no mientras se escribe, para no molestar).
  camposValidables.forEach((campo) => {
    campo.addEventListener('blur', () => validarCampo(campo));
    campo.addEventListener('input', () => {
      if (campo.getAttribute('aria-invalid') === 'true') validarCampo(campo);
    });
  });

  const mostrarEstado = (texto, tipo) => {
    estado.textContent = texto;
    estado.className = `text-sm ${tipo === 'ok' ? 'text-pino' : 'text-red-700'}`;
  };

  form.addEventListener('submit', async (e) => {
    e.preventDefault();

    // 1) Validar todo.
    let primeroConError = null;
    camposValidables.forEach((campo) => {
      if (!validarCampo(campo) && !primeroConError) primeroConError = campo;
    });
    if (primeroConError) {
      primeroConError.focus();
      mostrarEstado('Revisá los campos marcados.', 'error');
      return;
    }

    // 2) Trampa anti-spam: si un robot marcó la casilla oculta, no enviamos.
    if (form.querySelector('[name="botcheck"]')?.checked) return;

    // 3) Verificar que la Access Key de Web3Forms esté configurada.
    const clave = form.querySelector('[name="access_key"]')?.value || '';
    if (!clave || clave.includes('TU_ACCESS_KEY')) {
      mostrarEstado('El formulario todavía no está conectado (falta la Access Key de Web3Forms).', 'error');
      return;
    }

    // 4) Enviar.
    const boton = form.querySelector('button[type="submit"]');
    boton.disabled = true;
    boton.classList.add('opacity-60', 'cursor-wait');
    mostrarEstado('Enviando…', 'ok');

    try {
      const respuesta = await fetch(form.action, {
        method: 'POST',
        body: new FormData(form),
        headers: { Accept: 'application/json' },
      });

      // Web3Forms responde con JSON: { success: true/false, message: '...' }
      const datos = await respuesta.json().catch(() => ({}));

      if (respuesta.ok && datos.success !== false) {
        form.reset();
        mostrarEstado('¡Gracias! Recibimos tu mensaje y te responderemos pronto.', 'ok');
      } else {
        mostrarEstado('No pudimos enviar el mensaje. Probá de nuevo o escribinos por WhatsApp.', 'error');
      }
    } catch {
      mostrarEstado('Sin conexión. Revisá tu internet e intentá de nuevo.', 'error');
    } finally {
      boton.disabled = false;
      boton.classList.remove('opacity-60', 'cursor-wait');
    }
  });
}

/* ----------------------------------------------------------------
   9. AÑO ACTUAL EN EL FOOTER
   Así el © siempre muestra el año en curso sin editar el HTML.
   ---------------------------------------------------------------- */
function ponerAnioActual() {
  const anio = document.getElementById('anio-actual');
  if (anio) anio.textContent = String(new Date().getFullYear());
}
