---
title: SMIPS
subtitle: Custom S-MIPS microprocessor architecture in Logisim with modular Datapath, Control Unit, Cache, and Python/Assembly test suite.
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

A complete **S-MIPS microprocessor** designed and implemented at the logic-circuit level in **Logisim**, capable of fetching, decoding, and executing custom S-MIPS assembly programs directly from RAM.

The architecture is cleanly structured into modular hardware components—including the **Datapath** (ALU, Register File, Program Counter, Branch Control), **Control Unit** (Main Control Unit & ALU Decoder), and **Cache**—supporting arithmetic/logic operations, memory access (`lw`/`sw`), stack operations (`push`/`pop`), conditional branching, jumps, and TTY output. Verified via an automated Python assembler and regression test runner (`assembler.py`, `test.py`, `price.py`) across 30+ `.asm` test programs under strict clock-cycle efficiency and hardware-cost constraints.
