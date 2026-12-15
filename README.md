# Genie Floorplan

[עברית](README.he.md) · [Try the offline demo](handoff/current-preview.html) · [Set up in Home Assistant](docs/ha-local.md) · [HACS preparation](docs/hacs-install.md)

Genie Floorplan makes a floor image into a Home Assistant dashboard. Draw rooms, place light markers, and choose the Home Assistant entities you want to control. Lights change where they are on the map, and the numbered rail switches floors. The editor and the dashboard both support English and Hebrew.

![Genie Floorplan with six lights in a fictional entry floor](docs/screens/release-hero.png)

**Source preview.** The source is available here. The hosted demo and HACS listing are not live. All examples are fictional.

## Try it without Home Assistant

Download [the standalone demo](handoff/current-preview.html) and open the downloaded file in a browser. It runs offline. Change floors, switch lights, adjust brightness and color, and try the floor scenes. Nothing is saved or sent from the browser. The controls cannot operate real devices.

![Short recording of changing floors and lighting in the offline example](docs/screens/release-walkthrough.gif)

## Set up a test home

1. Install the local integration and the generic JavaScript resource by following [the setup guide](docs/ha-local.md). Start with the fictional package on a separate HA instance.
2. Add an editor card and a reader card with the same `home` ID. In the editor, choose a floor image, draw the room and light polygons, move the marker and choose an entity.
3. Preview before saving. Preview controls simulate; only the reader sends authorized commands. Save locally and reopen the reader.

The reader supports lights, covers, floor scenes, and sensor readings. It opens Home Assistant's own controls for climate, media, vacuums, cameras and locks. There is no fixed floor count; practical capacity depends on the combined image size. Images, masks and an entity list never belong in `www`, public storage or Lovelace YAML. The local package is returned to HA administrators through the authenticated session.

## Build and contribute

- [Configuration example](examples/synthetic-house.json) and [binding examples](docs/ha-local.md#home-package)
- [Preparing renderings, with or without AI](docs/rendering.md)
- [Architecture](docs/architecture.md) and [verification](docs/verification.md)
- [Roadmap](docs/roadmap.md), [contributing](CONTRIBUTING.md), and [release checklist](docs/release-checklist.md)

Created by [Ofer Shapira](https://github.com/ofershap), inspired by his own smart home experience with [Ginnie](https://ginnie.co.il/?utm_source=chatgpt.com), and built for the [Home Assistant](https://www.home-assistant.io/) community. Independent project; not officially affiliated with or endorsed by Ginnie or Home Assistant. [Ofer's website](https://ofershapira.com/) · [HACS](https://www.hacs.xyz/)

## License

[MIT for the code and documentation](LICENSE). The fictional demo media is [covered separately](NOTICE.md).
