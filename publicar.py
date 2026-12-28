#!/usr/bin/env python3
"""Genera las páginas del blog y blog/entradas.js a partir de blog/*.md y *.txt.

Formato de cada entrada:

    Título: ...
    Fecha: dd/mm/aaaa

    Contenido en Markdown simple.

Sin dependencias. El HTML de la entrada sale de blog/_entrada.html.
"""

import html
import json
import re
import unicodedata
from datetime import datetime
from pathlib import Path

RAIZ = Path(__file__).resolve().parent
BLOG = RAIZ / "blog"
SALIDA = BLOG / "entradas.js"
SITEMAP = RAIZ / "sitemap.xml"
PLANTILLA = BLOG / "_entrada.html"
MARCA = "generado por publicar.py"
SITIO = "https://erluza.dev.ar"

RE_TITULO = re.compile(r"^\s*(?:t[ií]tulo|title)\s*:\s*(.+?)\s*$", re.IGNORECASE)
RE_FECHA = re.compile(r"^\s*(?:fecha|date)\s*:\s*(\d{1,2}/\d{1,2}/\d{4})\s*$", re.IGNORECASE)

MESES = [
    "enero", "febrero", "marzo", "abril", "mayo", "junio",
    "julio", "agosto", "septiembre", "octubre", "noviembre", "diciembre",
]


def en_linea(texto):
    t = html.escape(texto, quote=True)
    t = re.sub(r"`([^`]+)`", r"<code>\1</code>", t)
    t = re.sub(r"\*\*([^*]+)\*\*", r"<strong>\1</strong>", t)
    t = re.sub(r"(?<!\*)\*([^*\n]+)\*(?!\*)", r"<em>\1</em>", t)

    def imagen(m):
        alt, url = m.group(1), m.group(2)
        return f'<img class="db mw-100 ba b--silver br1" src="{url}" alt="{alt}" loading="lazy">'

    t = re.sub(r"!\[([^\]]*)\]\(([^)\s]+)\)", imagen, t)

    def enlace(m):
        texto, url = m.group(1), m.group(2)
        if url.lower().startswith(("javascript:", "data:", "vbscript:")):
            return texto
        return f'<a href="{url}" rel="noopener">{texto}</a>'

    t = re.sub(r"\[([^\]]+)\]\(([^)\s]+)\)", enlace, t)
    return t


def bloques(texto):
    salida = []
    parrafo = []
    lista = []
    cita = []
    codigo = None

    def cerrar_parrafo():
        nonlocal parrafo
        if parrafo:
            salida.append("<p>" + en_linea(" ".join(parrafo)) + "</p>")
            parrafo = []

    def cerrar_lista():
        nonlocal lista
        if lista:
            salida.append('<ul class="pl0-ns pl3 lst-square lsp-outside">' + "".join("<li>" + en_linea(i) + "</li>" for i in lista) + "</ul>")
            lista = []

    def cerrar_cita():
        nonlocal cita
        if cita:
            salida.append("<blockquote><p>" + en_linea(" ".join(cita)) + "</p></blockquote>")
            cita = []

    def cerrar_todo():
        cerrar_parrafo()
        cerrar_lista()
        cerrar_cita()

    for linea in texto.split("\n"):
        if linea.startswith("```"):
            cerrar_todo()
            if codigo is None:
                codigo = []
            else:
                salida.append("<pre><code>" + html.escape("\n".join(codigo)) + "</code></pre>")
                codigo = None
            continue

        if codigo is not None:
            codigo.append(linea)
            continue

        t = linea.strip()
        if not t:
            cerrar_todo()
        elif t.startswith("### "):
            cerrar_todo()
            salida.append('<h3 class="helvetica f4">' + en_linea(t[4:]) + "</h3>")
        elif t.startswith("## "):
            cerrar_todo()
            salida.append('<h2 class="helvetica f3">' + en_linea(t[3:]) + "</h2>")
        elif t.startswith("# "):
            cerrar_todo()
            salida.append('<h2 class="helvetica f3">' + en_linea(t[2:]) + "</h2>")
        elif t.startswith("- "):
            cerrar_parrafo()
            cerrar_cita()
            lista.append(t[2:])
        elif t.startswith("> "):
            cerrar_parrafo()
            cerrar_lista()
            cita.append(t[2:])
        elif t == "---":
            cerrar_todo()
            salida.append("<hr>")
        else:
            cerrar_lista()
            cerrar_cita()
            parrafo.append(t)

    cerrar_todo()
    if codigo is not None:
        salida.append("<pre><code>" + html.escape("\n".join(codigo)) + "</code></pre>")

    return "\n".join(salida)


def resumen(contenido):
    for linea in contenido.split("\n"):
        t = linea.strip()
        if not t or t.startswith(("#", "-", ">", "```", "![")):
            continue
        t = re.sub(r"\[([^\]]+)\]\([^)]*\)", r"\1", t)
        t = re.sub(r"[*`]", "", t)
        if len(t) > 160:
            t = t[:157].rstrip() + "…"
        return t
    return ""


def minutos(contenido_html):
    texto = re.sub(r"<[^>]+>", " ", contenido_html)
    return max(1, round(len(texto.split()) / 200))


def slug(texto):
    base = unicodedata.normalize("NFKD", texto).encode("ascii", "ignore").decode("ascii")
    base = re.sub(r"[^a-zA-Z0-9]+", "-", base).strip("-").lower()
    return base or "entrada"


def leer(archivo):
    texto = archivo.read_text(encoding="utf-8").replace("\r\n", "\n").replace("\r", "\n")
    lineas = texto.split("\n")
    titulo = None
    fecha = None
    ultima_cabecera = -1

    for i, linea in enumerate(lineas[:6]):
        if titulo is None:
            m = RE_TITULO.match(linea)
            if m:
                titulo = m.group(1).strip()
                ultima_cabecera = i
        if fecha is None:
            m = RE_FECHA.match(linea)
            if m:
                fecha = m.group(1).strip()
                ultima_cabecera = i

    if not titulo or not fecha:
        return None, "faltan Título o Fecha"

    try:
        fecha_dt = datetime.strptime(fecha, "%d/%m/%Y")
    except ValueError:
        return None, "fecha inválida (usá dd/mm/aaaa)"

    cuerpo = "\n".join(lineas[ultima_cabecera + 1:]).strip()
    if cuerpo.startswith("---"):
        cuerpo = cuerpo[3:].lstrip()
    if not cuerpo:
        return None, "no tiene contenido"

    return {
        "titulo": titulo,
        "fecha": fecha_dt.strftime("%d/%m/%Y"),
        "fecha_dt": fecha_dt,
        "contenido": cuerpo,
    }, None


def main():
    BLOG.mkdir(exist_ok=True)
    if not PLANTILLA.exists():
        raise SystemExit(f"Falta {PLANTILLA.relative_to(RAIZ)}")

    plantilla = PLANTILLA.read_text(encoding="utf-8")
    entradas = []
    usados = set()

    for archivo in sorted(BLOG.iterdir()):
        if archivo.suffix.lower() not in {".md", ".txt"}:
            continue
        if archivo.name.startswith(("_", ".")) or archivo.stem.lower() in {"readme", "leeme"}:
            continue

        entrada, error = leer(archivo)
        if error:
            print(f"omitido: {archivo.name} ({error})")
            continue

        nombre = slug(archivo.stem)
        candidato = nombre
        n = 2
        while candidato in usados:
            candidato = f"{nombre}-{n}"
            n += 1
        usados.add(candidato)

        entrada["slug"] = candidato
        entrada["html"] = bloques(entrada["contenido"])
        entrada["resumen"] = resumen(entrada["contenido"])
        entrada["minutos"] = minutos(entrada["html"])
        entradas.append(entrada)

    entradas.sort(key=lambda e: (-e["fecha_dt"].timestamp(), e["titulo"]))

    # Borrar páginas generadas que ya no tienen fuente.
    for archivo in BLOG.glob("*.html"):
        if archivo.name.startswith("_"):
            continue
        try:
            if MARCA in archivo.read_text(encoding="utf-8")[:300]:
                archivo.unlink()
        except OSError:
            pass

    for carpeta in BLOG.iterdir():
        if not carpeta.is_dir() or carpeta.name.startswith(("_", ".")):
            continue
        pagina = carpeta / "index.html"
        if not pagina.exists():
            continue
        try:
            if MARCA not in pagina.read_text(encoding="utf-8")[:300]:
                continue
            pagina.unlink()
            if not any(carpeta.iterdir()):
                carpeta.rmdir()
        except OSError:
            pass

    for entrada in entradas:
        dt = entrada["fecha_dt"]
        fecha_larga = f"{dt.day} de {MESES[dt.month - 1]} de {dt.year}"
        pagina = (
            plantilla
            .replace("{{titulo}}", html.escape(entrada["titulo"], quote=True))
            .replace("{{resumen}}", html.escape(entrada["resumen"], quote=True))
            .replace("{{minutos}}", str(entrada["minutos"]))
            .replace("{{iso}}", dt.strftime("%Y-%m-%d"))
            .replace("{{fecha_larga}}", fecha_larga)
            .replace("{{slug}}", entrada["slug"])
            .replace("{{contenido}}", entrada["html"])
        )
        destino = BLOG / entrada["slug"]
        destino.mkdir(exist_ok=True)
        (destino / "index.html").write_text(pagina, encoding="utf-8")

    datos = [
        {
            "titulo": e["titulo"],
            "fecha": e["fecha"],
            "resumen": e["resumen"],
            "url": f"{e['slug']}/",
        }
        for e in entradas
    ]

    SALIDA.write_text(
        "// Generado por publicar.py. No editar a mano.\n"
        "window.ENTRADAS = "
        + json.dumps(datos, ensure_ascii=False, indent=2)
        + ";\n",
        encoding="utf-8",
    )

    urls = [SITIO + "/", SITIO + "/sobre-mi/", SITIO + "/blog/"]
    urls += [f"{SITIO}/blog/{e['slug']}/" for e in entradas]
    lineas = [
        '<?xml version="1.0" encoding="UTF-8"?>',
        '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ]
    lineas += [f"  <url><loc>{u}</loc></url>" for u in urls]
    lineas += ["</urlset>", ""]
    SITEMAP.write_text("\n".join(lineas), encoding="utf-8")

    print(f"{len(entradas)} entrada(s), {len(entradas)} página(s), {SALIDA.relative_to(RAIZ)} y {SITEMAP.name}")


if __name__ == "__main__":
    main()
