# Blog

Cada entrada es un archivo `.md` o `.txt` en esta carpeta, con este formato:

```
Título: Mi entrada
Fecha: 06/12/2026

Primer párrafo de la entrada.
```

Se puede usar:

- `## ` y `### ` para subtítulos
- `- ` para listas
- `**negrita**`, `*cursiva*`, `` `código` ``
- `[enlaces](https://ejemplo.com)`
- `![texto](img/foto.png)` para imágenes (guardadas en `blog/img/`)
- `> ` para citas
- tres comillas invertidas para bloques de código

Después de crear o editar el archivo, ejecutar desde la raíz del sitio:

```
python3 publicar.py
```

Eso genera:

- `blog/<nombre>/index.html`: la página de la entrada, que se ve en `/blog/<nombre>/`
- `blog/entradas.js`: la lista que carga `blog.html`

Las entradas se ordenan por fecha, de la más nueva a la más vieja. Al borrar una entrada, su página generada se borra en la próxima ejecución.

Los archivos que empiezan con `_`, este README y los que no terminan en `.md` o `.txt` no se publican.

En GitHub, el workflow `.github/workflows/publicar.yml` ejecuta el script cuando cambia un `.md` o `.txt` de `blog/` y commitea el resultado.
