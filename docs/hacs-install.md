# HACS installation

Add `https://github.com/ofershap/genie-floorplan` to HACS as a custom **Integration** repository, or use the default catalog if it is accepted. Install the latest reviewed release, then follow the local setup:

1. Add `genie_floorplan:` to `configuration.yaml`, check the configuration, and restart Home Assistant.
2. Register `/genie-floorplan/card.js` as a JavaScript Module in Dashboard Resources. One URL provides the reader and visual editor. If it is missing, verify the integration loaded before changing other resources.
3. Follow [local setup](ha-local.md) and try a fictional home first. The two cards share a home ID. In v0.1.1, reading requires administrator access or a viewer grant for that map. Only administrators can edit a map or change its viewer list.

The earliest tested Home Assistant version is **2026.12.2**. The home lives under `genie_floorplan/homes/`, outside `custom_components/`; updating the integration does not replace it. Keep ordinary private HA backups. Only the generic card is static, not the saved home or any floor image.

## Maintainer release checks

- Verify the documentation and issue tracker point to this clean source repository. Confirm the rights and privacy gates for each release before publishing it or submitting a listing.
- Run `python scripts/build-brand-icon.py`, `python src/make-card.py`, `python scripts/check-hacs-package.py`, and the isolated core and frontend tests in [verification](verification.md). The two generated copies of the card must match. The icon is geometric project artwork, not an official brand mark.
- Run the HACS and Hassfest actions without ignored checks, then create the full GitHub release required for the catalog submission.
- This package has been installed by copying exactly the intended integration directory into isolated HA and using its resource route. A separate HACS catalog download is not claimed until it has actually been tested.

[Integration layout and brand specs](https://contributors.home-assistant.io/marketplace/guides/integrations/) · [HACS metadata](https://contributors.home-assistant.io/marketplace/reference/hacs-json/)
