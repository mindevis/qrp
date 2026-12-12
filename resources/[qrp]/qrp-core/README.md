# QRP Core

`qrp-core` is the core resource for the QRP roleplay server on FiveM. It is the place for the server's shared roleplay systems. The manifest targets GTA V (`fx_version` cerulean, `game` gta5), version 1.0.0, author mindevis.

The resource ships the shared QRP theme and a manifest. The systems below are the planned scope of this resource.

## Features

Planned:

- Characters — create and load a player character
- Economy — money, accounts, and payments
- Chat — roleplay chat for the server
- Admin commands — staff tools for the QRP server

## Theme

`nui/theme.css` is the source of the QRP palette and controls. Other modules load it instead of copying colors or control styles.

```html
<link rel="stylesheet" href="https://cfx-nui-qrp-core/nui/theme.css" />
```

Wrap the page in `class="qrp"`. Tokens such as `--qrp-accent`, `--qrp-bg-void`, `--pad`, and `--ctrl-h` are on `:root`. Controls use `qrp-btn`, `qrp-field`, `qrp-check`, `qrp-card`, and `qrp-status`.

Start `qrp-core` before the module. In the module manifest:

```lua
dependency 'qrp-core'
```

## Installation

The txAdmin recipe copies this folder to `resources/[qrp]/qrp-core`. Start it from `server.cfg` with the rest of that folder:

```
ensure [qrp]
```

`ensure [qrp]` starts every resource inside `resources/[qrp]`, including `qrp-core`.

## Dependencies

None. `fxmanifest.lua` does not declare any dependencies.

## License

No license is set for this resource yet.
