# Blog

Cada entrada es un archivo `.md` o `.txt` en esta carpeta, con este formato:

```
Título: Mi entrada
Fecha: 06/12/2026

Primer párrafo de la entrada.
```

El contenido puede usar:

- `## ` para subtítulos
- `- ` para listas
- `**negrita**`, `` `código` `` y `[enlaces](https://ejemplo.com)`

Después de crear o editar el archivo, ejecutar desde la raíz del sitio:

```
python3 publicar.py
```

Eso regenera `blog/entradas.js`, que es lo que carga la página. Las entradas se ordenan por fecha, de la más nueva a la más vieja.

Los archivos que empiezan con `_`, este README y los que no terminan en `.md` o `.txt` no se publican.
