# Local Home Assistant setup (phase 3 developer preview)

This stage was tested against Home Assistant Core 2026.12.2 on loopback only. It has not been installed on any live home. It needs the custom integration as well as the card. The visual editor is included. The HACS package is prepared, but it has not been released.

1. Copy `custom_components/genie_floorplan` from the reviewed tree into `custom_components/` inside your HA configuration directory. Add `genie_floorplan:` to `configuration.yaml`; check the config and restart when practical.
2. In Dashboard Resources, add `/genie-floorplan/card.js` as a JavaScript module. The integration serves this one generic, bundled file. It contains no home images, device lists or tokens. **Never put the home package under `www`, a public share or into Lovelace YAML.** If you previously added `/local/genie-floorplan.js`, remove that old dashboard resource before adding the new one so only one version is loaded.
3. Create a `genie_floorplan/homes/` directory inside the same HA configuration directory, not under `www`. Put `example.json` there. For a fictional first run, `python qa/write_synthetic_home.py /path/to/ha-config/genie_floorplan/homes/example.json` writes the built synthetic package to a new file. The script refuses to overwrite existing files. No such package is sent to any external service.
4. Add a Manual card:

```yaml
type: custom:genie-floorplan
home: example
language: en
```

`language` can be `en` or `he`; omit it to use the current HA language, with English as a fallback. `home` is an identifier, not a URL or filesystem path. The first character is a lower-case letter; subsequent characters can also include digits, `_` and `-`.

## Home package

The local JSON root contains `scene`, `assets`, and `bindings`. Use the scene schema in `examples/synthetic-house.json`. `assets` maps its image and mask keys to inline PNG, JPEG or WebP data inside this local package only. The whole file may be up to 12 MiB. Remote URLs, `/local/` URLs and SVG are not accepted as scene assets. Put the real package outside the Git working copy, restrict access to it and protect backups containing it. The integration reads it on card/session setup and writes nothing in this phase.

Example bindings (fictional):

```json
{
  "lights": {"lounge": "light.fixture"},
  "covers": {"main": "cover.fixture"},
  "devices": {
    "lounge": ["climate.fixture", "media_player.fixture", "vacuum.fixture", "camera.fixture", "lock.fixture", "sensor.fixture", "binary_sensor.fixture"]
  },
  "scenes": {"main": ["scene.evening"]}
}
```

Lights and covers use the current HA state. Brightness, color and position controls show only where the entity reports the matching capability. Scene buttons activate only the configured scene for that floor. Climate, media players, vacuums, cameras and locks open HA's own entity dialog; the card does not proxy camera streams, bypass lock codes or send a generic device action. Sensors display state and units only. Unavailable devices stay distinct from off or unconfigured rooms.

The backend permits HA administrators only to retrieve a package through the existing authenticated WebSocket session. Signed-in non-admin users get no package. This is access control, not encryption: administrators with access can retain a copy, and server filesystem and backup permissions still matter. The card does not use a stored token, browser storage, telemetry or third-party service. If upgrading a prototype that copied private art into `www`, remove those old copies independently; configuring this integration does not remove them.

## Visual editor

After installing the same resource and integration, add another Manual card:

```yaml
type: custom:genie-floorplan-editor
home: example
language: en
```

Use the same `home` ID in the reader and editor. Open the editor as an HA administrator, add a floor, upload a local PNG/JPEG/WebP, and add a room. Select **Draw room**, mark the outline, and apply the shape. **Draw light area** is optional and controls where light falls; without it the room outline is used. Drag the marker or move it with arrow keys. In draw mode, use arrow keys plus Enter to add a point, and Undo to remove the last point. Select a light, other devices or floor scenes if you have them. Preview simulates interactions, never operates HA devices. **Save locally** is the only step that writes; reload the reader afterward.

The editor compresses image uploads locally, strips image metadata, saves at most 3.6 MB of combined floor art, masks, scene and bindings per home, and uses no separate file URL. This conservative write cap is below HA's WebSocket message limit; the reader still supports existing manually placed files up to 12 MiB. Drafts are temporary while the editor is open. If a newer revision already exists, the editor will not overwrite it automatically. Save a backup before material changes to an existing home and protect backups just like the original.
