# Privacy and security

Keep any real home package outside Git, public storage and Home Assistant's `www` directory. Only the single generic JavaScript file at `/genie-floorplan/card.js` is registered as a static resource for this integration. No home storage directory is served. The local home package includes geometry, image data, masks and entity bindings, which may be sensitive even after removing text labels.

The reader and editor use the existing Home Assistant session. The server checks each `get_home` request: an administrator can view any map, while another active user must be explicitly selected on that map. Existing maps have no selected viewers by default. A denied response contains no image, geometry, bindings or viewer list. Only administrators can edit a map, list selectable users or change viewer permissions. Viewer IDs are kept with the private local package, never in the reader payload or the dashboard configuration.

For a permitted reader, the returned bindings respect Home Assistant's entity read permissions. Actual device commands are native Home Assistant calls from that session, with no privileged proxy. The editor re-encodes rasters locally, sends no commands from preview, and writes on the administrator's explicit save. Private file modes and atomic, revision-checked saves protect the local package. Access removal blocks new requests, not data already sent. These controls do not encrypt files or backups.

The fictional standalone demo uses a hash-pinned inline script and blocks network connections. It has no HA credentials, service endpoint, editor or external assets. The generic HA card intentionally communicates with its Home Assistant instance through the frontend's own authenticated connection; that is not telemetry.

Before release, use `scripts/audit-history.py` to inventory Git history and manually verify visuals, file provenance and remote release surfaces. The script only finds patterns and prints paths, not their matched content. Review branch tips, open and closed PRs, GitHub comments, release assets, packages and Pages separately. A working-tree cleanup does not remove references already present in older commits or PR diffs.

Use `scripts/export-release-source.py` to stage exact, allowlisted source files from a reviewed commit in a new local directory, without Git history. Check its manifest and rerun verification there. This creates no repository, license or publication. Any plan to make a repository or demo live is separate and needs final approval.
