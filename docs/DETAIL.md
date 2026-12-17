# Sidebar pin persistence

DSH keeps left-sidebar panel pin choices in memory only, so a page refresh
restores every panel. This plugin mirrors the sidebar's own pin state to
localStorage and replays it on load:

- Unpin or re-pin a panel anywhere in the sidebar (hover button or More
  menu); the official in-memory list is mirrored to `localStorage` under
  `dsh.sidebar-pin-persist.v1`.
- After a refresh the saved list is replayed through the sidebar's own
  pin action, so nav rows, hover buttons, and the More menu stay consistent.
- No UI is replaced: the official sidebar renders everything, so upstream
  changes are fully inherited. If the sidebar's injected shape ever changes,
  the plugin stands down and the stock behavior remains.

Limitations:

- Choices are per browser profile (localStorage), not synced across machines.
- Disable or uninstall the plugin to return to the default behavior.
