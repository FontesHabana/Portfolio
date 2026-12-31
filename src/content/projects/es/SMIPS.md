---
title: SMIPS
subtitle: Microprocesador S-MIPS implementado en Logisim con Datapath, Unidad de Control, Caché y suite automática en Python y Assembly.
deploy: null
github: https://github.com/FontesHabana/SMIPS
tech:
  - Logisim
  - Assembly
  - Python
  - Architecture
gallery: []
main: true
order: 6
link: SMIPS
---

Un **microprocesador S-MIPS** diseñado e implementado a nivel de circuitos lógicos en **Logisim**, capaz de cargar, decodificar y ejecutar programas en lenguaje ensamblador directamente desde memoria RAM.

La arquitectura se divide en componentes hardware modulares: **Datapath** (ALU, Banco de Registros, PC y Control de Saltos), **Unidad de Control** (Control Principal y Decodificador de ALU) y **Caché**, soportando instrucciones aritmético-lógicas, memoria (`lw`/`sw`), pila (`push`/`pop`), saltos condicionales y salida `tty`. Validado con una suite automática en Python (`assembler.py`, `test.py`, `price.py`) sobre más de 30 casos de prueba `.asm` bajo límites estrictos de ciclos de reloj y costo de hardware.
