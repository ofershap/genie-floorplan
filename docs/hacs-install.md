# HACS installation preparation

This is a prepared integration package, not a live HACS listing. The source is available, but no GitHub release has been published. Wait for a reviewed release before adding it as a custom repository.

Once a reviewed public release exists, add the approved release repository as a HACS **Integration** (not Dashboard) or find it in the catalog if it is later listed. Install the integration version, then follow the local setup:

1. Add `genie_floorplan:` to `configuration.yaml`, check the configuration, and restart Home Assistant.
2. Register `/genie-floorplan/card.js` as a JavaScript Module in Dashboard Resources. One URL provides the reader and visual editor. If it is missing, verify the integration loaded before changing other resources.
3. Follow [local setup](ha-local.md) and try a fictional home first. The two cards share a home ID. You still need administrator permission to view or edit the local package.

The earliest tested Home Assistant version is **2026.12.2**. The home lives under `genie_floorplan/homes/`, outside `custom_components/`; updating the integration does not replace it. Keep ordinary private HA backups. Only the generic card is static, not the saved home or any floor image.

## Maintainer checks before a public release

- Verify the documentation and issue tracker point to this clean source repository. Confirm the rights and privacy gates for each release before publishing it or submitting a listing.
- Run `python scripts/build-brand-icon.py`, `python src/make-card.py`, `python scripts/check-hacs-package.py`, and the isolated core and frontend tests in [verification](verification.md). The two generated copies of the card must match. The icon is geometric project artwork, not an official brand mark.
- Do not set the HACS release or catalog live as a side effect of running these checks. This package has not yet been installed by an actual HACS catalog download. It has been installed by copying exactly the intended integration directory into isolated HA and using its resource route.

[Integration layout and brand specs](https://contributors.home-assistant.io/marketplace/guides/integrations/) · [HACS metadata](https://contributors.home-assistant.io/marketplace/reference/hacs-json/)
