---
title: WorldCup 2026 Prediction
subtitle: Motor estadístico y simulador Monte Carlo para predecir la Copa Mundial FIFA 2026.
deploy: null
github: https://github.com/FontesHabana/WorldCup_2026_Prediction
tech:
  - Python
  - scikit-learn
  - Monte Carlo
  - NumPy
gallery: []
main: true
order: 3
link: WorldCup_2026_Prediction
---

Un motor de predicción deportiva y simulación de torneos construido en **Python** para estimar probabilidades de partidos, tablas de grupos y cruces eliminatorios del **Mundial FIFA 2026**.

El pipeline estadístico combina el modelo **Dixon-Coles** con una arquitectura de **ensemble** alimentada por características de valor de plantilla y redes de enfrentamientos históricos. Sobre el predictor calibrado, un **simulador Monte Carlo** configurable ejecuta miles de iteraciones completas del torneo —desde los 12 grupos hasta la final— generando probabilidades de avance por fase, tablas más probables y una interfaz web interactiva (`WebView`).
