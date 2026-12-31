---
title: WorldCup 2026 Prediction
subtitle: Statistical forecasting and Monte Carlo tournament simulation engine for the FIFA World Cup 2026.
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

A data-driven sports forecasting and simulation engine built in **Python** to predict match probabilities, group standings, and knockout bracket progressions for the **FIFA World Cup 2026**.

The modeling pipeline combines an implementation of the **Dixon-Coles statistical model** with an **ensemble architecture** enriched by engineered features such as squad market value and match-network centrality. On top of the calibrated match predictor, a configurable **Monte Carlo simulator** runs thousands of full-tournament iterations—from the 12-group stage through the knockout bracket—generating progression probabilities, most-likely group tables, and an interactive web viewer (`WebView`).
