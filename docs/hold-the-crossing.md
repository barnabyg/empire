# Empire — Hold the Crossing, from first playable battle to a two-city campaign

[GitHub issue #1](https://github.com/barnabyg/empire/issues/1) is the source of truth. This is the illustrated review copy with [concept prompts](mockups/prompts.md).

## Problem Statement

I want to lead an empire whose cities pay for the army I command in battle. I want to see why my line held, decide whether to risk my veterans and live with the consequences next turn. A mass of attractive soldiers is little use if I cannot tell where they will go, why they broke or whether my orders mattered. Waiting for a complete campaign and finished artwork to find that out would make changes expensive.

## Solution

Build **Hold the Crossing** in Unreal Engine 5.9. First let a player defend a bridge in a short, replayable 3D battle. Then add a ford, combined arms, an individual dragon and a small campaign around the same encounter. Keep a direct route into the standalone battle throughout development.

The player is the general in real time with pause and the emperor between turns. Simulate formations and individual creatures. Render the soldiers in each formation. Success means saving the supply column, even if the army gives up the field.

### Screen concepts

![Paused battle with the 3rd Regulars selected and a destination preview at the ford](mockups/battle.png)

**Battle walkthrough.** Find the two saved wagons on the counter. Select the 3rd Regulars and preview the ford. Before committing, check which way the line will face and how much time remains. Add an explicit facing marker, countdown and exit indicator to the playable HUD. The ford and speed controls arrive in build 2.

![Turn four at Greyhaven with a planned march to Stoneford and Dunrock across the river](mockups/campaign.png)

**Campaign walkthrough.** Compare Recruit and Resupply at Greyhaven. Select the army to preview the march across the river. Add permanent destination names, arrival turn and a cost preview before confirmation. The sample amounts illustrate the layout.

![Selecting the 3rd Regulars, changing formation and starting field work](mockups/selected-unit.svg)

**Selection walkthrough.** Select the Reserve in the browser preview to reveal its menus. Open Formations, choose the narrow column diagram, then use Actions to dig in once stationary. This interaction takes precedence over the always-visible buttons in the earlier battle concept. The following studies illustrate menu contents.

![Command tray studies for formations, actions and magic](mockups/command-trays.svg)

See the [candidate catalogue](game-design-approach.md#command-design-and-candidate-catalogue) for layout trials. These static wireframes illustrate possible states across builds. The [Stage 0 walkthrough](../README.md) uses the same battlefield for command discovery and movement.

### Deliverables in play order

Each numbered build is independently playable. At every handoff provide one documented PowerShell 7 launch command, working directory, prerequisites, a short scenario, expected result and known limitations. Record what the player tried, what surprised them and what to change or retain before expanding the game. Preserve an easy restart with the same starting conditions.

**0. UI design — screen concepts and command previews**

- Prepare a browsable design preview with sample units and a deliberately oversized candidate catalogue. Exercise Orders, Formations, Stances, Actions and Magic before building their rules. Include long labels, multiple pages, an attached specialist and a creature with no formation choices. A lightweight UI prototype is sufficient. Use the selected unit’s menus on the battlefield for design previews. Keep the Stage 0 browser build as an interaction reference for Unreal.
- Candidate examples include Guard another unit, Fighting withdrawal, Square, Wedge, Shield wall, Brace, Hold fire, Prepare ambush, Deploy stakes, Construct pontoon crossing, Reveal hidden troops, Raise mist and Wind barrier. These are layout samples only. Expect to remove most. No simulation work, art assets or individual tickets are implied.
- Demonstrate the difference between an active command, a temporarily blocked command with a reason, and a dashed “Concept only” entry. Check that testers can distinguish all three and find the relevant menu at both target resolutions.

- Review the paused battle and selected-city concepts against the layouts below. Walk through selecting the reserve, previewing its destination, cancelling, then sending it. On the campaign screen, compare recruiting with resupplying before marching.
- Check that a player can identify the objective, time state, selected force, destination and cost without relying on colour. Record unclear cues and revise the layout before implementing those controls. The first battle needs only the controls it supports. Campaign artwork and interaction design can evolve while it is being played.

- Start the walkthrough with nothing selected. Select the Reserve in Battle, open Formations and switch from Line to Column. In a stationary sample state, open Actions and start Dig in. Resume, switch to the friendly sample dragon and verify that infantry controls disappear. Show progress again on reselecting the regulars.

**1. First playable — a five-minute defence**

- Deliver a Windows build launching directly into a paused battle. Two regular companies and a reserve face scripted infantry waves at one bridge. Allow Line and Column on open ground with visibly different rank layouts and a fixed time to reform. Show the active layout and preview the new footprint before confirming. Use the selected company’s Orders menu for Attack, Hold and Withdraw. Never transfer a pending attack when selection changes. Use simple 3D ranks, banners, terrain and a marked exit. No campaign setup or polished animation is required.
- Five wagons approach from the far bank ahead of the attackers, cross the bridge and travel to the near-bank exit. An unopposed enemy occupying a wagon's position captures it. A friendly force contesting that position stops capture. Mark saved and captured wagons exactly once. At five minutes of simulation time count unresolved wagons as stranded. Finish earlier if all five are resolved.
- Win by saving at least three. Keep the exit, counts and deadline readable with a menu open. Explain each wagon’s outcome and show surviving strength by company. Allow retry without relaunching. Tune the scenario so abandoning the crossing loses and a deliberate defence can win.
- **Demonstrate** moving the reserve while paused, resuming into contact, saving three and retrying with a failed defence. Collect feedback on the first playable defence before replay tooling is ready. At review, compare two unaided reserve deployments with their headless replays. Record the perceived unit and order at any mistake.

**2. Manoeuvre — make the ford matter**

- Open the ford and add a cavalry flank, heavy infantry, formation facing, terrain-aware line/column changes and Loose order. Reject blocked turns even when both endpoints fit. Preserve the committed route. Add a deployment area, minimap, terrain obstruction, morale, fatigue, cohesion, routs and accelerated time. Check the minimap, flyout, selection label and objective together after camera jumps at each speed and both target resolutions. Introduce one animated infantry model and measure a moving crowd before producing more art.
- **Demonstrate** a column crossing where a line cannot fit, redeploying at a cost, a flank causing a rout and a fresh reserve stopping the same attack. A player must be able to identify the threat and explain why the line broke. Keep the simpler first encounter selectable.

**3. Field works — fortify the crossing**

- Give stationary regulars and heavies Dig in under Actions. Add a scripted enemy archer volley so protection can be tested immediately. Show progress in the field and tray. Pause freezes work. Reselecting the company shows its ongoing progress. Moving or reforming interrupts unfinished work after confirmation. Cancelling the change preserves progress. Mark unsuitable ground and explain rejection.
- On completion show earthworks and reduce frontal missile losses while occupying that position. Leaving or reforming removes the benefit. No reuse of abandoned works in this build.
- **Demonstrate** lower losses under the same frontal volley after completion, no protection from behind and a meaningful choice between finishing work and reinforcing the ford.

**4. Marines and sappers — spend the last charge**

- Add dispersed marines, crossbow fire, a sapper attachment with two charges. Let the player choose between a ground blast and destroying the bridge. Before committing, show remaining charges, friendly troops at risk and any wagons that would be stranded. Test invalid aim after a valid preview and a switch between hosts. A destroyed bridge closes the route for both armies. Wagons still on or beyond it become stranded immediately. Infantry can divert to the ford.
- **Demonstrate** early demolition costing the mission, delayed demolition protecting the column and an alternative defence with one charge withheld. Check that changing the initial supply to one charge changes the decision.

**5. Magic — protect the line or stop a cast**

- Attach a mage to a friendly company and introduce a hostile caster. Show Magic only on the host company. Keep its ward active across selection changes and identify the host and coverage on inspection. The mage sustains one ward or counters one hostile cast at a time. Telegraph incoming magic, range, protection and interruption. Show what the counter prevented. Add a toggle for ward boundaries and detected incoming magic with distinct symbols and labels. Preview the loss of an existing ward before confirming a counter.
- **Demonstrate** maintaining a ward through one attack, then dropping it to stop a cast elsewhere. Cancelling targeting leaves the ward intact. Test an out-of-range counter and show why it failed.

**6. Individual threat — survive a dragon pass**

- Add one hostile dragon with altitude, health, a visible breath warning, recovery time and a landing requirement. Inspecting the hostile dragon shows altitude and attacks in reach. Only friendly units receive commands. Allow dispersal, warding and ranged retaliation. Melee can engage only after it lands. Keep the same evacuation objective.
- **Demonstrate** a dense line taking more casualties than scattered troops under the same attack, protection reducing losses and victory with the dragon alive. Check that the player saw the warning in time to respond.

**7. Campaign — fight with what survived**

- Deliver a turn-based region with Greyhaven, Stoneford crossing and Dunrock, one mobile player army and scripted opposition. Begin in Greyhaven with enough funds for either another company or a resupply, insufficient for both. Show the current treasury, balance after purchase, revised net income and projected next-turn total together. The sample army starts with one charge and has a tunable capacity of three. A two-charge refill fills it. Block repeat purchases at capacity, overflow and unaffordable spending. Test double activation.
- Distinguish the preview route from the committed march, show the arrival turn and allow cancellation. March one road segment per turn. Reconcile company strengths and attachment stores across battle entry and return. Trigger the defence on reaching Stoneford.
- Saving the column opens the road to Dunrock. Failure sends the army back to Greyhaven to regroup. A second battle reuses the terrain with changed deployment and a capture objective. Hold the marked approach uncontested for 60 continuous simulation seconds within five minutes to take Dunrock. Show progress and reset it when control is lost. A failed assault returns survivors to Stoneford. End on conquest or loss of the last company, with a campaign restart.
- **Demonstrate** recruiting versus resupplying, fighting, returning to the map, saving and reloading, then entering the second battle with the correct survivors and stores. Test reload with a failed defence and retry before the assault is available. At campaign review take both purchases through separate saved victories and assaults. Reconcile the results with forecasts. Check that capturing Dunrock changes ownership and projected income before showing the final summary.

**8. Scale and presentation — prove the limits**

- Deliver a selectable large battle, camera sweep and repeatable performance report alongside the playable campaign. Progress from simple ranks to animated near and distant representations. Include routs, shadows, magic and a rapid descent from overview to ground level. Open Orders and preview then cancel a move during the recorded sweep. Measure input responsiveness and frame spikes without changing accepted simulation orders.
- **Demonstrate** the largest measured configuration that remains responsive, disclose hardware and limits, and compare it with the same scenario without rendering. Keep a smaller playable preset if the targets below prove too ambitious. Set release budgets from measurements.

## User Stories

1. As a first-time player, I want to start in a paused battle, so that I can understand the objective without losing troops.
2. As a general, I want to see the convoy route and exit, so that I know which ground matters.
3. As a general, I want to select a company by its ranks or banner, so that I can command it in a crowd.
4. As a general, I want to inspect strength and current orders, so that I can choose a reserve.
5. As a general, I want to preview my route and final facing, so that I can spot an exposed flank.
6. As a general, I want to cancel or replace an unexecuted order, so that a mistake is recoverable.
7. As a general, I want blocked orders explained in place, so that I can change formation or route.
8. As a general, I want to pause, issue orders and resume, so that I can coordinate a defence.
9. As a general, I want to speed up an approach, so that I can replay a plan quickly.
10. As a general, I want to zoom from the entire crossing to the ranks, so that I can inspect contact without losing selection.
11. As a general, I want to hold ground, attack or withdraw, so that I can trade space for time.
12. As a general, I want to see wagon losses separately from casualties, so that I can judge mission success.
13. As a player, I want to retry the same setup, so that I can compare two plans.
14. As a general, I want to deploy within marked limits, so that my opening position is deliberate.
15. As a general, I want to switch between line and column, so that I can cross narrow ground and reform.
16. As a general, I want to see cohesion, fatigue and morale separately, so that I know whether to rest, reform or relieve a company.
17. As a general, I want to see a cavalry approach on the minimap, so that I can guard the ford while watching the bridge.
18. As a general, I want heavies to anchor a line, so that I can send mobile marines elsewhere.
19. As a general, I want to see crossbow range, ammunition and obstructions, so that I can find a firing position.
20. As a general, I want to preview a blast and affected allies, so that I can avoid friendly casualties.
21. As a general, I want to know which wagons demolition will strand, so that I can decide when to cut the route.
22. As a general, I want to choose between warding and countering, so that the mage has a meaningful opportunity cost.
23. As a general, I want to see the dragon's attack path, so that I can disperse or protect vulnerable troops.
24. As a general, I want to know when the dragon is within reach, so that I can exploit its landing.
25. As an emperor, I want to see cities, owners and road connections, so that I can plan an advance.
26. As an emperor, I want to see taxes and upkeep before ending a turn, so that I can afford the army I raise.
27. As an emperor, I want to compare recruits with replacement stores, so that my spending changes the next battle.
28. As an emperor, I want to review the army and objective before entering battle, so that I understand the risks.
29. As an emperor, I want named formations and expended ammunition to persist, so that costly victories affect later choices.
30. As an emperor, I want to see the effect of taking a city, so that conquest has an economic consequence.
31. As an emperor, I want to resume between turns, so that I can continue without replaying a battle.
32. As a player, I want distinct shapes and text for threats and selections, so that I can read the field without colour cues.
33. As a playtester, I want to identify the build, scenario and starting conditions, so that another player can reproduce my feedback.
34. As a developer, I want to run the same orders without graphics, so that I can compare battle outcomes and measure simulation cost.
35. As a playtester, I want to inspect proposed commands in the selected unit’s battlefield flyout, so that I can comment on the layout without mistaking ideas for working features.
36. As a general, I want to see rank layout and reform time before confirming, so that I know when my troops will be vulnerable.
37. As a general, I want to fortify ground and see work progress, so that I can decide whether to stay or move.
38. As a general, I want to distinguish active, interrupted and unavailable actions, so that I can understand what my troops are doing.
39. As a general, I want to see who loses protection when I counter a spell, so that I can weigh both threats.
40. As a general, I want to click a unit and see its own menus, so that I can change its formation or initiate work without searching through unrelated abilities.

## Implementation Decisions

### Screen layouts and interaction

| Region | Battle | Campaign |
| --- | --- | --- |
| Upper edge | Objective, saved count, deadline, pause and available speeds | Turn, treasury, projected net income and recruits |
| Centre | Ranks, distinct banners, exit, route, footprint and facing arrow | Cities, ownership flags, army, planned route and destination |
| Lower left | Selected unit, effective strength, order and relevant condition bars | Selected city or army, costs, available actions and reasons for restrictions |
| Lower centre | Menus for the selected friendly unit only | Contextual march or battle confirmation |
| Lower right | Minimap with current camera bounds from build 2 | End Turn with projected balance |

- Use dark panels, ivory labels, brass accents, teal heron standards and rust diamond standards. Pair colours with silhouettes, labels and symbols. Keep objectives visible while targeting. Test at 1280 × 720 and 1920 × 1080 with no clipped actions.
- Pan with WASD, orbit with middle drag and zoom with the wheel. Right drag previews destination and facing, release confirms. Right click an enemy to attack. Provide labelled button alternatives. Escape cancels targeting without replacing the last order. Space toggles pause. While paused, accept a replacement order per unit and freeze simulation time. Resume applies orders together on the next step.
- Mark invalid destinations with a cross and reason. Keep the prior order on rejection. Require explicit confirmation for demolition showing affected wagons and allies. Show concept entries only in battlefield design-preview mode. During ordinary play hide unsupported commands and empty menus. Keep temporarily blocked commands visible with the reason and recovery condition.

### Selected unit interaction

- With no friendly unit selected, leave the command area empty. Click a friendly unit’s ranks, body or banner to highlight it and reveal its name, current state and applicable menus in a compact toolbar at the bottom centre. Open only one upward flyout at a time. Deselecting hides the toolbar and flyout. Inspecting an enemy never exposes friendly commands. Clicking empty ground outside targeting clears selection.
- Keep the selected label and rotated footprint visible even near the lower edge. Offset the flyout or provide a clear secondary view when necessary. **Formations** presents selectable overhead diagrams of the ranks. Use a common facing marker at the top. Show a broad shallow line, a narrow deep column and staggered, widely spaced troops for loose order. The diagrams are schematic. The battlefield preview shows the selected unit’s actual footprint and orientation.
- Mark the current diagram with a tick and the focused diagram with a distinct outline. Give each choice an accessible name and selected state. On hover or keyboard focus show its name, reform time and any restriction in the status line. Preview legal changes on the terrain without issuing an order. Click or press Enter to confirm. Choosing the current layout does nothing. In Unreal, show the pending layout alongside the current one. Pause freezes reform progress. Move the active tick only on completion.
- **Actions** lists work this unit can perform. Click Dig in to begin immediately if eligible, or queue it while paused. Show progress and a separate Cancel action control. Targeted abilities enter targeting first. A valid target click commits the action subject to any warning. Menu navigation alone never starts work.
- Escape backs out one level at a time from targeting or preview to menu to selected unit to no selection. Switching units outside targeting closes the menu and clears previews. During targeting, clicks resolve targets first. Invalidate unconfirmed targeting on an invalid aim, a selection change or loss of the source or target. Disable confirmation until the player selects a valid target. Preserve any previously committed order and spend no resources. If the source unit is lost, dismiss its controls. Deselecting never cancels committed work.

### Command catalogue

- Describe each entry with a stable key, category, label, applicable units or attachment, preview icon, target type, help text and any illustrative timing or cost. Default new entries to concept only. Preview data can exercise targeting, progress and sustained states without invoking the battle.
- Keep order, formation, stance, action progress and magical commitment distinct. Show compatible choices together. Changing menus does not change orders. For example, a company can hold in line while digging in. Stances and variable frontage remain design trials.
- Only expose a live command once its milestone supplies rules, validation, feedback and a playable test. Validate at execution too. A concept cannot acquire a gameplay shortcut, queue an order, spend resources, alter saves or appear in AI choices. Removing it must leave other command identities intact.
- Demonstrate a fixed unit summary, paged command area and readable status line at narrow widths. Recompute applicable choices on selection changes and clear stale targeting.
- Results show objective status, saved/captured/stranded totals, losses, surviving units and stores spent. Offer Retry in standalone play or Return to campaign in campaign play.

### Rules and technology

- Use Unreal Engine 5.9 on Windows, C++ for battle and campaign rules, an Unreal world subsystem for time and commands, Data Assets for tuning, UMG and Blueprints for presentation and Niagara for visible effects. Start with a hand-authored 3D crossing. Use common terrain data for visible obstacles, height, passability and lines of fire.
- Run a fixed-step battle independent of rendering, initially 20 Hz. Use a scenario, starting roster, seed and timed orders as inputs. From the first package record the seed, unit identities and accepted orders by simulation tick. Return observable unit state, events and a final result. Both scripted opposition and player submit the same kinds of orders. Keep camera and visual effects out of combat calculations.
- Use one footprint per formation. Check the full turn and route for clearance. Resolve simultaneous contacts from the same starting state, limiting attackers by frontage and available strength across all contacts. Include facing, depth, fatigue, cohesion and flanking. At zero strength remove a unit. At broken morale retreat it towards a friendly exit. Distinguish escaped survivors from destroyed units.
- Apply missile, explosive and breath damage by exposure, density, cover and wards. Consume ammunition on execution. Cancelled or invalid actions cost nothing. Use independent position, reach and health for creatures. Attach specialists to formations unless independent positioning is essential.
- Derive visible ranks and local casualties from formation state. Prototype instanced distant troops and a limited number of animated nearby meshes. Measure before adopting Mass or adding parallelism. Keep the battle playable while changing rendering.
- Preserve army and unit identities, effective strength, experience and remaining stores. A campaign battle has a unique result identifier. Commit roster, position, objective consequences and resolved identifier together. Reloading or revisiting a result cannot grant rewards twice.
- Each owned city provides taxes and recruits each turn. Subtract upkeep once per turn. Show the calculation before confirmation. Disallow unaffordable purchases, permit marching and ending a turn at zero funds, and cap deductions at the available balance for this prototype. Recruit and replenish only at an owned city. Save versioned campaign state between battles including turn, ownership, army, economy and resolved encounters.

## Testing Decisions

Use one shared scenario and order model through two agreed entry points. There is no existing executable game or test suite in the repository. Assert what the player can observe, including time, position, casualties, resources and victory. Avoid assertions about internal classes, animation frames or the exact pathfinding algorithm.

- **Formation recognition.** At both target resolutions, ask a player to identify the current layout and choose a column for the bridge using the diagrams before revealing names. Verify keyboard focus reveals the same details as hover, Escape preserves the layout and confirming once issues one change. Check blocked and concept diagrams cannot execute.
- **Preview walkthrough.** Switch between regulars, sappers, mage and dragon. Page through an overflowing category, inspect a concept and dismiss the flyout while paused. Check the current order, resources and clock are unchanged. Verify hidden concepts cannot execute through keyboard or mouse, while blocked real commands become available when their conditions change.
- **Playable Windows build.** Document the packaged Windows smoke test environment alongside browser CI and retain the browser interaction cases. Verify no commands at launch, then select a company and change its layout once. Start Dig in when available, select another unit and verify only the original company continues working. Check Escape and loss of the source unit during targeting. Drive selection, preview, cancellation, pause, orders, outcome and retry through the UI. Verify a winning and losing defence. Test a valid preview followed by an invalid destination. Verify the stale preview cannot be confirmed, the prior committed order is preserved, paused time cannot advance the convoy, and the HUD remains readable at both target resolutions. Exercise the full city purchase, march, battle, return, save, reload and second deployment through the real UI and storage.
- **Same scenario without rendering.** Replay recorded inputs on the same build and seed. Compare objective events, survivors, stores and outcome with the rendered run at different cameras and speeds. Locate the first divergence with periodic state checks. Cover exactly two versus three wagons saved, contested capture, simultaneous contact, reform interruption, frontal versus rear volleys, interrupted field works, bridge closure, exhausted charges, ward cancellation, airborne immunity to melee and interrupted occupation. Check that each wagon has exactly one final outcome.
- **Campaign recovery.** Repeat result delivery and reload the post-battle save. Verify balances, ownership and losses change once. Attempt a purchase with insufficient money or recruits and check both are unchanged.
- **Human feedback.** At each build observe an unaided attempt followed by a retry. Ask what the player expected, which decision changed the outcome and which cue was missing. Log observations with scenario, build, seed and next change. Keep visual quality and tactical comprehension separate in the review.
- **Performance.** Use packaged builds and Unreal Insights. Vary 20, 100 and 200 formations independently of 2,000, 10,000 and 20,000 visible soldiers where practical. Record hardware, resolution, quality, speed, CPU and GPU times, simulation step cost, memory, median and 99th-percentile frame time. Compare the same camera sequence and peak events. Treat 60 FPS at normal speed as a hypothesis. Repeat on a less powerful machine before recommending minimum hardware.

## Out of Scope

Multiplayer, a public replay editor, mid-battle saves, a full continent, diplomacy, naval warfare, siege simulation, procedural worlds, individual soldier careers, production-quality assets, licensed characters and a guaranteed 20,000-soldier hardware specification. Campaign auto-resolve remains a later use of the headless simulation.

## Further Notes

The initial garrison, five-minute limit, evacuation threshold, capture duration, economy, controls and place names are proposed playtest defaults. Tune them from recorded feedback. Preserve the two player roles, the distinction between formations and individual creatures, and the ability to play before the campaign is complete.

The visual concepts show the intended mature interface. For implementation, use the stage-specific rules above, including a clear timer, marked exit, named map destinations and previews of costs. Detailed art is outside the first playable milestone.
