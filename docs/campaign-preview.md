# Campaign preview · Stage 0 · Ticket #4

Use PowerShell 7 from the repository root with Node.js 24 and npm installed.

```powershell
npm.cmd ci && npm.cmd start
```

Choose **Campaign** in the browser. The sample starts on turn 4 at Greyhaven.

1. Compare recruiting with resupplying. Recruit 100 troops for 420 gold. The army should show 400 troops, the treasury 220 gold and resupply a shortfall of 80 gold.
2. Select the First Army and preview the march. Check the highlighted road, arrival on turn 5 and zero gold cost. Cancel and verify the army stays at Greyhaven.
3. Preview again, confirm and end the turn. Expect arrival at Stoneford and 280 gold after net income.
4. Restart and resupply instead. Expect three charges and 420 gold after a confirmed march and turn income. Inspect Dunrock to see why it cannot be reached yet.

## Review notes

The map uses fixed landmarks and an illustrative budget. The route line alone cannot distinguish a planned march from a committed one, so the end-turn panel explicitly reports the order and blocks ending a turn during preview. Check whether players understand the arrival turn and the effect recruiting has on income. No human playtest feedback yet.

The preview covers one turn. Switching views or reloading resets it. Combat, saving and a continuing economy are outside this preview.
