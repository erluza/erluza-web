# erluza-web

Sitio personal de erluza. HTML, CSS y JavaScript, sin build ni dependencias.

- `index.html`: inicio y proyectos
- `sobre-mi/`: página personal
- `blog/`: índice del blog, entradas en Markdown y `entradas.js`
- `css/`: Tachyons 4.12 y `brutalista.css`, el bloque del sistema visual
- `publicar.py`: regenera las páginas del blog, `blog/entradas.js` y `sitemap.xml`

## Publicar una entrada

1. Crear un archivo en `blog/` (por ejemplo `blog/mi-entrada.md`):

   ```
   Título: Mi entrada
   Fecha: 06/12/2026

   Contenido de la entrada.
   ```

2. Ejecutar `python3 publicar.py`.
3. Hacer commit y push.

La página queda en `blog/<nombre>/index.html` y se ve en `/blog/<nombre>/`.

En GitHub, el workflow `.github/workflows/publicar.yml` ejecuta el script cuando cambia un `.md` o `.txt` de `blog/` y commitea las páginas y el sitemap. GitHub Pages publica el resultado.
