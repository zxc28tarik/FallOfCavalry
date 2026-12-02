# FallOfCavalry Web — Agent rules

- Scope: this web repository only. Do not edit the separate Unity repository.
- Use the current working branch/HEAD. Preserve user changes, gameplay, save compatibility, assets and approved design decisions. No force-push or unrelated branch cleanup.
- Current task instructions take precedence. Do not run tests, builds, benchmarks, simulations or Actions when the user prohibits them; do not claim runtime success without evidence. Preserve existing test infrastructure.
- Keep changes cohesive and minimal in architecture; no speculative abstractions, dependencies, reports or duplicated instructions. Commit real changes and report limitations. New or revised substantive plans/decisions belong in existing `docs/plans/` with the index updated; do not create a plan for every refactor.
- ES modules, English identifiers, shared constants in `js/constants/`, GameState observer and manager boundaries. Preserve public interfaces and serialization. Prefer existing modules; inspect only relevant code and callers first.
- Original 2D art decisions remain in force for the main web line: do not restore user-deleted legacy world art/data or retired renderers; procedural generation is temporary. Soldier visual work is last and requires user approval. Preserve the separate 3D sandbox/branches; do not silently promote them to the main runtime.
- No new official geography, map representation, save migration, Canvas/Phaser default choice, military/port gameplay activation or final art style without explicit approval. The approved full-world data scope has no initial limited-region pilot. Preserve art acceptance gates for future mass art work.

## Source map (open only the relevant area)

| Area | Entry / source |
|---|---|
| Startup and lifecycle | `index.html`, `js/main.js`, `js/core/game-composition.js`, `js/core/`, `js/managers/GameFlowManager.js` + `game-*-flow.js` siblings |
| World and map | `js/managers/WorldGenManager.js` (generation flow, map queries), `js/managers/WorldManager.js` + `world-camera-coordinates.js`, `world-building-manager.js`, `world-quest-effects.js`, `WorldSimManager.js` + `world-sim-*` siblings, `js/world/world-generator.js` (terrain, nature, settlements, territory, candidates, identity, transport sibling modules), `js/world/map-data.js` (typed storage), `legacy-map-view.js`, `world-map-asset-loader.js` + visual/IO siblings |
| Drawing | `js/managers/RenderManager.js` + `render-*-flow.js`, `render-assets.js`, `render-screen-ui.js`; `js/rendering/world-render-helpers.js` (primitives and glyphs), `js/rendering/dimetric/` (terrain cache, palette, painter, base pass, feature queue); legacy world fallback remains active |
| Encounters | `js/managers/EncounterManager.js`, `encounter-options.js`, `encounter-battle-handoff.js` |
| Battle | `js/managers/BattleManager.js`, roster/deployment modules, `battle-combat.js` → damage/morale, command control, simulation loop; `battle-outcome.js`, `js/battle/BattleScene.js` + scene assets/sectors, `js/battle/core/BattleSimulation.js` + group motion/combat tick |
| City and economy | `js/managers/CityManager.js`, `js/managers/EconomyManager.js` + `economy-*` siblings, `js/ui/city-services.js` + actions/scene presentation, `js/ui/city-service-panels.js` → building/economic panels, `js/systems/contracts.js` + generation, `js/systems/city-state.js` + rules/parcels, `js/data/city-building-catalog.js` + grouped building definitions, `js/systems/`, `js/data/` |
| UI and input | `js/ui/` (`hud.js` + `hud-live-panels.js`), `js/managers/UIManager.js` + `ui-dom.js`, `ui-components.js`, `css/styles.css` (ordered CSS imports), `js/managers/InputManager.js`, `map-build-input.js`, `keyboard-input.js` + mode shortcuts |
| Save and settings | `js/managers/SaveManager.js`, `js/systems/save-normalization.js`, `js/managers/save-payload.js` → write/restore, `js/systems/save-system.js`, `js/core/state.js` + observer/serialization, `js/managers/TuningManager.js` + defaults |
| Local development | `package.json` (npm ci, npm run dev), Vite; existing tests under `tests/` and `js/battle/` |
| Standalone 3D experiment | `FOC-Visual-Sandbox/` — separate from main entry |

## Local workflow and context budget

- Shared helpers: `js/shared/{math-random,dom-canvas,collections-grid}.js`; `js/utils.js` remains a compatibility facade. World AI: `js/systems/world-ai.js` → geometry/spawn/motion; POI: `poi-system.js` → `poi-outcomes.js`.
- From the checkout root, install locked dependencies with `npm ci` and launch with `npm run dev` when requested. Use existing package scripts; do not install project-specific agents or new tooling without a need. Local user preferences and tool caches stay outside versioned source.
- Browser battle entry: `js/battle/load-battle-boot.js` lazily loads `BattleBoot.js`; do not eagerly import Phaser in the campaign entry. Keep the Canvas and Phaser implementations distinct.
- Search exact symbols/paths with `rg` first; open only relevant functions and immediate callers. Facade files point to implementations; keep compatibility exports, but prefer direct leaf imports inside new code. Avoid full-repository dumps, binary assets, generated output and the standalone sandbox unless in scope.
- Do not load all historical plans, reports or CORE decisions for routine implementation. Use the index to locate the specific approved decision; preserve its content.
- Keep changes in source, not generated summaries. Reuse existing tests and docs, with execution only when permitted.

## Project knowledge (on demand, not mandatory full reads)

- `docs/plans/README.md`: index of current and historical decisions.
- `docs/plans/ai-thinking-136/second-pass/README.md`: current CORE work and tracker; preserve existing IDs and acceptance status.
- `docs/plans/web-rebuild-v2/README.md`: unified web roadmap and approved visual/data decisions.
- `docs/city-overhaul/`: city design, catalog, art and gameplay details.
- `docs/archive/agent-guides-before-codex-optimization.md`: historical agent guidance; `progress.md`: historical implementation log (not required context).
