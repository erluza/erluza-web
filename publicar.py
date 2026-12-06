#!/usr/bin/env python3
"""Regenera blog/entradas.js a partir de los .md y .txt de blog/.

Cada archivo empieza con dos líneas de cabecera:

    Título: ...
    Fecha: dd/mm/aaaa

El contenido es todo lo que sigue. Sin dependencias.
"""

import json
import re
from datetime import datetime
from pathlib import Path

RAIZ = Path(__file__).resolve().parent
BLOG = RAIZ / "blog"
SALIDA = BLOG / "entradas.js"

RE_TITULO = re.compile(r"^\s*(?:t[ií]tulo|title)\s*:\s*(.+?)\s*$", re.IGNORECASE)
RE_FECHA = re.compile(r"^\s*(?:fecha|date)\s*:\s*(\d{1,2}/\d{1,2}/\d{4})\s*$", re.IGNORECASE)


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
        fecha = datetime.strptime(fecha, "%d/%m/%Y").strftime("%d/%m/%Y")
    except ValueError:
        return None, "fecha inválida (usá dd/mm/aaaa)"

    cuerpo = "\n".join(lineas[ultima_cabecera + 1:]).strip()
    if cuerpo.startswith("---"):
        cuerpo = cuerpo[3:].lstrip()
    if not cuerpo:
        return None, "no tiene contenido"

    return {"titulo": titulo, "fecha": fecha, "contenido": cuerpo}, None


def main():
    BLOG.mkdir(exist_ok=True)
    entradas = []

    for archivo in sorted(BLOG.iterdir()):
        if archivo.suffix.lower() not in {".md", ".txt"}:
            continue
        if archivo.name.startswith(("_", ".")) or archivo.stem.lower() in {"readme", "leeme"}:
            continue

        entrada, error = leer(archivo)
        if error:
            print(f"omitido: {archivo.name} ({error})")
            continue

        entrada["_ms"] = datetime.strptime(entrada["fecha"], "%d/%m/%Y").timestamp()
        entradas.append(entrada)

    entradas.sort(key=lambda e: (-e["_ms"], e["titulo"]))
    for entrada in entradas:
        del entrada["_ms"]

    SALIDA.write_text(
        "// Generado por publicar.py. No editar a mano.\n"
        "window.ENTRADAS = "
        + json.dumps(entradas, ensure_ascii=False, indent=2)
        + ";\n",
        encoding="utf-8",
    )
    print(f"{len(entradas)} entrada(s) en {SALIDA.relative_to(RAIZ)}")


if __name__ == "__main__":
    main()
