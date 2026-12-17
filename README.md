# dsh-sidebar-pin-persist

[中文文档](README.zh.md)

A [DeepSeek Harness (DSH)](https://github.com/deepseek-ai/deepseek-harness) plugin that makes left-sidebar panel **unpin choices survive page refreshes**.

Stock DSH keeps sidebar pin choices in memory only: unpin a panel, refresh the page, and every panel comes back. This plugin mirrors the sidebar's own pin state to `localStorage` and replays it on load, so your layout stays the way you left it.

## Features

- **Persistent unpin/pin** — both the hover unpin button on a sidebar row and the More menu work exactly as usual; every choice is remembered.
- **Zero UI replacement** — no official component is shadowed, wrapped, or re-rendered. The stock sidebar renders everything, so upstream UI updates are fully inherited.
- **Safe fallback** — if a future DSH version changes the sidebar's injected contract, the plugin stands down and stock behavior remains; it never breaks the sidebar.
- **No source patches** — installed as a regular DSH bundle through the plugin system; your DSH checkout stays untouched.

## How it works

The plugin registers no UI. On load it:

1. Reads the official sidebar slot registration and its injected face (`entryPins` observable + `setPinned` action — both public slot-contract fields).
2. Replays the saved unpinned-id list through the sidebar's own `setPinned(id, false)`, so nav rows, hover buttons, and the More menu all stay consistent.
3. Subscribes to the pin list and mirrors every change to `localStorage` under the key `dsh.sidebar-pin-persist.v1`.

## Requirements

- DSH `>= 0.3.0-rc.2` (declared via `engines.dsh`; the plugin is checked against the running version at install time).

## Install

Not published to npm yet. Install from a local checkout:

```bash
git clone https://github.com/blackCatYoung/dsh-sidebar-pin-persist.git
```

Then in DSH: **Plugins → Add plugin**, and select the cloned directory. Alternatively, ask your agent to install it with the plugin manager (`install_bundle` with the directory path).

## Uninstall / disable

Toggle the plugin off in **Plugins** to return to the stock in-memory behavior instantly, or uninstall it there. Saved choices remain in `localStorage` (harmless); delete the `dsh.sidebar-pin-persist.v1` key if you want them gone.

## Limitations

- Choices are stored per browser profile (`localStorage`); they do not sync across machines or browsers.
- The plugin follows the sidebar's public injected contract. If that contract changes in a future DSH release, persistence quietly disables itself until the plugin is updated.

## License

MIT