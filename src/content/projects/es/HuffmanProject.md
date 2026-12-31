---
title: HuffmanProject
subtitle: Utilidad CLI en C de compresión y descompresión binaria con algoritmo de Huffman en dos pasadas.
deploy: null
github: https://github.com/FontesHabana/HuffmanProject
tech:
  - C
  - Makefile
  - CLI
  - Unity
gallery: []
main: true
order: 5
link: HuffmanProject
---

Un archivador modular de línea de comandos escrito en **C** que implementa el algoritmo de **codificación de Huffman en dos pasadas** para compresión y descompresión sin pérdida de cualquier archivo binario o de texto.

Diseñado en módulos desacoplados (`bit_io`, `huffman`, `archive`, `dearchive`, `cli`), garantiza gestión estricta de errores, cero fugas de memoria, documentación Doxygen e integridad byte a byte reportando estadísticas exactas de tamaño original, datos comprimidos y cabecera auxiliar. Incluye un `Makefile` incremental (`build`, `test`, `install`, `uninstall`, `clean`), pruebas unitarias con Unity, tests de integración y pipeline de CI en GitHub Actions.
