'use strict';

(function () {
  const anio = document.getElementById('anio');
  if (anio) anio.textContent = String(new Date().getFullYear());

  const cuenta = document.getElementById('cuenta-proyectos');
  if (cuenta) {
    const total = document.querySelectorAll('.tarjeta').length;
    cuenta.textContent = total + (total === 1 ? ' proyecto' : ' proyectos');
  }

  const lista = document.getElementById('lista-blog');
  if (!lista) return;

  const entradas = Array.isArray(window.ENTRADAS) ? window.ENTRADAS : [];
  if (!entradas.length) return;

  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  function enLinea(texto) {
    return esc(texto)
      .replace(/`([^`]+)`/g, '<code>$1</code>')
      .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
      .replace(/\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)/g, '<a href="$2" target="_blank" rel="noopener">$1</a>');
  }

  function bloques(texto) {
    const salida = [];
    let parrafo = [];
    let items = null;

    const cerrarParrafo = () => {
      if (!parrafo.length) return;
      salida.push('<p>' + enLinea(parrafo.join(' ')) + '</p>');
      parrafo = [];
    };
    const cerrarLista = () => {
      if (!items) return;
      salida.push('<ul>' + items.map(i => '<li>' + enLinea(i) + '</li>').join('') + '</ul>');
      items = null;
    };

    for (const linea of String(texto).split('\n')) {
      const t = linea.trim();
      if (!t) { cerrarParrafo(); cerrarLista(); continue; }
      if (t.startsWith('## ')) { cerrarParrafo(); cerrarLista(); salida.push('<h3>' + enLinea(t.slice(3)) + '</h3>'); continue; }
      if (t.startsWith('- ')) { cerrarParrafo(); (items = items || []).push(t.slice(2)); continue; }
      cerrarLista();
      parrafo.push(t);
    }

    cerrarParrafo();
    cerrarLista();
    return salida.join('\n');
  }

  const aMs = fecha => {
    const m = String(fecha).match(/^(\d{2})\/(\d{2})\/(\d{4})$/);
    return m ? new Date(+m[3], +m[2] - 1, +m[1]).getTime() : 0;
  };
  const aIso = fecha => {
    const m = String(fecha).match(/^(\d{2})\/(\d{2})\/(\d{4})$/);
    return m ? m[3] + '-' + m[2] + '-' + m[1] : '';
  };
  const resumen = texto => {
    const primero = String(texto).split(/\n\s*\n/)[0]
      .replace(/^#+\s*/, '')
      .replace(/\[([^\]]+)\]\([^)]*\)/g, '$1')
      .replace(/[*`]/g, '')
      .trim();
    return primero.length > 160 ? primero.slice(0, 157).trimEnd() + '…' : primero;
  };

  lista.innerHTML = entradas
    .slice()
    .sort((a, b) => aMs(b.fecha) - aMs(a.fecha))
    .map(e => `
      <article class="entrada">
        <details>
          <summary>
            <span class="entrada-meta"><time datetime="${aIso(e.fecha)}">${esc(e.fecha)}</time></span>
            <h2>${esc(e.titulo)}</h2>
            <p class="entrada-resumen">${esc(resumen(e.contenido))}</p>
          </summary>
          <div class="entrada-cuerpo">${bloques(e.contenido)}</div>
        </details>
      </article>`)
    .join('');
})();
