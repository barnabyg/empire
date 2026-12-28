# Empire — Campaign and battle design

Design proposal for discussion · Unreal Engine 5.9 · December 2026

The player rules an empire on a turn-based map and takes command as general when armies meet. The central tactical question is how to use disciplined troops, terrain, scarce explosives and magic together against an enemy that might be vastly stronger in a direct fight.

**Simulate the units the general commands. Draw the people who make up those units.** A company of 120 infantry fights as one formation. A dragon fights as one creature. Both can receive orders, occupy space, threaten a flank and suffer lasting consequences. Only the infantry need ranks, files and a headcount.

This note recommends a development approach. The numbers below are experiments to run before setting requirements. No performance results are implied.

## What the player controls

On the campaign map, cities provide revenue and recruits. The player raises armies, pays upkeep, allocates specialists and supplies, and decides where to fight. Start with a small economic loop. A city that can finance another company might also be the only place to replenish the army's explosives. Marching on immediately should sometimes be a difficult decision.

For the Stage 7 sample, show the immediate balance and next-turn forecast together. Recruiting for 420 from 640 leaves 220, then 280 after income. Resupplying for 300 leaves 340, then 420. Show one charge out of three before a refill and three out of three afterwards. Block overflow and duplicate spending. This capacity is a campaign tuning value. Standalone scenarios can still start with different stores.

In battle, the player deploys units, sets facing and frontage, gives movement and attack orders, and chooses when to commit reserves, mages and munitions. Allow pause and orders while paused. Show the intended position, route and final facing before the player confirms a move. Make the reason for a stalled or failing order visible, such as insufficient space to deploy or loss of cohesion under fire.

An army carries stable unit identities between modes. The campaign supplies the roster, effective strengths, experience, supplies, deployment conditions and objectives. The battle returns an outcome, losses, remaining ammunition, creature injuries and the fate of withdrawing units. Apply that result once to the campaign roster. A costly victory should change the next strategic decision.

Keep campaign state at unit level initially. A veteran marine company can retain its name, honours and history without maintaining a career record for every visible soldier.

## How a battle works

### Formations

Represent a formed unit by a footprint on the terrain, a facing, a frontage and a depth. Track strength, cohesion, morale, fatigue, movement, ammunition and current orders. Keep three distinctions visible to the player.

| State | What it means | Example consequence |
| --- | --- | --- |
| Strength | How many troops remain effective | Fewer ranks or a shorter line |
| Cohesion | How well the unit holds its formation | A disordered spear line struggles to stop a charge |
| Morale | Whether the unit is willing to keep fighting | An intact company can break when surrounded |

Plan a route for the formation and check that its swept footprint fits, including during turns. A narrow bridge may require a column, followed by time to redeploy. A wide line should take longer to wheel than a compact body. Begin with simple footprints on open terrain and a single choke point. Introduce linked sections only if rigid footprints fail to represent important situations such as a line bending around a hill.

Resolve melee along the edges where units meet. Estimate how many troops can fight from the length of the contact and the spacing of the ranks. Account for facing, formation depth, troop quality, fatigue, terrain and support. Resolve simultaneous engagements from the same starting state, then apply losses and morale changes together. Limit the fighting strength committed across all contacts so a surrounded unit cannot use its full strength on every side.

For example, if only a quarter of a company's front touches the enemy at a bridge, only that part of the front contributes directly. The rear ranks help sustain the fight. A second company attacking the exposed flank can disrupt the defenders even if it inflicts few casualties.

For missiles and area effects, use the exposed portion of the footprint, troop density, cover and protection. A tightly packed formation can resist cavalry yet be dangerously vulnerable to explosives. Record where hits occurred so the renderer removes soldiers from the affected ranks. Decide when survivors close gaps or shorten their line. Avoid instant reshaping after every casualty.

### Individual creatures and specialists

Give a dragon its own position, orientation, altitude, body size, health and attack timing. A breath attack can sweep across several formation footprints. Landing requires clear ground and exposes the creature to close combat. A flying creature needs different movement rules and can be targeted only by attacks that can reach it.

Use the same order, targeting and battle-result interfaces for both kinds of unit. Avoid making a dragon a one-soldier infantry formation with exceptions for every rule.

Make a mage or sapper an attached capability by default. Promote a specialist to an independent unit when positioning, protecting or hunting that individual creates a meaningful command decision. A small marine squad can itself be a formation if the player needs to send it on a separate mission.

### Combined arms

Give each troop type a distinctive decision. Regulars hold ground economically. Heavies anchor a line but struggle to redeploy. Cavalry needs room to accelerate and a viable path out. Marines can operate in dispersed order and exploit gaps. Sappers trade limited stores for a decisive local effect. Mages choose between protecting friendly troops, countering an enemy caster and committing to an attack.

Make effects readable at command distance. Show a ward's coverage, a charge's direction and the risk to friendly troops inside a blast. At ground level, the same events should be visible through the movement of the ranks, impacts and reactions. The player should be able to explain why a line collapsed from either view.

## Command design and candidate catalogue

The [playable milestones](hold-the-crossing.md) define the work we intend to build. Use this broader catalogue to test the interface before choosing more mechanics. Expect to discard most ideas. Removing a concept should require no changes to combat, saves or input bindings.

### Select a unit first

![Selecting the 3rd Regulars, changing formation and starting field work](mockups/selected-unit.svg)

- With no friendly unit selected, leave the command area empty. Click a friendly unit’s ranks, body or banner to highlight it and reveal its name, current state and applicable menus in a compact toolbar at the bottom centre. Open only one upward flyout at a time. Deselecting hides the toolbar and flyout. Inspecting an enemy never exposes friendly commands. Clicking empty ground outside targeting clears selection.
- Keep the selected label and rotated footprint visible even near the lower edge. Offset the flyout or provide a clear secondary view when necessary. **Formations** presents selectable overhead diagrams of the ranks. Use a common facing marker at the top. Show a broad shallow line, a narrow deep column and staggered, widely spaced troops for loose order. The diagrams are schematic. The battlefield preview shows the selected unit’s actual footprint and orientation.
- Mark the current diagram with a tick and the focused diagram with a distinct outline. Give each choice an accessible name and selected state. On hover or keyboard focus show its name, reform time and any restriction in the status line. Preview legal changes on the terrain without issuing an order. Click or press Enter to confirm. Choosing the current layout does nothing. In Unreal, show the pending layout alongside the current one. Pause freezes reform progress. Move the active tick only on completion.
- **Actions** lists work this unit can perform. Click Dig in to begin immediately if eligible, or queue it while paused. Show progress and a separate Cancel action control. Targeted abilities enter targeting first. A valid target click commits the action subject to any warning. Menu navigation alone never starts work.
- Escape backs out one level at a time from targeting or preview to menu to selected unit to no selection. Switching units outside targeting closes the menu and clears previews. During targeting, clicks resolve targets first. Invalidate unconfirmed targeting on an invalid aim, a selection change or loss of the source or target. Disable confirmation until the player selects a valid target. Preserve any previously committed order and spend no resources. If the source unit is lost, dismiss its controls. Deselecting never cancels committed work.

The toolbar stays in one place as the camera moves. The [Stage 0 review](https://github.com/barnabyg/empire/issues/5#issuecomment-7853205649) found that a flyout could hide a company after it moved. Test the controls at map edges as well as at deployment. The following studies show the contents of individual menus for different units.

![Three command tray wireframes showing formations, field works and magic in a design preview](mockups/command-trays.svg)

### What the player changes

| Category | Question answered | Example |
| --- | --- | --- |
| Orders | Where should the company go or what should it defend? | Hold the bridge |
| Formations | How are troops arranged? | Line facing the far bank |
| Stances | How should they react without further orders? | Hold fire |
| Actions | What work are they doing here? | Dig in |
| Magic | What is the attached mage casting or maintaining? | Ward the line |

Keep the active choices visible when switching menus. A change of facing should preserve a compatible stance. If a move would interrupt work, preview that consequence before committing. A flying creature needs neither a frontage control nor infantry formations. Put abilities from attached specialists on the host unit and identify who supplies them.

### Catalogue for design previews

The middle column is the small playable subset across the staged builds. Everything in the last column is disposable design material. Use realistic labels, target types, cost hints and explanations so that long names, empty categories and crowded commands surface early.

| Category | Staged mechanics | Other candidates for layout trials |
| --- | --- | --- |
| Orders | Move, Hold, Attack, Withdraw | Advance cautiously, Charge, Pursue, Intercept, Guard another unit, Escort column, Rally at point, Patrol, Fighting withdrawal |
| Formations | Line, Column, Loose order | Deep line, Square, Wedge, Shield wall, Skirmish screen, Circular defence, Echelon, Refused flank |
| Stances | None initially | Defensive, Aggressive, Brace, Evade, Hold fire, Fire at will, Return fire, Conserve ammunition |
| Field actions | Dig in | Rest, Reform, Conceal position, Prepare ambush, Deploy stakes, Dig trench, Build barricade, Construct earthworks, Establish fallback position |
| Specialist actions | Ground blast, Demolish bridge | Lay trap, Clear obstacle, Construct pontoon crossing, Scout, Establish aid station, Rally allies, Resupply ammunition |
| Magic | Ward, Counter | Reveal hidden troops, Conceal advance, Raise mist, Wind barrier, Firestorm, Earth rampart, Dispel ward, Heal wounded, Silence caster, Open portal |

**Layout trial.** Use the same selection and flyouts in the browser design preview and in Unreal. Limit speculative commands to design previews. Keep the minimap clear of the toolbar. At narrow widths page the commands within a category, keep the selected item and status visible and preserve readable text. Try a regular company, a company with sappers, a mage attachment and a dragon. Test disabled, targeting, working, sustained and unavailable states with sample data. Mark the whole preview as a design aid. Never make a speculative ability look unlockable.

**Formations.** Preview the occupied ground, facing, ranks and time to reform. Try dragging frontage within a line as a concept alongside fixed presets. Narrow frontage offers depth at a crossing. Loose order spreads troops across a larger area, reducing blast exposure while making close defence harder. Judge the control by whether the player can predict the space and time needed.

**Fortification.** Start with Dig in. Show progress at the position and on the unit panel. A finished position protects the occupied ground from frontal missiles. Moving away gives up protection. Later experiments could let another company inherit the works or convert campaign preparation time into deployment advantages.

**Magic.** Show the current commitment, target, range and opportunity cost. A mage maintaining a ward must abandon it to counter an incoming spell. Preview which troops lose protection. A possible magical overlay would distinguish friendly coverage, detected hostile casting, uncertain sources and interference through different shapes and labels. Explore power, control, endurance, detection, mastery, resistance and concentration as design variables before deciding which deserve screen space.

**Promotion rule.** Add a concept to a playable milestone only when it creates a distinct tactical decision, has an understandable cost or counterplay, and can be demonstrated in an encounter. Drop duplicates freely. A label and icon alone create no implementation obligation.

## Unreal Engine 5.9 approach

Use Unreal from the first prototype. Build a real 3D hillside with a road, a crossing and simple obstacles. Use coloured ranks, banners and rough creature models. Elevation, visibility, range and movement matter from the first battle. Detailed artwork can follow once those decisions are enjoyable.

| Responsibility | Recommended implementation |
| --- | --- |
| Battle rules | A C++ module using plain data for units, commands, terrain queries and combat. Keep it runnable without a rendered world. |
| Battle orchestration | An Unreal world subsystem advances the battle clock, queues commands and publishes state for presentation. |
| Terrain | Extract height, slope, cover and passability from the playable level into data the simulation can query. Check the result against the visible landscape. |
| Content and UI | Data Assets for unit definitions and tuning, Blueprints for scenario setup and presentation, UMG for orders and status. |
| Rendering | Derive rank positions from formation state. Experiment with instanced meshes for crowds and a limited pool of detailed animated characters nearby. |
| Effects | Use Niagara for visible smoke, impacts and magic. The simulation determines their gameplay effects. |

Start with ordinary C++ collections for tens or hundreds of units. A spatial grid can narrow the search for nearby contacts and targets. Profile before adding parallel processing or an entity framework. Twenty thousand visible soldiers might represent only two hundred tactical units.

Start by testing a fixed 20 Hz simulation step with smooth interpolation between updates. Queue player and AI orders through the same interface. Record the scenario, random seed, command times and periodic state checksums. These allow repeatable comparisons and help detect divergence. A fixed step alone does not guarantee identical replays across builds or hardware.

Keep camera distance out of combat calculations. A headless run, an aerial view and a close-up should produce the same outcome from the same inputs. This also gives us a way to evaluate a fast campaign auto-resolve later.

### The path to detailed 3D

1. **Prove command and movement.** Display simple meshes in ranks. Test selection, reforming, wheeling, obstruction and routes at both ends of the camera range.
2. **Test animated crowds early.** Use one representative rigged infantry model with equipment, walk, attack and death animations. Compare instanced meshes with baked animation against a small pool of skeletal meshes near the camera. Include shadows and moving formations in the test.
3. **Connect visuals to combat.** Place attacks along actual contact edges. Give visible soldiers stable positions within the ranks, stagger animation phases and reconcile casualties with the simulation. Avoid soldiers swinging at empty space or visibly sliding when ranks close.
4. **Scale by screen size.** Use detailed models nearby, progressively cheaper animated ranks farther away and banners or silhouettes at overview distance. Limit expensive animation, shadows and effects by measured budgets. Smooth transitions to prevent visible popping during a rapid zoom.

Evaluate [Unreal Mass Representation](https://dev.epicgames.com/documentation/en-us/unreal-engine/overview-of-mass-gameplay-in-unreal-engine) if managing those transitions becomes expensive. Epic describes instanced static mesh animation in Mass as experimental. Test it in the installed engine before relying on it. Keep the rendering choice independent of the combat model.

## First playable battle — Hold the crossing

Defend a river crossing until a supply column escapes. Give the player regular infantry, heavies, marines, a sapper detachment with two charges and a mage. The attacker has infantry, cavalry and a dragon. Start with infantry alone, then add the other threats one at a time.

The bridge favours a compact defensive line. A nearby ford allows cavalry to turn the flank. The dragon punishes dense ranks, and the mage can protect only one position at a time. Blowing the bridge early may save the army while stranding part of the column.

Score the supplies evacuated and the force preserved. Play the same encounter again with fewer explosives and check whether the best deployment changes. Return the surviving roster and supplies to a simple campaign screen. This tests the link between the two modes before building an entire continent.

## What to measure before committing to scale

Use the same map, orders and camera path in a packaged Windows build. Record resolution, quality settings, hardware and engine version. Capture game thread, render thread and GPU timings with [Unreal Timing Insights](https://dev.epicgames.com/documentation/unreal-engine/timing-insights-in-unreal-engine?application_version=5.9), plus memory, simulation step time and frame-time spikes.

| Experiment | Question |
| --- | --- |
| 20, 100 and 200 formations without graphics | What do movement, contact resolution and AI cost during mass engagement? |
| Fixed formation count with 2,000, 10,000 and 20,000 visible troops | What does each increase in crowd density cost with animation and shadows enabled? |
| Fixed visible troop count split across more formations | How much do independent orders, contacts and rendering batches cost? |
| Charge, rout, explosion and rapid camera descent together | Do peak effects or representation changes cause hitches? |
| Same recorded battle headless, overhead and close up | Do casualties, morale changes and final outcomes agree? |

Use 60 FPS (16.7 ms per frame) and 20 simulation steps per second as initial targets. Report median and 99th-percentile frame times. At normal speed, each simulation step represents 50 ms of game time. Test accelerated play separately because it increases the work per real second. Check a more modest PC before recommending minimum hardware. The development machine's RTX 4090 can hide graphics bottlenecks.

## Decisions for the specification

- What is the smallest independently commanded formation, and can units split or merge during battle?
- Can the player change frontage freely, or choose from a few drilled formations with explicit trade-offs?
- How much local deformation is needed for believable gaps, encirclements and breakthroughs?
- What can the general see through terrain, smoke and magical concealment?
- How close may the camera get, and how convincing must individual combat look at that distance?
- Which battlefield scale, hardware and speed settings should define the performance target?

The first milestone should demonstrate that the same crossing is tactically interesting from above, convincing in motion at ground level and consequential on the campaign map. Use that evidence to decide how much additional simulation detail earns its cost.
