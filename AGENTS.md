# FallOfCavalry Web — Agent rules

- Work on the current branch; preserve user changes, public interfaces, saves, gameplay, assets and approved decisions. No force-push, unrelated cleanup or new dependencies without need.
- Main campaign source: `index.html`, `js/`, `css/`, `assets/`. The separate WebGL RTS checkpoint in `FOC-Visual-Sandbox/` and Unity are not campaign build outputs. Keep them separate until an approved integration; do not silently overwrite or promote either.
- Use ES modules, domain constants in `js/constants/`, GameState observer and existing manager boundaries. Prefer direct internal imports, preserve compatibility exports. Avoid speculative abstractions and needless splitting.
- Preserve the original 2D art decisions: removed legacy world data/art stays removed; procedural generation is temporary. Soldier art is last and requires approval. No new official geography, map representation, save migration, Canvas/Phaser default change, military/port gameplay activation or final art without approval. Full-world data scope has no limited-region pilot.
- Follow the current task's restrictions. Preserve existing tests; run tests, lint, benchmarks, simulations or Actions only when permitted. Never claim unverified runtime success.

## Playable release and local workflow

- `npm ci` installs locked dependencies; `npm run dev` starts development. `npm run build` produces ordinary untracked `dist/`.
- `npm run build:export` (also `tools/export-build.ps1`) generates the campaign `playable/` via Vite, including runtime assets and `release.json` source fingerprint. Open generated `playable/FallOfCavalry_PLAYABLE.html` directly; serve the multi-file `playable/index.html` over HTTP (`npm run preview:playable`). Export embeds existing CDN/font resources at build time; network access is required for export.
- After each runtime source change, regenerate and commit the matching `playable/` output with the source in the same commit. Never hand-edit, read wholesale, or independently develop generated bundles. If export cannot run, state the blocker; do not label a stale release current. Do not replace the separately maintained RTS HTML with a campaign export.
- Use `[skip ci]` when Actions are prohibited. Do not create duplicate release or test reports, nor machine-specific configuration.

## Source map — open only the relevant area

| Area | Entry / implementation |
|---|---|
| Startup/state | `index.html`, `js/main.js`, `js/core/game-composition.js`, `state.js` + observer/serialization, `js/managers/GameFlowManager.js` + `game-*-flow.js` |
| World | `js/managers/WorldGenManager.js`, `WorldManager.js`, `WorldSimManager.js` + `world-*` siblings; `js/world/world-generator.js` + terrain/nature/settlements/transport, territory/candidates/identity; `map-data.js`, `legacy-map-view.js`, asset loader + visual/IO |
| Drawing | `js/managers/RenderManager.js` + render flows/assets/screens; `js/rendering/dimetric/` terrain cache/palette/painter/base pass/feature queue; world primitives/glyphs, legacy fallback |
| Encounter/battle | `js/managers/EncounterManager.js` + options/handoff; `BattleManager.js`, roster/deployment/combat/damage/morale/command/outcome; `js/battle/` Phaser scene, core simulation; lazy `load-battle-boot.js` |
| Economy/city | `js/managers/EconomyManager.js` + `economy-*`, `CityManager.js`; `js/ui/city-services.js` + panels/actions/scene; `js/systems/city-state.js` + rules/parcels, contracts + generation; `js/data/city-building-catalog.js` + grouped defs |
| UI/input | `js/managers/UIManager.js` + UI DOM/components, `InputManager.js` + keyboard/map build; `js/ui/hud.js` + live panels; `css/styles.css` ordered imports |
| Persistence/settings | `js/managers/SaveManager.js` + payload write/restore, `js/systems/save-system.js` + normalization, `TuningManager.js` + defaults |
| Shared | `js/shared/` math/random, DOM/canvas, collections/grid; `js/utils.js` facade; `js/systems/world-ai.js` → party geometry/spawn/motion; POI outcomes |

## Context and knowledge

Use exact-symbol `rg`, relevant implementations and callers; never dump the repo, generated output, binary assets or historical reports. [Current document map](docs/plans/README.md) routes decisions, design, systems, plans and archives.
- CORE: [ID lookup](docs/plans/ai-thinking-136/README.md); first-pass PROGRESS/stages and second-pass TRACKER/records are distinct. Read only the matching ID/range and relevant prior-247 mapping. Bulk MASTER and TRACKER are active sources; explicit file searches bypass default exclusions. Preserve IDs, statuses, evidence and dependencies.
- [V2 roadmap](docs/plans/web-rebuild-v2/README.md) and [city design](docs/city-overhaul/) remain authoritative within their scope. V1 details apply subject to V2 overrides.
- Historical records: `docs/archive/`, `progress.md`; open on demand. Add substantive decisions to existing records and commit with the work; no duplicate reports.
