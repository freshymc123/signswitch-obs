# SignSwitch for OBS

SignSwitch is an OBS Studio plugin for Windows that brings each Zoom meeting
participant into OBS as their own video source, so you can switch between them
with scenes and hotkeys instead of capturing the Zoom window.

It joins the meeting through Zoom's official Meeting SDK, so participants use
Zoom as normal. Website and installer: <https://signswitch.signreachapp.cc/>.

**SignSwitch is a modified version of [Feeds](https://github.com/LetsDoVideo/feeds)
by Let's Do Video**, based on Feeds 1.8.2 (upstream commit `398c7f6`). It is
licensed under GPL-2.0, the same as Feeds; see [LICENSE](LICENSE). It is not
affiliated with, endorsed by or supported by Let's Do Video, so please do not
contact them about SignSwitch. The original README is kept as
[README-upstream-feeds.md](README-upstream-feeds.md).

## Requirements

- Windows 10 or later, 64-bit
- OBS Studio 32 or later
- A Zoom account. The meeting host must approve the "Request to livestream"
  prompt, which Zoom says needs the host on a paid plan.

## What is different from Feeds

| Area | Change |
|---|---|
| Zoom app | Built with SignSwitch's own Zoom app Client ID (`FEEDS_ZOOM_CLIENT_ID`), not the Feeds one |
| Sign-in | Uses SignSwitch's own small relay ([relay/](relay/)), not the Feeds servers |
| Tiers | No entitlement lookup or paid tiers. The Zoom access token is only ever sent to Zoom |
| Removed | Upgrade prompts, trial offers, the Streamer Bundle offer, ISO recording, the chat dock and readers, lower thirds and the update check |
| Added | Scene hotkeys, a window chooser for JW Library, and joining the Zoom meeting already running on the PC |
| Name | Shown as "SignSwitch" in OBS, to meeting participants and in the installer |
| Build | Windows only, built by GitHub Actions |

Internal names (the `feeds` module, source type ids, pipe names) are unchanged,
so **do not install SignSwitch alongside Feeds**: the installer replaces it.

## Repository layout

| Path | What it is |
|---|---|
| `src/` | The OBS plugin (`signswitch.dll`) |
| `engine/` | `SignSwitchEngine.exe`, the separate process that runs the Zoom Meeting SDK |
| `common/` | Code and settings shared by both, including the relay host name |
| `installer/` | NSIS installer script |
| `relay/` | Cloudflare Worker for the OAuth sign-in handoff, plus the privacy, terms and support pages |
| `site/` | Cloudflare Pages site with the installer download |
| `store-submission/` | Material for the Zoom App Marketplace listing |
| `zoom-sdk/` | Where your copy of Zoom's Meeting SDK goes. Not included; see [zoom-sdk/README.md](zoom-sdk/README.md) |
| `PROTOCOL.md` | The pipe protocol between the plugin and the engine |

## Building

You need Zoom's Windows Meeting SDK, which is proprietary and is **not** in
this repository. Download it and place it as described in
[zoom-sdk/README.md](zoom-sdk/README.md).

### Locally

With Visual Studio 2026 (v145 toolset), CMake and Qt 6.5.3 (msvc2019_64):

```
cmake -B build -G "Visual Studio 18 2026" -A x64 -DFEEDS_ZOOM_CLIENT_ID=<your public client ID>
cmake --build build --config Release
ctest --test-dir build --build-config Release
```

`.github/workflows/push.yaml` shows the full sequence, including how the
installer is assembled.

### In GitHub Actions

The "Build SignSwitch (Windows)" workflow runs on pushes to `main`, on pull
requests and by hand. It uses these repository secrets:

| Secret | What it is |
|---|---|
| `FEEDS_ZOOM_CLIENT_ID` | Your Zoom app's Public client ID. Without it the build uses a placeholder and cannot sign in |
| `ZOOM_SDK_REPO` | `owner/name` of a **private** repository holding the Zoom SDK's `bin/`, `h/` and `lib/` folders at its root |
| `ZOOM_SDK_TOKEN` | A token with read access to that repository |

Without the two SDK secrets, for example on pull requests from forks, the
workflow skips the Windows build with a notice. The installer appears as the
`SignSwitch-Setup` artifact on the workflow run.

## Running your own build

A build signs in through a Zoom app and a relay, both of which you need your
own of:

1. **Zoom app.** Create a General app, user-managed, in the Zoom account that
   will host the meetings:

   | Setting | Value |
   |---|---|
   | Use public client OAuth | On. Use the **Public client ID** it shows as `FEEDS_ZOOM_CLIENT_ID`; the sign-in sends no client secret |
   | OAuth redirect URL, PKCE OAuth redirect URL, OAuth allow list | `https://<your relay host>/loginsuccess` |
   | Embed, Meeting SDK | On. "Meeting bot or AI notetaker" off |
   | Scopes | `user:read:user`, `user:read:zak`, `meeting:write:meeting` |

   An unpublished Zoom app can only join meetings hosted by the Zoom account
   that created it.

2. **Relay.** Deploy `relay/` to your own Cloudflare account with
   `npm install && npm run deploy` inside `relay/`. It has two routes:
   `GET /loginsuccess?code=…&state=…`, where Zoom sends the browser after
   sign-in, and `GET /authresult?state=…`, which the engine polls. It keeps the
   one-time code for at most five minutes, and the code is useless without the
   PKCE verifier that never leaves the engine. Then set `FEEDS_BACKEND_HOST`
   in `common/feeds-backend.h` to your relay's host name.

   `relay/src/pages.js` holds the published privacy policy, terms and contact
   details for SignSwitch. Replace them with your own before publishing a
   build under your name.

Zoom retires old Meeting SDK versions every quarter, so builds need rebuilding
against a newer SDK a few times a year.

## Contributing

Contributions are welcome. See [CONTRIBUTING.md](CONTRIBUTING.md), and
[SECURITY.md](SECURITY.md) for reporting security problems.

## Licence

SignSwitch is free software under the GNU General Public License, version 2;
see [LICENSE](LICENSE). Zoom's Meeting SDK is Zoom's and is not covered by
that licence. Icons in `data/icons/` are from Tabler Icons under the MIT
licence; see `data/icons/LICENSE.tabler.txt`.
