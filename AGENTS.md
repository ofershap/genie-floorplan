# Build a Genie Floorplan home package

For a homeowner, start with the [copy-ready setup prompt](AI-SETUP.md). For package generation, use the [JSON Schema](docs/schema/home-package.schema.json) and the [local validator](scripts/validate-home-package.py). The browser never needs a hosted package.

## Privacy and scope

Use only synthetic houses, device IDs and screenshots in this repository. Never use Ofer's plans, home imagery or device mappings, including cropped or partial versions. Never upload a user's home package to GitHub, an AI service, a file host or another external service for installation. Sharing plans or photos with a remote AI service can disclose the layout, belongings and other private details. Prefer local processing and use only repositories, files and accounts the homeowner expressly approves. Do not request or store passwords, tokens or other credentials in this package, YAML, a prompt or logs.

## Package structure

The root has exactly `scene`, `assets` and `bindings`. `scene.version` is the integer `1`. `scene.floors` has at least one floor, every floor has at least one room, and each floor, room and shutter has a stable ID unique within its own kind across the entire package. IDs start with a lowercase letter and contain up to 64 lowercase letters, numbers, underscores or hyphens. The destination Home Assistant map ID, viewer IDs and revision are not portable data. Do not put those fields in the file.

- `assets` maps image keys to inline, single-frame raster data URLs (`data:image/png;base64,…`, `data:image/jpeg;base64,…`, or `data:image/webp;base64,…`). Include every referenced asset and no unused ones. No URLs to fetch, SVG, HTML or paths. Stay below 3.6 MB in UTF-8, at most 4096 pixels on either axis, and at most 12 million pixels per raster. A practical starting size is 1200 × 800.
- A floor has `id`, `label`, `short`, `image`, and `rooms`. You may supply `labelEn` and `shutters`.
- A room has `id`, `name`, `x`, `y`, and `maskAsset`. Use `nameEn` for translated labels and `polygon`/`lightPolygon` for editable outlines. An imported mask works without these outlines, but adding them makes later edits easier.
- A shutter has `id`, `name`, `x`, `y`, `width`, and `height`, plus optional `nameEn`. Use up to 24 per floor. `x` and `y` are the top-left corner. Width and height must be at least 1 and keep the entire rectangle within the picture.

### Coordinates and masks

All coordinates are percentages of the full uncropped raster. `x` grows toward the physical right; `y` grows downward. Hebrew changes the interface direction, not the picture. Room `x`/`y` is the center of its control. Outline points are `[x,y]` pairs in perimeter order. Use 3 to 100 points and enough area to draw a visible shape. Keep room controls comfortably apart at the target viewport. Use a PNG with transparency outside the illuminated area and opaque or feathered alpha inside, aligned to the same full-image canvas. Do not crop the mask to a room's bounding box. The editor makes alpha PNGs from the light polygon (room polygon as fallback). `fx`/`fy` and `fx2`/`fy2` optionally move glow centers; radii use `rx`/`ry` and `rx2`/`ry2`. A shutter is a rectangle on the same coordinates, with the slats retracting as HA position increases from 0 (closed) to 100 (open).

### Entity mappings

| Field | Keys | Values |
| --- | --- | --- |
| `lights` | room ID | one `light.*` or `switch.*` |
| `shutters` | shutter ID | one `cover.*` per placed shutter |
| `devices` | room ID | up to 12 distinct `cover`, `climate`, `media_player`, `vacuum`, `lock`, `camera`, `sensor` or `binary_sensor` IDs |
| `scenes` | floor ID | up to 8 distinct `scene.*` or `script.*` entries in display order; strings or `{ "entity": "script.example", "name": "Example", "icon": "script" }` (name and icon optional) |
| `covers` | floor ID | existing single `cover.*` control, kept for compatibility |

Do not use both a placed shutter and a legacy cover for the same entity. Old packages with `scene.coverFloor` and `bindings.cover` still work. Unmapped entries may be left out. Never guess real entity IDs from labels or use a fixture ID on a live system. Check the actual HA entity registry and ask the homeowner about unresolved mappings. A viewer grant exposes the map, not additional device permissions. Unreadable bindings are omitted and HA handles control authorization. Sensors are read-only in the card; secondary devices use HA's own details dialog.

## Local validation and examples

The [synthetic scene](examples/synthetic-house.json) contains only fictional data. Generate a full example with images, masks and fixture mappings and validate it, all locally:

```sh
python -m pip install Pillow
python qa/write_synthetic_home.py /local/private-folder/example.home.json
python scripts/validate-home-package.py /local/private-folder/example.home.json
```

The CLI uses the same package checks as HA's authenticated save. JSON Schema covers the shape; the CLI also checks reference IDs, duplicate keys, bounds, polygons, decoded image bytes and total size. A valid file does not prove entity mappings or visual placement. Open it in the editor, preview it with fictional or local data, verify resolution and small-screen controls, then save only to the intended map. See [local setup](docs/ha-local.md) for the card configuration, import/export and viewer permissions.
