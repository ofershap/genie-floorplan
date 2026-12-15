# Privacy and security

Keep any real home package outside Git, public storage and Home Assistant's `www` directory. Only the single generic JavaScript file at `/genie-floorplan/card.js` is registered as a static resource for this integration. No home storage directory is served. The local home package includes geometry, image data, masks and entity bindings, which may be sensitive even after removing text labels.

The reader and editor use the existing HA session. The server checks administrator status before reading or writing a package. The editor re-encodes uploaded rasters locally, sends no device actions from preview, and writes only on Save. Size and content checks, a private file mode and atomic, revision-checked saves protect the local package. These controls do not encrypt files or backups, revoke copies already received by an administrator, or grant household sharing.

The fictional standalone demo uses a hash-pinned inline script and blocks network connections. It has no HA credentials, service endpoint, editor or external assets. The generic HA card intentionally communicates with its Home Assistant instance through the frontend's own authenticated connection; that is not telemetry.

Before release, use `scripts/audit-history.py` to inventory Git history and manually verify visuals, file provenance and remote release surfaces. The script only finds patterns and prints paths, not their matched content. Review branch tips, open and closed PRs, GitHub comments, release assets, packages and Pages separately. A working-tree cleanup does not remove references already present in older commits or PR diffs.

Use `scripts/export-release-source.py` to stage exact, allowlisted source files from a reviewed commit in a new local directory, without Git history. Check its manifest and rerun verification there. This creates no repository, license or publication. Any plan to make a repository or demo live is separate and needs final approval.
