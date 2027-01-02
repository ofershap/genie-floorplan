# HACS installation

Genie FloorWish is included in the [HACS default catalog](https://github.com/hacs/default/pull/16463). No custom repository is required.

## Download the integration

1. Open HACS in Home Assistant.
2. Search for **Genie FloorWish** (type: **Integration**) and open its details.
3. Select **Download** and install the latest release.

Alternatively, add `https://github.com/ofershap/genie-floorplan` to HACS as a custom **Integration** repository and download it. To install without HACS, follow the [manual local setup guide](ha-local.md).

## Complete the HACS setup

1. Add the following top-level entry to `configuration.yaml` if it is not already present:

   ```yaml
   genie_floorplan:
   ```

2. Check the Home Assistant configuration, then restart Home Assistant to load the integration.
3. Register `/genie-floorplan/card.js` as a JavaScript Module in Dashboard Resources. One URL provides the reader and visual editor. If it is missing, verify the integration loaded before changing other resources.
4. Continue from step 3 of the [local setup guide](ha-local.md) to create a home and add the cards. Try a fictional home first. The two cards share a home ID. In v0.1.1, reading requires administrator access or a viewer grant for that map. Only administrators can edit a map or change its viewer list.

The earliest tested Home Assistant version is **2026.12.2**. The home lives under `genie_floorplan/homes/`, outside `custom_components/`; updating the integration does not replace it. Keep ordinary private HA backups. Only the generic card is static, not the saved home or any floor image.

## Maintainer release checks

- Verify the documentation and issue tracker point to this clean source repository. Confirm the rights and privacy gates for each release before publishing it.
- Run `python scripts/build-brand-icon.py`, `python src/make-card.py`, `python scripts/check-hacs-package.py`, and the isolated core and frontend tests in [verification](verification.md). The two generated copies of the card must match. The icon is geometric project artwork, not an official brand mark.
- Run the HACS and Hassfest actions without ignored checks, then publish a full GitHub release for HACS users.
- This package has been installed by copying exactly the intended integration directory into isolated HA and using its resource route. A separate HACS catalog download is not claimed until it has actually been tested.

[Integration layout and brand specs](https://contributors.home-assistant.io/marketplace/guides/integrations/) · [HACS metadata](https://contributors.home-assistant.io/marketplace/reference/hacs-json/)
