# Wall tablet setup

## Start from the card

1. Put a Genie Floorplan reader on a dedicated Home Assistant dashboard. Use a **Panel** view with this one card so Home Assistant allocates the full view width. Leave the reader's existing `home` setting and the card resource URL as they are.
2. On the tablet, sign into Home Assistant as the intended user. In Genie, open **More → Display settings → Wall tablet mode**. No YAML is required to change Genie display preferences.
3. The top and bottom toolbars hide after **10 seconds** in Wall tablet mode by default. You can turn hiding off or change the delay. Tap a blank part of the card to show the bars. A device responds to its first tap even when the bars are hidden. Open panels and active inputs keep the bars available.
4. Keep the translucent floor switcher visible or turn it off. Marker size only changes the circle and icon, not their positions or 44 × 44 px targets. The opacity setting changes the bar background, not the words and icons.

The entire source image fits without stretching or cropping. Screen and image proportions differ, so empty space at the sides or ends can be normal. In Wall tablet mode, Genie fills the width Home Assistant gives it and measures the height available below the card's actual position, using the visual viewport and the rendered container. It does not subtract an assumed Home Assistant header height. Other cards and sidebars still take their own space. On a layout with a fixed inner viewport, a dashboard designer can optionally define `--genie-wall-height` on the card container; most panel views do not need it.

## Full screen, Safari and Companion

Use the expand icon in the top toolbar or the same action in Display settings. If the web browser permits element fullscreen, this enters native fullscreen. The icon exits it; on a keyboard, Escape does too. Browser exits update the card. If the browser or embedder declines fullscreen, Genie uses an **expanded view inside the window** instead, with its own exit. The latter cannot hide browser chrome, native bars or anything outside the web view. Opening a Home Assistant native device panel exits the expanded Genie view so the host's panel is reachable.

[Fullscreen requests](https://developer.mozilla.org/en-US/docs/Web/API/Element/requestFullscreen) require a user gesture and can be blocked by the embedder. Apple's [WKWebView documentation](https://developer.apple.com/videos/play/wwdc2022/10049/) describes element fullscreen as a feature the host app enables. Do not assume desktop Safari behavior on iPadOS or in the Home Assistant Companion app. Check the actual label and behavior on that device. WebKit browser tests do not replace testing on physical iPads or Companion builds. Rotate the physical tablet before mounting it and check the controls around the edges.

Genie stores only the display preferences in the current browser profile, separately for each Home Assistant user and map. It stores no floor images, layout, device details, permissions or credentials. Preferences are not synced across devices. If local storage is blocked, settings last only for the current visit. Native fullscreen cannot automatically resume on page load because it needs a tap.

## Optional: Kiosk Mode for a regular user

[Install Kiosk Mode](https://github.com/NemesisRE/kiosk-mode) only if you also want to hide Home Assistant's own header or sidebar. The plugin is optional; Genie neither depends on it nor changes Home Assistant's menus.

- For Home Assistant versions with Marketplace, follow the plugin's **Installation through Marketplace** instructions. On versions that use HACS, find **Kiosk Mode** in HACS and install it as a dashboard plugin. Follow the upstream instructions for loading the module if it was not registered automatically. The upstream manual resource examples are `/local/community/kiosk-mode/kiosk-mode.js` for Marketplace and `/hacsfiles/kiosk-mode/kiosk-mode.js` for HACS; use the resource path that your installation actually registers.
- In the dedicated dashboard's raw configuration, add the following at the top level alongside `views`. This example hides the header and sidebar only for non-admins. In many installations, leaving the admin view unmodified makes maintenance easier.

```yaml
kiosk_mode:
  non_admin_settings:
    hide_header: true
    hide_sidebar: true
```

Open the dedicated dashboard as the regular user. Use `?disable_km` on the dashboard URL to temporarily recover the normal chrome unless the plugin has been explicitly configured to ignore that query parameter. Settings for individual users or mobile may override `non_admin_settings`; see the plugin documentation.

Kiosk Mode is presentation, not security. Give the regular user access only to the map and devices they should control, using [Genie viewer access](ha-local.md#choose-who-can-view-each-map) and Home Assistant's own permissions. The example does not grant or change either.

## Recovering from connectivity failures

The reader retries transient home-loading failures with a bounded delay and checks the existing Home Assistant WebSocket heartbeat while visible. During a temporary disconnect on the same authenticated connection it retains the previous map in memory, marks it offline and disables device control. Reconnection revalidates access before restoring control. A denied or unavailable home is not retried until the connection changes or reconnects.

In Wall tablet mode only, if recovery has failed for at least 30 seconds while the browser still reports a network connection, the card shows a notice with a **Reload page** button. Nothing reloads until someone presses that button; the card never reloads the page by itself, so other cards and open dialogs on the dashboard are left alone. The notice clears as soon as the card recovers. Recovery events, including the offered and pressed reload, are recorded in the local diagnostic journal. This cannot recover a suspended or terminated iOS web view.

For iPad kiosks, use the Companion app's own [Kiosk mode](https://companion.home-assistant.io/docs/integrations/ios-kiosk-mode/) with Keep screen on and Auto reload (start with five minutes). Select the Genie dashboard, and disable a blank screensaver if the floorplan should remain visible. The native kiosk also accepts `kiosk_reload` from Home Assistant while the app is in the foreground and remote kiosk commands are enabled. Verify support on your actual iPad and app version; the browser watchdog is not a substitute for native recovery.
