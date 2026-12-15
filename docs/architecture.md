# Architecture: phase 1 boundary

| Layer | Current output | Where real-home data belongs |
| --- | --- | --- |
| Generic rendering and interaction | `src/preview.template.html`, `src/scene.js`, `dist/genie-floorplan.js` | No layout, raster images, device IDs or persistent secrets in the engine. |
| Scene configuration | `examples/synthetic-house.json` shows the schema | A separate local, access-controlled store. Stable floor/room IDs, labels, geometry and raster keys. Change this data, not the engine. |
| Raster assets and entity bindings | Existing `art/` fictional images; synthetic wrappers and `ha-synthetic.example.yaml` | Private raster and bindings supplied by an authorized host; never committed. |

The generic card takes `{scene, assets, entities, cover}`. `scene` is version 1 and has a list of floors, with stable globally unique room IDs. Each room contains a hit position in percentages, a raster mask reference, optional fixture falloff geometry, and optional LED path. `assets` maps keys to supported raster byte data already provided in memory; raw `http`, `https`, `/local/` and SVG inputs are rejected. The renderer makes no requests for artwork. The optional demo resource registers `genie-floorplan-demo` using the fictional example. The offline HTML bundles the same fictional assets so it can be downloaded and opened without a server.

## Decisions

1. Keep a stable scene contract instead of adding new fixed floor names to the engine, so one compiled card works with a different floor count and layout. A malformed scene fails before it is mounted.
2. Keep an optional fictional example resource separate from the generic card, rather than bundle a house into every install. This makes the generic artifact small and lets us verify it contains no fixture imagery.
3. Keep mappings separate from geometry instead of recording entity IDs in per-room artwork. A room ID can survive naming, geometry and device changes; changing a binding does not change an asset.
4. Refuse arbitrary URLs and SVG, rather than trusting `/local/` or remote links. An authenticated host will first authorize a specific asset request and pass raster bytes only to the caller. A public `www/` file, a long-lived signed link or a token in browser config is not an equivalent permission boundary.
5. Use existing verified demo assets for phase 1, rather than copy the private reference. Differences in presentation belong in phase 2. Optional AI belongs in authoring only, not runtime.
6. Keep public release blocked on a separate audit of Git history, branches, PRs, generated bundles and assets, and owner approval. The staged guard is an extra tripwire, not proof that a house is fictional or that history is clean.

## Authentication and rollout

The model accepts raster bytes; this is a boundary, not a private storage implementation. **Do not store private floor images under Home Assistant `/config/www/` or `/local/`.** [Home Assistant's HTTP documentation](https://www.home-assistant.io/integrations/http/) confirms that `/local/` files are not protected by Home Assistant login. Use `/www/` only for generic code and optional fictional assets. Do not paste private image data or bindings into broadly shared dashboard configuration either.

Phase 3 must provide and prove a local authenticated provider with per-home/per-user access checks, unauthenticated and unauthorized negative tests, no accidental persistent browser caching, no public fallback, and no tokens committed. The adapter tests here are mocks. Phases 2 through 7 remain separate: UI/RTL, full HA adapter, visual editor, demo/docs (private staging), privacy audit, HACS prep. Public visibility and Pages deployment require the owner's approval after the audit.

## Phase 2: presentation decisions

1. Keep the map as the main surface. A centered numbered floor rail on landscape screens is easier to scan than long text buttons; use a horizontal rail on phones to keep room controls reachable. Accessible names still describe the full floor.
2. Separate overview from detail controls. Keep the same map in both modes instead of hiding floor state behind a new screen. Put brightness and shade controls before secondary presets, especially on short viewports.
3. Use one renderer and explicit host adapters instead of rewriting browser code into a second implementation. The synthetic preset buttons affect only the displayed floor and are not shown in Home Assistant until actual scene support is explicitly configured in the integration phase.
4. Switch Hebrew/English strings, accessible labels, keyboard direction and layout together. Allow English scene labels in configuration without renaming room IDs or entities; names supplied by owners are not silently translated.
5. Carry only reusable presentation decisions into the repository. Keep reference images, orientation, geometry, room labels, device mapping and personal settings outside the repo. All preview imagery remains the previous fictional example.
