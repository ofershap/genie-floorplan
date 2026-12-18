# Local Home Assistant setup

The integration and card were tested against isolated Home Assistant Core 2026.12.2 with fictional data. The visual editor is included. For release installation, see [HACS installation](hacs-install.md).

1. Copy `custom_components/genie_floorplan` from the reviewed tree into `custom_components/` inside your HA configuration directory. Add `genie_floorplan:` to `configuration.yaml`; check the config and restart when practical.
2. In Dashboard Resources, add `/genie-floorplan/card.js` as a JavaScript module. The integration serves this one generic, bundled file. It contains no home images, device lists or tokens. **Never put the home package under `www`, a public share or into Lovelace YAML.** If you previously added `/local/genie-floorplan.js`, remove that old dashboard resource before adding the new one so only one version is loaded.
3. Create a `genie_floorplan/homes/` directory inside the same HA configuration directory, not under `www`. Put `example.json` there. For a fictional first run, `python qa/write_synthetic_home.py /path/to/ha-config/genie_floorplan/homes/example.json` writes the built synthetic package to a new file. The script refuses to overwrite existing files. No such package is sent to any external service.
4. Add a Manual card:

```yaml
type: custom:genie-floorplan
home: example
# Keep your real name in your own dashboard, not in a shared package.
home_name: Example home
language: en
# Optional: set this only if your main dashboard uses another path.
# home_path: /dashboard-main/overview
```

`home_name` is optional, applies only to the reader card, and does not modify the home package. `language` can be `en` or `he`; omit it to use the current HA language, with English as a fallback. `home` is an identifier, not a URL or filesystem path. The first character is a lower-case letter; subsequent characters can also include digits, `_` and `-`.

`home_path` is the local dashboard path used by **Back to Home Assistant home** in the three-dot menu; it defaults to `/lovelace`. The link navigates with Kiosk Mode’s documented `disable_km` switch. It works for any signed-in viewer who can open the destination, changes no permissions or saved settings, and respects existing Kiosk policy (including `ignore_disable_km`).

## Home package

The local JSON root contains `scene`, `assets`, and `bindings`. The integration may also write `viewer_ids`; configure it from the admin editor, not in Lovelace YAML. Use the scene schema in `examples/synthetic-house.json`. `assets` maps its image and mask keys to inline PNG, JPEG or WebP data inside this local package only. The whole file may be up to 12 MiB. Remote URLs, `/local/` URLs and SVG are not accepted as scene assets. Put the real package outside the Git working copy, restrict access to it and protect backups containing it. The integration reads it on card/session setup and writes it only when an administrator saves a map or its viewer list.

Example bindings (fictional):

```json
{
  "lights": {"lounge": "light.fixture"},
  "covers": {"main": "cover.fixture"},
  "devices": {
    "lounge": ["climate.fixture", "media_player.fixture", "vacuum.fixture", "camera.fixture", "lock.fixture", "sensor.fixture", "binary_sensor.fixture"]
  },
  "scenes": {"main": ["scene.evening", {"entity": "script.reading", "name": "Reading", "icon": "light"}]}
}
```

Lights and covers use the current HA state. Brightness, color and position controls show only where the entity reports the matching capability. Bottom-bar buttons activate only the configured scene or script for that floor, using the signed-in user’s own Home Assistant permissions. Genie checks map access and entity control permission on the server before running a script. Existing scene-only maps need no conversion. String entries use the entity label and default icon. Object entries can set a display name and choose an icon. List order is display order. Climate, media players, vacuums, cameras and locks open HA's own entity dialog; the card does not proxy camera streams, bypass lock codes or send a generic device action. Sensors display state and units only. Unavailable devices stay distinct from off or unconfigured rooms.

The card retrieves a map through the existing authenticated WebSocket session. Administrators can view any map; other users need permission on that particular map. Unauthorized and signed-out users get no floorplan data. Access control is not encryption: people who can view a map may retain a copy, and server filesystem and backup permissions still matter. The card does not use a stored token, browser storage, telemetry or third-party service. If upgrading a prototype that copied private art into `www`, remove those old copies independently; configuring this integration does not remove them.

## Visual editor

After installing the same resource and integration, add another Manual card:

```yaml
type: custom:genie-floorplan-editor
home: example
language: en
```

Use the same `home` ID in the reader and editor. Open the editor as an HA administrator, add a floor, upload a local PNG/JPEG/WebP, and add a room. Select **Draw room**, mark the outline, and apply the shape. **Draw light area** is optional and controls where light falls; without it the room outline is used. Drag the marker or move it with arrow keys. In draw mode, use arrow keys plus Enter to add a point, and Undo to remove the last point. Select a light, other devices or floor scenes and scripts if you have them. Change shortcut name, icon and order under floor settings. Preview simulates interactions, never operates HA devices. **Save locally** writes map edits; reload the reader afterward. Viewer permissions have their own save button.

The editor compresses image uploads locally, strips image metadata, saves at most 3.6 MB of combined floor art, masks, scene and bindings per home, and uses no separate file URL. This conservative write cap is below HA's WebSocket message limit; the reader still supports existing manually placed files up to 12 MiB. Drafts are temporary while the editor is open. If a newer revision already exists, the editor will not overwrite it automatically. Save a backup before material changes to an existing home and protect backups just like the original.

## Choose who can view each map

1. Open the editor as a Home Assistant administrator. Save the map first if it is new.
2. Open **Who can view this map?**, select the active Home Assistant users who should see this map, and click **Save viewers**. Leave the list empty for an admin-only map. Other maps are unaffected.
3. Have the selected user open or reload the reader with the same `home` ID. To revoke access, untick their name and save again.

Existing maps are admin-only until an administrator grants access. A view grant does not let a member edit the map or change access, and does not grant device permissions. The card hides bindings for entities the user cannot read. Native Home Assistant service calls and entity dialogs use the signed-in user's own permissions. Home Assistant dashboard visibility still applies separately; adding someone here does not give access to a restricted Lovelace dashboard.

Revocation blocks the next map request. Reload an already-open reader to apply the new access rule; the integration cannot erase data that was already sent to an authorized browser. A map change and a viewer-list change both use the same revision, so a stale tab cannot overwrite a more recent edit or grant. Normal map saves preserve the existing viewer list.

## Import or export a private JSON package

1. Open the editor as an administrator. For a new map, add a reader and editor with the same unused `home` ID. For an existing map, check that you have the right `home` ID before replacing its draft.
2. Choose **Choose JSON to import**, select the file from your device, and confirm **Use this package**. The editor opens it as an unsaved draft. Use **Preview** and check the entity mappings first, especially if the file came from another Home Assistant server.
3. Select **Save locally** to write the target map. Existing target viewer permissions stay in place. A new map starts admin-only; choose its viewers after the first save. If someone else saved the target while you were editing, reload after downloading your draft as a backup before retrying.

Use **Download draft as JSON** to download the current valid draft, whether or not it has been saved yet. The file contains your floor images, masks, positions and entity mappings. It contains no viewer IDs, target map ID or revision. Keep it in private storage. Do not put it in `www`, a public link, GitHub or an external service. See the [schema and CLI guide](../AGENTS.md) to check it offline.

## Place more than one shutter on a floor

In **Placed shutters**, select **Add shutter** for each window, enter its name and rectangle in image percentages, and select its `cover.*` entity. The editor shows the rectangles over the floor image. On the dashboard they shade and retract with the entity's state. Select a shutter marker to inspect its name and state. Opening the panel does not move the shutter. Open, stop, close and position are available only when the entity reports those capabilities. Controls use the signed-in account's HA permissions. Shutters mapped only at floor or room level appear under **More → Unplaced shades**. They are not assigned a location automatically.

The reader uses the full uncropped image. Category switches change the markers, not the map or its lighting. The left-hand floor control collapses if the full rail would block a device marker. Mapped scenes and scripts share one transparent row. On smaller screens the dots in the bottom bar open the full list rather than scrolling the bar. A yellow bulb means at least one mapped light is on. The shutter number counts distinct, known shades open at least a little across all floors, including unplaced controls. For the largest view, use a Home Assistant panel view with the floorplan as its only card. A wide image on a portrait screen can fill the width or fill the height without cropping, but not both.
