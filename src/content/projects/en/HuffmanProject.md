---
title: HuffmanProject
subtitle: Two-pass Huffman binary compression & decompression CLI utility in C with unit tests and CI.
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

A modular command-line archiver written in **C** implementing the classic **two-pass Huffman coding algorithm** for lossless compression and decompression of arbitrary binary and text files.

Architected into cleanly separated modules (`bit_io`, `huffman`, `archive`, `dearchive`, `cli`), the utility enforces strict error handling, zero memory leaks, Doxygen documentation, and byte-exact round-trip integrity while reporting source, payload, and auxiliary header sizes in bytes. Includes an incremental `Makefile` (`build`, `test`, `install`, `uninstall`, `clean`), a Unity unit-test suite, end-to-end integration tests, and automated GitHub Actions CI.
