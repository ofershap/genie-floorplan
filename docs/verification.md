# Build and verification

From the repository root, use Python 3 with Pillow and Node 20+ with `playwright-core` and Chromium installed. No install or live connection is needed for the portable preview.

```sh
python src/build.py
python src/make-card.py
node --check dist/genie-floorplan.js
node qa/config.cjs
node qa/views.cjs
node qa/domains.cjs
node qa/compact-card.cjs
CHROMIUM_BIN=/path/to/chrome node qa/qa.cjs
CHROMIUM_BIN=/path/to/chrome node qa/verify.cjs
CHROMIUM_BIN=/path/to/chrome node qa/states.cjs
```

The scripts default to `/usr/bin/google-chrome-stable` and write screenshots to `qa-output/` (override with `GENIE_QA_SHOTS`). `verify.cjs` exercises every map control in seven viewport sizes and runs the bundled card with a local mock `hass` object. It does not contact Home Assistant. The actual card puts room details and cover controls in on-demand panels. `compact-card.cjs` verifies four viewport widths, full-image geometry, markers at raster coordinates, a floor selector that does not block a marker, live clock/counts, explicit shade actions and capability gating. Opening a shade panel is explicitly tested as a no-op on the service log. `domains.cjs` runs the production card in real Chromium against a synthetic Home Assistant frontend object, checks native entity dialog events, verifies direct light/cover/scene action arguments, and checks that late private data cannot redraw the card after a session change. Actual native dialog UI is covered separately by the loopback frontend fixture.

What the comparison validates: a map-first view, dimming and color at fixture positions, distinct unknown vs off, keyboard/accessibility basics, and device-state handling in a mock browser. It does not validate the layout of any real house, the unpublished reference images, full physically rendered lighting, live Home Assistant or every assistive technology.

Technical references: [Home Assistant custom card API](https://contributors.home-assistant.io/frontend/custom-ui/card/), [Picture Elements](https://www.home-assistant.io/dashboards/picture-elements/), [ExperienceLovelace Floorplan](https://experiencelovelace.github.io/ha-floorplan/), [Sweet Home 3D rendered-layer approach](https://github.com/shmuelzon/home-assistant-floor-plan), [Home Live Card Hebrew fork](https://github.com/ofershap/home-live-card/blob/main/README.md).

Before committing, run `python scripts/privacy-check.py` on the staged change. The only raster inputs currently permitted for changed files are the three pinned fictional source renders; gallery additions need individual review. This check does not replace the final history and publication audit.

## Real isolated Home Assistant permission test

Use a disposable Python 3.14 environment with `homeassistant==2026.12.2`, build the fictional demo bundle as above, and run `python qa/ha_core.py`. The script starts a new HA instance on loopback and shuts it down. It never takes an address or credentials for an existing instance. It tests legacy admin-only maps; per-map grants and revocation; identical denial responses without payloads for unauthorized readers; no static path; read filtering for entity bindings; and real Home Assistant light control for a regular member versus denial for a read-only member. It also covers pre-auth denial and unknown, malformed and oversized files. No household data or devices are used.

For the native dialog test, install the additional pinned fixture dependencies with `python -m pip install -r qa/ha-frontend-requirements.txt` in the same disposable environment. Run `python qa/ha_frontend.py`. It starts a temporary HA instance with its real frontend, creates throwaway users, and opens its actual Lovelace view in Chromium. The admin can load fictional art, open HA's native lock dialog and choose a viewer in the real UI. A selected member sees the map and a different member gets no map; neither can use the editor. It does not send a lock action. The other native domain events are covered by the browser mock; no live device behavior is claimed.

`node qa/editor.cjs` verifies a bilingual synthetic browser journey, including local raster upload and SVG rejection, room and light polygons, marker dragging and keyboard movement, entity bindings, preview with no HA calls, save/reload, a revision conflict, and member denial. `qa/ha_core.py` also proves real editor read/write authorization, exact stored readback, concurrent-writer rejection, validation of malformed raster data, private file mode and no leftover write files. The actual HA frontend fixture creates a new synthetic home through the editor in Chromium, reads the saved floor from the actual reader, and confirms non-administrators cannot load the editor or viewer controls. Core tests verify both map and ACL revisions and that ordinary saves preserve viewer permissions.

`python scripts/check-hacs-package.py` checks the single-folder integration, HACS metadata, independent PNG icon and exact equality of the generic bundled card. The isolated core suite verifies that `/genie-floorplan/card.js` returns just those bytes and that sample home data has no static URL. The actual frontend fixture registers only that resource and exercises the reader, native lock details and local editor in HA. This is an integration-folder installation test, not a HACS catalog download or listing check.

### Compact card screenshots

The illustrations, device names and states in these captures are synthetic. The frosted treatment draws on the [Home Live Card Hebrew fork](https://github.com/ofershap/home-live-card), without importing its code, images or fonts.

- [Desktop](screens/compact-desktop.png)
- [Landscape tablet](screens/compact-tablet.png)
- [Phone](screens/compact-phone.png)
- [Phone shutter controls](screens/compact-shutter.png)

Run `node qa/compact-card.cjs` against the near-edge shutter fixture. Run with `GENIE_CANONICAL_ART=1` to test and capture shutters at the illustrated windows. Both exercise the Hebrew interface at four sizes.

### Vertical shutter position

The shutter detail uses open/stop/close icons and a window graphic. Moving the handle upward reveals the glass; the position is the percentage open. Position is previewed locally during a drag and sent once on release. Opening the dialog sends nothing. An entity without a reported percentage does not get a made-up reading.

Fictional home screenshots: [desktop](screens/shutter-desktop.png), [tablet](screens/shutter-tablet.png), [phone](screens/shutter-phone.png). For interaction precedents, see [Home Assistant cover controls](https://contributors.home-assistant.io/design/more-info/cover/), [Tiledash's window covering widget](https://tiledash.app/docs/widgets/cover-position), and [Sebastian Metel's draggable blind design](https://dribbble.com/shots/4269102-Blinds-2). All graphics in this card are original.

### Natural light and press behavior

In the Home Assistant dashboard, a short press on a light or light-linked switch toggles it. A deliberate hold opens options when the room has dimming, RGB controls or bound device details. The keyboard actions are Enter or Space to toggle, and Shift+F10 or Alt+Enter for options. Holding a switch with no options does nothing. Covers and climate keep their menus.

The source image is the lit baseline. An off area is shaded through its existing mask; an on area shows the original pixels. Only a live RGB light with a reported color gets a slight matching tint. State transitions take 350 ms unless reduced motion is requested. On bulbs keep the yellow marker. The transparent outer stage inherits the Home Assistant theme; any solid margins baked into the source image remain intact.

`qa/natural-light.cjs` exercises adjacent rooms swapping states, exact service counts, canceled gestures, touch, keyboard and mode checks across screen sizes. The fictional image and masks are the same throughout the comparisons.

### Visual floorplan editor

The floor selector, Add, Simulate and Save stay visible. The smaller toolbar buttons are Pan, Undo, Redo and Map settings. On desktop the selected item's properties are docked beside the map. On a tablet or phone, use Properties below the map to open them. The map and outer editor use the Home Assistant theme; the art itself is unchanged.

Place a shutter with a marker location and two window endpoints. Move any of the three independently. For a light or fan, the effect point and control point can also be moved separately. Select a point and use the arrows to move one original image pixel, or Shift+arrows for ten. Save stores normalized positions; replacing the image leaves the mapping in the same relative locations. Simulate changes the preview only and does not call Home Assistant services.

The optional placement, source-size and shutter endpoint fields extend scene version 1. Older files keep their original rectangular shutter and room mask behavior. The Home Assistant WebSocket filters unauthorized placement bindings from a viewer's response, just like existing bindings.

`qa/editor-canvas.cjs` checks the canvas on desktop, tablet and phone in Chromium and WebKit, including a landscape-to-portrait background replacement and unchanged mappings. `qa/ha_frontend.py` checks the editor in a real loopback Home Assistant dashboard. `qa/ha_core.py` checks persistence and the new placement binding permissions.

### Editor device inventory

Open Devices in the map editor to search by name or entity ID across all floors. On map selects the matching pin even when it overlaps another. Linked, no pin means the entity is already assigned to a room or floor; Not mapped means it has no assignment on the current home map. Selecting a row without a pin starts placement on the active floor, without changing the map until a location is chosen. Show switch names is off by default and changes the editor view only. When the map is crowded, some captions may need more space to fit; their full names remain in Devices.

`qa/editor-inventory.cjs` tests exact overlap selection, floor switching, filtered unmapped devices, stale/legacy mappings, actual placement, undo, switch-label visibility, and no Home Assistant writes or calls during selection.

Primary map markers in the editor have a 10% smaller visible circle and glyph. Their 44 × 44 px buttons, positions, focus outlines, and the separate window and effect handles are unchanged.

The regular dashboard uses the same 10% reduction for visible map marker circles and glyphs, while preserving its existing 44 × 44 px touch targets, positions, focus outlines and responsive sizing.

## Fullscreen, wall tablet and editor lighting parity

Build `handoff/wall-tablet-preview.html` with `python scripts/build-wall-demo.py` after `python src/build.py`. It is the production reader with a fictional local adapter and CSP-pinned offline script. The older portable walkthrough is retained for legacy verification. Stage exactly the new reader demo with `python scripts/build-pages-artifact.py /tmp/genie-pages-preview`.

Run `node qa/wall-tablet.cjs` for the seven viewport sizes (1024×768, 1180×820, 1366×1024, 1366×768, 1920×1080, 390×844, 844×390). It checks contained geometry and exact 44 px marker boxes, touch after idle, floor switching, lighting and shade control, settings and fullscreen, restoration after an external exit, a forced fullscreen rejection and the fallback's nested Escape behavior. It also checks display preference isolation and loads the bundled demo. Set `GENIE_WALL_WEBKIT=1` for the WebKit browser run. Linux WebKit is not Safari on Apple hardware or a Companion-app acceptance test.

For installed-plugin verification on a disposable real Home Assistant, point `GENIE_KIOSK_JS` at an unmodified upstream `kiosk-mode.js` release and run `python qa/ha_frontend.py`. The isolated test verifies the same non-admin view with the plugin active and with `?disable_km`, asserting the measured area reclaimed beneath the hidden header. No user's running instance is used.

`node qa/lighting-parity.cjs` compares computed masks, tint, lit marker disc and glyph colors, and captures both views before it checks an editor-only state change. The editor's simulated room lighting and the reader use the same room mask compositor and transitions. An off room is shaded, an on room uses original image colors, an unknown room gets no overlay, and a supported RGB light with a reported color gets a subtle tint. Unbound point devices have no room mask; a point alone does not paint a yellow halo.

### Visual editor live test and marker cleanup

`node qa/editor-controls.cjs` checks five desktop, landscape and phone viewports with a fictional map and intercepted service calls. Entering Live test, switching into simulation and dragging a marker send no commands. A deliberate linked light tap or keyboard activation asks Home Assistant to toggle it, and the state indicators wait for the entity update. Covers and other control surfaces use Home Assistant's native details. The suite also checks the rejection path, Escape, floor-change and disconnect exits, and that a non-admin does not see the editor. Warning badges and the unassigned-only filter are edit aids. An unavailable but linked device is not unassigned. The viewer and editor previews omit unassigned markers. Trash and Delete/Backspace update only the draft; input editing is left alone, and undo and redo restore the exact map data.

`python qa/ha_frontend.py` also tests live state changes against a disposable, loopback-only Home Assistant instance with a fictional light. It does not contact a real installation.

`node qa/device-probe.cjs` exercises the separate Test action on a device row before placement. In the test panel, explicit On and Off send the matching command only on tap; sensors remain read-only, and covers/climate open Home Assistant controls without dispatching an action. The displayed value follows HA. Going back restores the search and filter. Opening a test, opening a native dialog and returning to the map leave the draft unchanged. The loopback HA suite also checks actual service calls and the cover action count.

`node qa/shadow-overlap.cjs` exercises exact rectangular fixtures in the dashboard, editor simulation, and offline layout preview. An existing mask keeps its footprint and shading strength outside crossings. When masks cross, two dark areas darken only once, a lit area exposes the shared pixels, and an unknown area does not change a known area. The test checks swapped states, unknown, hard edges, reduced motion, unchanged single-zone rendering, and preserving a legacy soft mask as-is. The synthetic tests do not read any live home package.

### Fix overlaps in the editor

The **Fix overlaps** button scans the current floor's rectangular light masks for crossings or near edges. Select a pair and the area to keep unchanged, then preview the proposed edge. Apply changes only the light mask in the draft. Cancel and Escape leave it alone; Undo and Redo treat the change as one edit. Save is still a separate action. The tool leaves irregular masks and unsafe pairs alone, does not move markers, and does not change the rendering rule for overlaps that remain. `node qa/editor-overlaps.cjs` covers those gates, both directions of edge choice, containment, nearby edges and affected neighbors, and persistence after save and reload. No live installation is used for the geometry tests.
