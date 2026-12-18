# Empire · Stage 0

This desktop browser prototype tests command placement and campaign decisions for [Hold the Crossing](docs/hold-the-crossing.md). It uses interactive controls over concept art. Combat, terrain simulation and persistence come later. Changing view or refreshing starts a new sample.

## Playtest

On Windows with Node.js 24 and npm installed, double-click `run.bat` or run it from the repository root in PowerShell 7. The first launch installs dependencies and needs internet access.

```powershell
.\run.bat
```

Vite opens the local preview in your browser. Press Ctrl+C in the terminal to stop it. Use a 1280 × 720 or 1920 × 1080 viewport at 100% zoom.

### Battle · #2

1. Start paused. Locate the wagon exit and click the Reserve banner or ranks. A compact toolbar appears below. Only the selected unit’s menus are available.
2. Choose **Orders → Move**. Click the grass to the right of the 2nd Regulars and drag towards the bridge to set facing. Look for the dashed footprint and direction marker. Rotate adjusts facing in 45° steps.
3. Press Escape to cancel. The company should still be holding. Repeat and confirm the move. Select another company, then reselect the reserve. The order should still be queued.
4. Press Space to resume. The reserve follows the route and holds on arrival. Pause or choose **Orders → Hold** to stop it. Right-drag issues a move on release. Restart resets the five-minute clock.

The movement area is a strip of open ground on the near bank. Wagons and opponents are static. Units move in straight lines without collision or pathfinding.

### Battlefield menus · #3

1. In **Battle**, select the Reserve, then **Formations**. A single flyout opens above the toolbar. The tick marks the current shape. Try to identify the column before hovering. The chevron marks the front.
2. Hover or Tab to a diagram to preview its ranks on the field. Check the footprint and illustrative reform time. Escape backs out of the preview. Click or press Enter to apply the layout immediately.
3. Choose **Actions → Dig in** while holding position. Press Space to resume if paused. Switch to Ashwing and check that the dragon has no Formations menu. Reselect the Reserve to see work progressing over 30 seconds of battle time. Cancel work to allow movement and reforming.
4. Select the 1st Regulars for sapper actions. Try the dashed pontoon concept and check the two charges remain available. Select the 2nd Regulars for **Magic** and inspect why Counter is blocked.
5. Open another menu to replace the current one. Click empty ground outside targeting, click the selected unit again or use × to hide the entire toolbar. Escape steps back through the preview, menu and selection.

Only movement, holding, the first three formations and digging are interactive. Other options illustrate restrictions and future ideas. The campaign has its own controls.

### Campaign · #4

Choose Campaign and follow the [Greyhaven walkthrough](docs/campaign-preview.md).

## Stage review observations

The formation silhouette alone does not explain which side faces the enemy. The picker marks the front with a chevron, and the unit summary retains the committed formation while a dashed preview shows the alternative. Ask players to identify all three layouts before inspecting their names, then explain the difference between a blocked command and a concept. No human recognition results yet.

The reserve label originally hid the targeting hint at 720p. The starting position and movement area now leave room for the hint, with a browser regression check. Ask a player to distinguish preview from queued movement, then try cancelling and sending the reserve unaided. Human feedback is still pending.

## Verification

For a development checkout, run `npm.cmd ci`, then `npx.cmd playwright install chromium --only-shell` once. Run `npm.cmd run verify` for Biome formatting and static analysis, strict TypeScript, parallel Playwright checks at both resolutions, npm audit, Secretlint and a Vite production build. Set PREVIEW_PORT to isolate simultaneous checkouts. Browser test outputs and the build use ignored directories. This private browser prototype has no distributable npm package or Unreal build.

[Background art prompts](docs/preview-art.md) · [Design](docs/game-design-approach.md)
