# Release checklist (no deployment configured)

1. Review [privacy and security](privacy.md), including the exact repository and history intended for exposure, and receive the owner's explicit go-ahead before changing repo visibility or enabling Pages. GitHub Pages access is a separate side effect. Neither is configured by this branch.
2. Prefer an allowlisted clean source snapshot if history contains legacy references that should not be shared. Do not use a force-push or delete protected records without separate approval. Confirm licensing and redistribution rights for all history, code and assets. The proposed project-code license is MIT, pending this review. The card does not bundle third-party JavaScript. HA, Pillow, Playwright and Chromium are integration/build/test dependencies, not a blanket license for bundled media.
3. Generate an isolated Pages artifact with `python scripts/build-pages-artifact.py /path/to/new-output`. Publish only that reviewed artifact, never the repo root, a private package, or an arbitrary folder.
4. Before a live link is added to the readmes, open it signed out and verify it displays the fictional example, that no secrets or private geometry are present, and that the page makes no unexpected requests.
5. HACS comes separately. Do not publish a release or submit to its default catalog as part of this step.
