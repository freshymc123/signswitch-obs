# SignSwitch: Zoom Marketplace submission

Everything typed or uploaded for the Zoom review, in one place. Nothing here is
submitted until the publisher says so.

Zoom app: General app, user-managed, in the publisher's Zoom account.
Build flow: <https://marketplace.zoom.us/develop/applications/KFhXNEdsSPqgpRtFQ0XAuQ/information?mode=prod>

## Status

| Section | State |
|---|---|
| Basic information: production sign-in addresses, public client OAuth | Saved in Zoom |
| Basic information: developer contact | Saved in Zoom |
| Embed: Meeting SDK | On |
| Scopes and scope description | Saved in Zoom |
| App listing: name, company, descriptions, category, add method | Saved in Zoom |
| App listing: icon, gallery images | Icon drawn; screenshots needed from the PC; uploads pending |
| App listing: links | Published and saved in Zoom (approved by the publisher, 22 November 2026) |
| App listing: EU and discoverability | Saved in Zoom: opted out of the EU, unlisted |
| Technical design: technology stack | Saved in Zoom |
| Technical design: diagram, development questions, security tab | Pending |
| Production build tested by the publisher | Not yet |

Zoom's own count of what is still required before it will accept a submission
(22 November 2026): App information 3, Technical design 2.

The production build is compiled with the production Public client ID. The
development build uses the development one; the two are not interchangeable.

Code scanning: Semgrep scanned 52 files with no findings. Cppcheck reported 7:
five old-style C casts, one pointer-cast portability note, and one place it
could not parse a Qt macro. None is a security defect; none has been changed.

## App listing

**App name:** SignSwitch

**Company name:** Navin Singh

**Short description** (150 characters at most):

> Bring each Zoom meeting participant into OBS Studio as a separate video source, and switch between them with OBS scenes and hotkeys.

**Long description** (2,000 characters at most):

> SignSwitch is a plugin for OBS Studio on Windows. It joins your Zoom meeting as you and gives OBS a separate video source for each participant you choose, so you can build scenes around individual people and switch between them with OBS's own hotkeys.
>
> It is made for productions where the audience watches a stream, a recording or a room screen, and an operator decides who is on screen: a presenter and a sign-language interpreter, a panel, or a host and guests.
>
> What it does
> - One OBS source per chosen participant, at up to 1080p where the meeting provides it.
> - Sources follow a participant by display name, and reconnect if they leave and rejoin.
> - A source that follows the active speaker, and a source for screen shares.
> - A dock in OBS for signing in, joining or starting a meeting, and assigning participants.
>
> How it handles your meeting
> - Video and audio go from Zoom to OBS on your own computer. The plugin does not send them anywhere else.
> - Sign-in uses OAuth with PKCE. Your Zoom tokens are stored in Windows Credential Manager on your PC and are sent only to Zoom.
> - The meeting host must allow the request before any video is received, and Zoom shows participants that it is in use.
>
> Requirements: Windows 10 or 11 (64-bit), OBS Studio 32 or later, and a Zoom account.
>
> SignSwitch is free software, licensed under GPL-2.0, and is not affiliated with or supported by Zoom or the OBS Project.

**Adding your app:** From Marketplace.

**Listed on other marketplaces:** No.

**Category:** Broadcasting & Streaming.

**Discoverability:** Unlisted. **EU:** opted out.

**Links** (live once the pages are approved and published):

| Field | Address |
|---|---|
| Privacy policy | `https://signswitch.signreachapp.cc/privacy` |
| Terms of use | `https://signswitch.signreachapp.cc/terms` |
| Support | `https://signswitch.signreachapp.cc/support` |
| Documentation | `https://signswitch.signreachapp.cc/docs` |

The public page, installer download, sign-in relay and all four pages are at
`https://signswitch.signreachapp.cc/`, a domain the publisher owns. OAuth redirect
URL (both modes): `https://signswitch.signreachapp.cc/loginsuccess`.

Release notes and the Windows download link entered on the Publish page on
6 December 2026: `https://signswitch.signreachapp.cc/download/SignSwitch-Setup-1.8.2.exe`.

## Scope description (as entered)

> user:read:user - reads the signed-in user's display name and personal meeting ID so the plugin can show who is signed in. Held in memory on the user's own PC only; never sent to or stored on the publisher's servers. user:read:zak - obtains a short-lived Zoom Access Key so the Meeting SDK can join or start a meeting as the signed-in user. Used immediately on the user's PC and not stored. meeting:write:meeting - creates an instant meeting only when the user chooses to start a new meeting from the plugin. The meeting number returned is used to start that meeting and is not stored. OAuth access and refresh tokens are stored only in Windows Credential Manager on the user's own PC, which Windows encrypts for that user account, and are sent only to Zoom. The publisher's server stores no user data: it holds the one-time OAuth authorization code for at most five minutes, in transit to the plugin, and deletes it on collection.

## Technical design

**Technology stack:**

> Desktop application for Windows 10/11 (x64), distributed as an NSIS installer.
>
> 1. OBS Studio plugin (signswitch.dll): C++17, Qt 6, libobs and obs-frontend-api (OBS Studio 31.1.1 headers). Registers OBS source types and a dock. Does not load the Zoom SDK.
> 2. Engine (SignSwitchEngine.exe): C++17, a separate process started by the plugin. Hosts the Zoom Meeting SDK for Windows 7.0.1. Uses WinHTTP for HTTPS calls to zoom.us (OAuth 2.0 authorization code flow with PKCE, public client, no client secret) and api.zoom.us (GET /v2/users/me, GET /v2/users/me/zak, POST /v2/users/me/meetings). Joins or starts meetings with a ZAK as the signed-in user. Receives raw video through the Meeting SDK raw data API after the host grants raw live stream privilege. libyuv for frame scaling.
> 3. Inter-process communication: two local named pipes carrying JSON control messages, and local shared memory for video frames. Nothing is exposed on the network.
> 4. Token storage: Windows Credential Manager (generic credentials, protected by Windows for the user account).
> 5. Sign-in relay: a Cloudflare Worker (JavaScript) with one Durable Object. Receives the OAuth redirect (authorization code and state) and returns the code once to the engine. Codes are kept for at most 5 minutes and deleted on collection. No request logging. Also serves the static documentation, support, privacy and terms pages.
> 6. Build: CMake and MSVC on GitHub Actions. Static analysis with Semgrep and Cppcheck on each change to the code and weekly.
>
> No database, no user accounts, no analytics, no third-party SDKs other than Zoom's Meeting SDK. The app is open-source software, licensed under GPL-2.0.

**Architecture diagram:** `architecture.png` in this folder.

**Security questions.** To be answered by the publisher, truthfully:

| Question | What is actually in place |
|---|---|
| Secure software development process (SSDLC)? | Source in a private Git repository; every change committed with a description; an automated build and test on each change; static analysis on each code change and weekly. There is no written policy document and no second reviewer. |
| SAST and/or DAST? | SAST: Semgrep and Cppcheck run in GitHub Actions, reports kept for 90 days. DAST: none so far. |
| Third-party penetration testing? | No. |

## Test plan for reviewers

Prerequisites: a Windows 10 or 11 PC with OBS Studio 32 or later, and two Zoom
accounts or one account and a second device with a camera.

1. Install: run `SignSwitch-Setup.exe`. Windows SmartScreen warns that the
   installer is unsigned; choose More info, Run anyway.
2. Open OBS. Choose Docks, SignSwitch Controls.
3. Sign in: click the login button. The browser opens Zoom's consent page; choose
   Allow. The browser shows "You are signed in". OBS shows the signed-in name.
4. Start a meeting from the dock, or join one by number. Have a second
   participant join with video on.
5. If the plugin user is not the host, the host is asked to allow the request to
   livestream; choose Allow.
6. In OBS Sources, add a SignSwitch Participant source and choose the second
   participant. Their video appears in OBS.
7. Ask the participant to leave and rejoin. The source reconnects by display name.
8. Sign out: SignSwitch menu, Logout. The stored tokens are removed.
9. Remove: uninstall SignSwitch for OBS from Windows, and remove the app
   under Added Apps in the Zoom App Marketplace.

Scopes exercised: `user:read:user` at step 3, `user:read:zak` at step 4,
`meeting:write:meeting` when starting a new meeting at step 4.

## What still needs the publisher

1. A contact email address to show on the support and privacy pages, and to give
   Zoom as the developer contact.
2. Approval of the privacy policy and terms (`relay/src/pages.js`).
3. Two or three screenshots, 1200 by 780 pixels, of SignSwitch running in OBS.
4. Uploads in Zoom's forms: `icon.png`, the screenshots, `architecture.png`.
5. A test of the production build on the PC.
6. Answers to the three security questions.
7. The final Submit.
