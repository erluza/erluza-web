'use strict';

(function () {
  const TEXTOS = {
    es: {
      'salto': 'Saltar al contenido',
      'doc.titulo': 'erluza / inicio',
      'doc.desc': 'Sitio personal de erluza: programación, hardware, Linux y juegos retro. Proyectos, experimentos y notas.',
      'nav.secciones': 'Secciones',
      'nav.inicio': 'Inicio',
      'nav.sobre': 'Sobre mí',
      'nav.blog': 'Blog',
      'idioma.grupo': 'Idioma',
      'home.ante': 'Sitio personal de',
      'hero.tagline': 'hago boludeces con la pc!',
      'hero.intro': 'experimento con programación, hardware, linux y videojuegos. en esta página comparto algunas de las cosas que hice. también hay links de contacto!',
      'proyectos': 'Proyectos',
      'cat.aplicaciones': 'Aplicaciones',
      'cat.herramientas': 'Herramientas',
      'cat.experimentos': 'Experimentos',
      'desc.opticraft': 'Directorio de ports comunitarios de OptiCraft Heritage y herramientas para editar paquetes de texturas en el navegador.',
      'desc.l98': 'Arribos en tiempo real y horarios de la línea 98 en el sur del AMBA.',
      'desc.openllega': 'Arribos de colectivos del AMBA de varias empresas, con actualización automática y ubicación del usuario.',
      'desc.bondibase': 'Reseñas y calificaciones de líneas de colectivo del AMBA, con alertas de servicio y tarjetas para compartir.',
      'desc.sofse': 'Cartelera de arribos, radar GPS y horarios de los trenes del AMBA, con datos públicos de SOFSE.',
      'desc.l582': 'Arribos en tiempo real, mapa de unidades y paradas de la línea 582.',
      'desc.b': 'Lenguaje de programación mínimo hecho en broma, con intérprete de bytecode en C99 y una implementación de referencia en Python.',
      'desc.openboast': 'Alternativa casera a TravelBoast: recorridos animados con vehículo, carteles y grabación en el navegador.',
      'desc.s2m': 'Navegador web para PlayStation 2 escrito en C: motor HTML5/CSS propio, red HTTP y teclado y mouse USB.',
      'accion.abrir': 'Abrir sitio',
      'redes.titulo': 'Redes y contacto',
      'cafe.boton': 'Invitame un café',
      'cafe.texto': 'si les es útil algo pueden aportar a la causa!!!',
      'sobre.doc.titulo': 'erluza / sobre mí',
      'sobre.doc.desc': 'Programación, hardware, Linux y juegos retro. La experiencia de erluza con HTML/CSS/JS, Python y C/C++, y sus proyectos para PS2, Dreamcast y PSP.',
      'sobre.titulo': 'Sobre mí',
      'sobre.tagline': 'soy erluza, hago boludeces con la pc!',
      'fig.caption': 'Computadora retro y bandera argentina.',
      'sobre.p1': 'tengo conocimientos de HTML/CSS/JS, Python y C/C++. empecé a experimentar con programación alrededor de 2017, inicialmente con Visual Basic. aprendo principalmente por mi cuenta, investigando y experimentando, aunque también suelo apoyarme en herramientas modernas (guiño guiño) para desarrollar algunas de mis ideas. no considero que todavía tenga los conocimientos suficientes, pero hice cosas interesantes.',
      'sobre.p2': 'me gusta desarrollar aplicaciones, experimentar con hardware, modificar algunos juegos que me gustan y curiosear cómo están hechos. también tengo bastante interés por el software retro y el desarrollo para plataformas con recursos limitados. hice experimentos y proyectos para PlayStation 2, Dreamcast, PSP, Nintendo DS y PC de bajos recursos.',
      'sobre.p3': 'uso Linux habitualmente (actualmente EndeavourOS) y suelo trabajar con Git y GitHub. me interesa profundizar en lenguajes como Rust y Go, aunque sigo siendo ferviente seguidor de los lenguajes con las que empecé.',
      'sobre.p4': 'en esta página tengo varios de mis proyectos y experimentos. algunos están terminados, otros siguen en desarrollo y otros quedaron por el camino.',
      'contacto.titulo': 'Contacto',
      'contacto.intro': 'tengo links/botones de contacto por si desean hablar sobre alguna cuestión.',
      'alt.pc': 'Computadora retro',
      'alt.bandera': 'Bandera argentina'
    },
    en: {
      'salto': 'Skip to content',
      'doc.titulo': 'erluza / home',
      'doc.desc': "erluza's personal site: programming, hardware, Linux and retro games. Projects, experiments and notes.",
      'nav.secciones': 'Sections',
      'nav.inicio': 'Home',
      'nav.sobre': 'About me',
      'nav.blog': 'Blog',
      'idioma.grupo': 'Language',
      'home.ante': 'Personal site of',
      'hero.tagline': 'I do dumb stuff on the PC!',
      'hero.intro': "I experiment with programming, hardware, Linux and video games. Here I share some of the things I've made. There are contact links too!",
      'proyectos': 'Projects',
      'cat.aplicaciones': 'Applications',
      'cat.herramientas': 'Tools',
      'cat.experimentos': 'Experiments',
      'desc.opticraft': 'Directory of community OptiCraft Heritage ports and browser tools for editing texture packs.',
      'desc.l98': 'Real-time arrivals and timetables for bus line 98 in southern Greater Buenos Aires.',
      'desc.openllega': 'Bus arrivals for several Greater Buenos Aires operators, with automatic refresh and user location.',
      'desc.bondibase': 'Reviews and ratings for Greater Buenos Aires bus lines, with service alerts and shareable cards.',
      'desc.sofse': 'Arrival boards, GPS radar and timetables for Greater Buenos Aires commuter trains, using public SOFSE data.',
      'desc.l582': 'Real-time arrivals, a vehicle map and stops for bus line 582.',
      'desc.b': 'A tiny joke programming language with a C99 bytecode interpreter and a Python reference implementation.',
      'desc.openboast': 'A home-made TravelBoast alternative: animated routes with a vehicle, labels and in-browser recording.',
      'desc.s2m': 'A web browser for the PlayStation 2 written in C: its own HTML5/CSS engine, HTTP networking and USB keyboard and mouse.',
      'accion.abrir': 'Open site',
      'redes.titulo': 'Links and contact',
      'cafe.boton': 'Buy me a coffee',
      'cafe.texto': 'if something here is useful, you can chip in!!!',
      'sobre.doc.titulo': 'erluza / about me',
      'sobre.doc.desc': "Programming, hardware, Linux and retro games. erluza's work with HTML/CSS/JS, Python and C/C++, and projects for PS2, Dreamcast and PSP.",
      'sobre.titulo': 'About me',
      'sobre.tagline': "I'm erluza, I do dumb stuff on the PC!",
      'fig.caption': 'Retro computer and Argentine flag.',
      'sobre.p1': "I know HTML/CSS/JS, Python and C/C++. I started experimenting with programming around 2017, first with Visual Basic. I mostly learn on my own, researching and trying things out, though I also lean on modern tools (wink wink) to develop some of my ideas. I don't think I know enough yet, but I've made interesting things.",
      'sobre.p2': "I like building applications, experimenting with hardware, modding games I like and poking around to see how they're made. I'm also quite interested in retro software and development for resource-constrained platforms. I've made experiments and projects for PlayStation 2, Dreamcast, PSP, Nintendo DS and low-end PCs.",
      'sobre.p3': "I use Linux daily (EndeavourOS right now) and usually work with Git and GitHub. I want to go deeper into languages like Rust and Go, though I'm still a devoted fan of the ones I started with.",
      'sobre.p4': 'On this page I have several of my projects and experiments. Some are finished, some are still in development and some were left along the way.',
      'contacto.titulo': 'Contact',
      'contacto.intro': 'There are contact links if you want to talk about anything.',
      'alt.pc': 'Retro computer',
      'alt.bandera': 'Argentine flag'
    }
  };

  const anio = document.getElementById('anio');
  if (anio) anio.textContent = String(new Date().getFullYear());

  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  let idioma = localStorage.getItem('idioma') === 'en' ? 'en' : 'es';
  const cuenta = document.getElementById('cuenta-proyectos');

  function pintarCuenta() {
    if (!cuenta) return;
    const total = document.querySelectorAll('[data-proyecto]').length;
    const palabra = idioma === 'en'
      ? (total === 1 ? 'project' : 'projects')
      : (total === 1 ? 'proyecto' : 'proyectos');
    cuenta.textContent = total + ' ' + palabra;
  }

  function aplicar(lang) {
    idioma = lang;
    document.documentElement.lang = lang;
    const d = TEXTOS[lang];

    document.querySelectorAll('[data-i18n]').forEach(el => {
      const k = el.dataset.i18n;
      if (d[k]) el.textContent = d[k];
    });
    document.querySelectorAll('[data-i18n-aria]').forEach(el => {
      const k = el.dataset.i18nAria;
      if (d[k]) el.setAttribute('aria-label', d[k]);
    });
    document.querySelectorAll('[data-i18n-content]').forEach(el => {
      const k = el.dataset.i18nContent;
      if (d[k]) el.setAttribute('content', d[k]);
    });
    document.querySelectorAll('[data-i18n-alt]').forEach(el => {
      const k = el.dataset.i18nAlt;
      if (d[k]) el.setAttribute('alt', d[k]);
    });
    document.querySelectorAll('[data-abrir]').forEach(el => {
      el.setAttribute('aria-label', (lang === 'en' ? 'Open ' : 'Abrir ') + el.dataset.abrir);
    });
    document.querySelectorAll('[data-github]').forEach(el => {
      el.setAttribute('aria-label', el.dataset.github + (lang === 'en' ? ' on GitHub' : ' en GitHub'));
    });
    document.querySelectorAll('[data-idioma]').forEach(b => {
      b.setAttribute('aria-pressed', String(b.dataset.idioma === lang));
    });

    pintarCuenta();
  }

  if (document.querySelector('[data-idioma]')) {
    document.querySelectorAll('[data-idioma]').forEach(boton => {
      boton.addEventListener('click', () => {
        localStorage.setItem('idioma', boton.dataset.idioma);
        aplicar(boton.dataset.idioma);
      });
    });
    aplicar(idioma);
  } else {
    pintarCuenta();
  }

  if (location.protocol === 'file:') {
    document.querySelectorAll('a[href$="/"]').forEach(a => {
      const href = a.getAttribute('href');
      if (href.indexOf('://') !== -1 || href.indexOf('mailto:') === 0) return;
      a.setAttribute('href', href + 'index.html');
    });
  }

  const lista = document.getElementById('lista-blog');
  if (!lista) return;

  const entradas = Array.isArray(window.ENTRADAS) ? window.ENTRADAS : [];
  if (!entradas.length) return;

  const aIso = fecha => {
    const m = String(fecha).match(/^(\d{2})\/(\d{2})\/(\d{4})$/);
    return m ? m[3] + '-' + m[2] + '-' + m[1] : '';
  };

  const urlEntrada = url => location.protocol === 'file:' ? url + 'index.html' : url;

  lista.innerHTML = entradas.map(e => `
    <article class="mt4">
      <p class="f7 helvetica fw3 tracked ttu mt0 mb1"><time datetime="${esc(aIso(e.fecha))}">${esc(e.fecha)}</time></p>
      <h3 class="helvetica f4 mt0 mb1"><a href="${esc(urlEntrada(e.url))}">${esc(e.titulo)}</a></h3>
      <p class="mt0">${esc(e.resumen)}</p>
    </article>`).join('');
})();
