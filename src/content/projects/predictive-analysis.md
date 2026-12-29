---
title: Counter-Strike Player Performance Prediction
shortTitle: CS2 Predictive Analytics
summary: "For my final-year dissertation, I built a leakage-aware machine-learning pipeline to test whether historical HLTV statistics could predict a professional player's performance on an upcoming map. The best model scored 0.630 ROC-AUC on later matches. That beats guessing, but isn't reliable enough to predict a single map."
cardText: "I used 63,010 player-map records to predict how professional Counter-Strike players would perform on an upcoming map."
seoDescription: "A leakage-aware machine-learning study using 63,010 professional Counter-Strike player-map records, reaching 0.630 ROC-AUC on a chronological test period."
year: "2025–2026"
type: "Final-year dissertation"
role: "Sole researcher and developer"
featured: true
order: 1
draft: false
accent: "#d97745"
technologies:
  - Python
  - pandas
  - NumPy
  - scikit-learn
cover: ../../assets/projects/counter-strike-2-hd.jpg
coverFit: cover
coverAlt: "Counter-Strike 2 banner featuring two in-game character models"
documentUrl: /projects/predictive-analysis/report/
documentLabel: View degree report
---

## Context

I wanted to know whether historical statistics could predict if a professional Counter-Strike player would perform well on an upcoming map. Each row is one player on one map, so the models can learn from every player's history. The target, `good_match`, is an HLTV player rating above 1.0.

I used HLTV because it has a large public record of professional matches and doesn't require parsing demo files, which takes a lot of computing power. The downside is that summary statistics leave out detail about roles, economy, utility and tactics.

## Dataset and preprocessing

I collected public HLTV player-map pages and parsed them into a raw dataset. Pages were cached locally, and I used request delays with exponential back-off to limit repeat traffic to the site.

- 63,010 player-map rows from 1,795 professional players
- 14 January 2016 to 1 March 2026
- 52.8% of rows in the positive class
- 37,169 training rows, 10,901 validation rows and 14,940 test rows

I removed rows with no player, date or rating, and found duplicates using player, match and map identifiers. Missing numbers were filled with the median inside the preprocessing pipeline, and missing categories were set to `Unknown`.

To prevent leakage, I ordered the rows by date and used `shift(1)` in the historical calculations, so a map's own result never appears in its features. I also split the data by date, with all the players from a map kept in the same split. The test period starts on 7 August 2024, after Counter-Strike 2 was released.

## Features and models

The features cover recent and career form, workload, team and opponent history, map familiarity, and time since the player's last map. I grouped them by when the information becomes available: before the map is picked, once the map is known, and once the starting side is known.

I compared logistic regression, Random Forest, Extra Trees and Gradient Boosting classifiers against a baseline that always predicts the majority class. A second experiment used Ridge and tree-based regressors to predict the player rating itself rather than the binary target.

Some of the categorical experiments used smoothed target encoding. The final model is a soft-vote ensemble that averages the probabilities from the Random Forest and Extra Trees models chosen on validation.

## Results

I chose the models by validation ROC-AUC, then evaluated them on the later test period.

- 0.651 ROC-AUC on validation and 0.630 on test
- 0.592 balanced accuracy and 0.636 F1 on test, at a threshold of 0.50
- For the best regressor, a test MAE of 0.272, RMSE of 0.351 and R² of 0.083

A ROC-AUC of 0.630 doesn't mean 63% accuracy. It beats guessing, but isn't reliable enough to predict a single map. The regressor also left most of the variation in player rating unexplained.

The test period had already been viewed during baseline development, so its result should be treated as indicative rather than fully independent evidence.

## Limitations

The public statistics don't cover player roles, economy, utility, tactics, preparation, roster changes or psychology. The dataset also spans both CS:GO and CS2, along with changes to how HLTV calculates its rating, and my time-based features can't capture all of that. Some records had missing map details or odd player groupings that I had to check for during cleaning.

I used a single split by date, my training encodings weren't cross-fitted, and players on the same map are correlated. I didn't calculate grouped confidence intervals. A rating above 1.0 also doesn't mean the same thing for every role or player.

## Reflection

Moving code out of notebooks and into scripts and modules made the pipeline much easier to rerun and check. If I took this further, I'd add role or demo data, validate over rolling time periods, account for the change between games, cross-fit the encodings, and estimate uncertainty by group.
