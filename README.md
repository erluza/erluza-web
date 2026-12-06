# erluza-web

Sitio personal de erluza. HTML, CSS y JavaScript, sin build ni dependencias.

- `index.html`: inicio y proyectos
- `sobre-mi.html`
- `blog.html`
- `blog/`: entradas en Markdown y `entradas.js` generado
- `publicar.py`: regenera `blog/entradas.js`

## Publicar una entrada

1. Crear un archivo en `blog/` (por ejemplo `blog/mi-entrada.md`):

   ```
   Título: Mi entrada
   Fecha: 06/12/2026

   Contenido de la entrada.
   ```

2. Ejecutar `python3 publicar.py`.
3. Hacer commit y push.

En GitHub, el workflow `.github/workflows/publicar.yml` ejecuta el script cuando cambia un `.md` o `.txt` de `blog/` y commitea `blog/entradas.js`. GitHub Pages publica el resultado.
