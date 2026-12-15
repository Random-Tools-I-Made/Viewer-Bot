# Proxy Player

A free Windows app that puts **four real stream players** on one wall — every tile in its own
isolated mini-browser, every tile through its **own SOCKS5 proxy**, with live viewer count and
automatic proxy fallback.

> **Vibecoded with DeepSeek V4.1 Flash.** Free to use, free to share. **Please do not sell it.**

## Download

- **Latest release:** [Proxy Player 1.3.1](https://github.com/Random-Tools-I-Made/Viewer-Bot/releases/latest) (41.9 MB)
- **Direct zip:** [Proxy-Player-1.3.1.zip](docs/downloads/Proxy-Player-1.3.1.zip) (also stored in this repo)
- **Website:** https://random-tools-i-made.github.io/Viewer-Bot/

Extract the zip and run `Proxy Player.exe`. No installer and no separate .NET download — the
runtime is bundled. On a fresh PC the setup wizard checks for Microsoft Edge WebView2 and can
install it for you. The build is not code-signed, so Windows SmartScreen may ask you to confirm.

SHA-256 of `Proxy-Player-1.3.1.zip`:

```
0C187078E3BEE81FB63BB6CB852F70E6F07A0FDCD7BBAFB5ECC5F5D0671FB0B7
```

## What it does

- Four real embeds, each at the minimum size the platform requires for autoplay and view tracking.
- One SOCKS5 relay per tile, including authenticated proxies. No tile shares another tile's route.
- Proxies are verified against the platform's player, a real playback token, the HLS playlist and the
  first video segment, then ranked by measured speed and latency.
- A tile that stalls, errors or crashes is replaced with the next verified spare. An empty spare
  queue triggers a fresh background batch.
- Each wall slot keeps a persistent WebView2 profile, so platform cookies and manual logins survive
  proxy changes.
- Live footer count follows real playback, plus the channel's current viewer count.

The default channel box starts with `a3cdq`. If that channel is offline, the app says so and stops
before scanning proxies.

## Bugs and suggestions

- **Discord:** DM `.a3cdq`
- **GitHub:** [open an issue](https://github.com/Random-Tools-I-Made/Viewer-Bot/issues)

Please include your Windows version, the channel, what you clicked and what happened. Never send
proxy passwords or platform tokens.

## Free, not for sale

Proxy Player is a fan-made hobby project. Download it, use it, send the zip to friends. Do not sell
it, put it behind a paywall, rebrand it, or present it as an official product of any streaming platform. Provided
as-is, with no warranty. Not affiliated with any streaming platform. See [LICENSE.md](LICENSE.md).

## This repository

- `docs/` — the GitHub Pages site (plain HTML/CSS/JS, no build step) and the download package.
- `.github/workflows/pages.yml` — deploys `docs/` to GitHub Pages on every push to `main`.
