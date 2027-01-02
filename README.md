# Genie FloorWish

[עברית](README.he.md) · [Live demo](https://ofershap.github.io/genie-floorplan/) · [Set up in Home Assistant](docs/ha-local.md) · [HACS installation](docs/hacs-install.md) · [Wall tablet setup](docs/wall-tablet.md)

**An interactive 3D floor plan dashboard for Home Assistant.** Tap a light and watch the room brighten. Drag a shutter to 38% and see the target while it moves. Switch floors without leaving the map. Try it on a phone or wall tablet in English or Hebrew.

Start with a floor plan and room photos. An AI agent can help create the artwork. Place controls in the visual editor and run the dashboard locally in Home Assistant.

[![Build your home with AI](https://img.shields.io/badge/Build%20your%20home%20with%20AI-Setup%20guide-137C73?style=for-the-badge)](AI-SETUP.md)

[![HACS default catalog](https://img.shields.io/badge/HACS-Default-41BDF5.svg)](docs/hacs-install.md) [![Home Assistant 2026.12.2+](https://img.shields.io/badge/Home%20Assistant-2026.12.2%2B-41BDF5)](https://www.home-assistant.io/) [![MIT license](https://img.shields.io/badge/license-MIT-green)](LICENSE)
[![HACS validation](https://github.com/ofershap/genie-floorplan/actions/workflows/hacs.yml/badge.svg?branch=main)](https://github.com/ofershap/genie-floorplan/actions/workflows/hacs.yml) [![Hassfest validation](https://github.com/ofershap/genie-floorplan/actions/workflows/hassfest.yml/badge.svg?branch=main)](https://github.com/ofershap/genie-floorplan/actions/workflows/hassfest.yml)

[![Genie FloorWish demo with room lighting and shutter controls on a Home Assistant floor plan](docs/screens/release-hero.png)](https://ofershap.github.io/genie-floorplan/)

## Quick start

1. **Try it.** Open the [live demo](https://ofershap.github.io/genie-floorplan/) to use the fictional map without installing anything.
2. **Install it.** In HACS, search for **Genie FloorWish** and download the integration, or [install it manually](docs/ha-local.md). Use Home Assistant 2026.12.2 or later. Add `genie_floorplan:` to `configuration.yaml` if it is not already present, check the configuration, and restart Home Assistant.
3. **Add your cards.** Register `/genie-floorplan/card.js` as a JavaScript Module in Dashboard Resources, then [add the reader and editor](docs/ha-local.md#visual-editor) with the same `home` ID. Start with the fictional example.

## Watch: edit your first floor

Start with an empty map and build a working dashboard in about a minute. English narration and interface. [Watch with Hebrew narration](README.he.md).

https://github.com/user-attachments/assets/584ab8f2-7523-4e9a-a0a9-dba14e5f279d

## Try the demo

Open the [live demo](https://ofershap.github.io/genie-floorplan/) or download [the standalone demo](handoff/wall-tablet-preview.html). The house is fictional. Change floors, switch lights, adjust brightness and color, and try floor scenes without installing Home Assistant. Try Full screen or Wall tablet mode from the display settings. Only display preferences are saved in this browser. No data leaves the demo, and controls cannot operate real devices.

![Short recording of changing floors and lighting in the offline example](docs/screens/release-walkthrough.gif)

## Why it feels different

- **The house is the interface.** Touch the room on the plan instead of hunting for an entity name in a list.
- **Lighting has a place.** Room-shaped masks light the area around each fixture, so the map shows what changed without reading a row of states.
- **Wall tablet mode.** Keep the full map in view, hide the toolbars between taps, and use the floating floor selector. [Set it up](docs/wall-tablet.md).
- **Floors stay together.** A numbered rail moves between entry, upper and lower floors while the same controls stay in reach.
- **The editor is visual.** Upload floor art, trace rooms and light areas, place markers, bind Home Assistant entities, preview, then save locally.
- **Test or clean up markers.** Simulation sends no commands. Live test is off by default and can control linked devices through Home Assistant; use the orange exit or Escape to leave. In editing, warning badges and the unassigned-only filter find missing links. Trash or Delete/Backspace removes a selected marker from the map draft, not from Home Assistant, and supports undo and redo. The Devices list also has a separate test button for checking a device before placing it. The neutral shadows use the strongest mask at each point, so overlaps do not get darker.
- **Real Home Assistant control.** The reader controls lights, covers and floor scenes directly. Climate, media, vacuums, cameras and locks open Home Assistant's native controls.
- **English and Hebrew are first-class.** Strings, layout, keyboard direction and accessible labels switch together, including RTL.
- **Choose who sees each map.** In v0.1.1, administrators can grant map access to selected Home Assistant users without granting extra device control. [Set viewer permissions](docs/ha-local.md#choose-who-can-view-each-map).
- **Local by design.** Private floor art and entity bindings belong behind Home Assistant authentication, not in public `www` storage or dashboard YAML.

## Install

### HACS default store

Open HACS in Home Assistant, search for **Genie FloorWish** (type: **Integration**), and select **Download**. The project is included in the HACS default catalog; no custom repository is required.

### HACS custom repository (optional)

If you prefer to add the repository manually, add `https://github.com/ofershap/genie-floorplan` to HACS as a custom **Integration** repository, then download it.

### Complete the HACS setup

After downloading via either HACS method, add this to `configuration.yaml` if it is not already present:

```yaml
genie_floorplan:
```

Check the configuration, restart Home Assistant, and register `/genie-floorplan/card.js` as a JavaScript Module in Dashboard Resources. Follow the [HACS installation guide](docs/hacs-install.md) to finish setting up your home.

### Manual setup

Follow [the local setup guide](docs/ha-local.md). Start with the fictional package on a separate Home Assistant instance before using private floor art.

## What it is not

- It is not a 3D modeling tool or a real-time 3D engine. It uses pre-rendered 3D-style floor images with interactive room masks.
- It is not a cloud dashboard. There is no account, telemetry service or external control path; Home Assistant remains the control system.
- It does not ask you to publish your home. The public demo and screenshots use a fictional house.

## Build and contribute

- [Configuration example](examples/synthetic-house.json) and [binding examples](docs/ha-local.md#home-package)
- [Preparing renderings, with or without AI](docs/rendering.md)
- [Architecture](docs/architecture.md), [privacy boundary](docs/privacy.md), and [verification](docs/verification.md)
- [Roadmap](docs/roadmap.md), [contributing](CONTRIBUTING.md), and [release checklist](docs/release-checklist.md)

Created by [Ofer Shapira](https://github.com/ofershap), inspired by his own smart home experience with [Ginnie](https://ginnie.co.il/?utm_source=genie-floorplan), and built for the [Home Assistant](https://www.home-assistant.io/) community. Independent project; not officially affiliated with or endorsed by Ginnie or Home Assistant. [Ofer's website](https://ofershapira.com/) · [HACS](https://www.hacs.xyz/)

Built your own? Share the demo with a fellow Home Assistant user or [suggest an improvement](https://github.com/ofershap/genie-floorplan/issues) using a fictional floor plan. Keep real layouts and device details private.

[![Made by ofershap](https://gitshow.dev/api/card/ofershap)](https://gitshow.dev/ofershap)

## License

[MIT for the code and documentation](LICENSE). The fictional demo media is [covered separately](NOTICE.md).
