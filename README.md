# Empire · Stage 0

This desktop browser prototype tests command placement and campaign decisions for [Hold the Crossing](docs/hold-the-crossing.md). It uses interactive controls over concept art. Combat, terrain simulation and persistence come later. Changing view or refreshing starts a new sample.

## Playtest

From the repository root with Node.js 24, npm, internet access for installation and PowerShell 7, run

```powershell
npm.cmd ci && npm.cmd start
```

Vite opens the local preview in your browser. Press Ctrl+C in the terminal to stop it. Use a 1280 × 720 or 1920 × 1080 viewport at 100% zoom.

### Battle · #2

1. Start paused. Locate the wagon exit and click the Reserve banner or ranks. The selected company's orders appear below.
2. Choose Move. Click the grass to the right of the 2nd Regulars and drag towards the bridge to set facing. Look for the dashed footprint and direction marker. Rotate adjusts facing in 45° steps.
3. Press Escape to cancel. The company should still be holding. Repeat and confirm the move. Select another company, then reselect the reserve. The order should still be queued.
4. Press Space to resume. The reserve follows the route and holds on arrival. Pause or choose Hold to stop it. Right-drag issues a move on release. Restart resets the five-minute clock.

The movement area is a strip of open ground on the near bank. Wagons and opponents are static. Units move in straight lines without collision or pathfinding.

### Commands · #3

Open **Commands**. This separate design preview never gives orders in Battle.

1. Select **3rd Regulars**. Find the current layout by its tick. Before hovering, try to identify the formation for a narrow bridge. The small chevron marks the front.
2. Hover or Tab to the narrow column. Check the footprint, facing and reform time. Escape cancels the preview and keeps the line. Click the column or press Enter to adopt it. Layout changes are immediate here. The times are illustrative.
3. Choose **Actions → Dig in**. Select Ashwing and check that the dragon has no Formations menu. Return to the regulars. Work continues for 30 seconds while away. Cancel work to allow formation changes again.
4. Inspect the Field Engineers' charges and page through their actions. The dashed pontoon option is a concept. It cannot spend a charge. Select the River Guard to see a sustained ward and inspect why Counter is blocked.

The ranks are schematic. The catalogue simulates layout changes and digging only. Other entries show sample states or ideas under consideration.

### Campaign · #4

Choose Campaign and follow the [Greyhaven walkthrough](docs/campaign-preview.md).

## Stage review observations

The formation silhouette alone does not explain which side faces the enemy. The picker and the field share a facing chevron, and the selected summary retains the committed formation while a dashed preview shows the alternative. Ask players to identify all three layouts before inspecting their names, then explain the difference between a blocked command and a concept. No human recognition results yet.

The reserve label originally hid the targeting hint at 720p. The starting position and movement area now leave room for the hint, with a browser regression check. Ask a player to distinguish preview from queued movement, then try cancelling and sending the reserve unaided. Human feedback is still pending.

## Verification

For a development checkout, run `npm.cmd ci`, then `npx.cmd playwright install chromium --only-shell` once. Run `npm.cmd run verify` for Biome formatting and static analysis, strict TypeScript, parallel Playwright checks at both resolutions, npm audit, Secretlint and a Vite production build. Set PREVIEW_PORT to isolate simultaneous checkouts. Browser test outputs and the build use ignored directories. This private browser prototype has no distributable npm package or Unreal build.

[Background art prompts](docs/preview-art.md) · [Design](docs/game-design-approach.md)
