# Contributing to SignSwitch

Thank you for helping. Bug reports, fixes and improvements are all welcome.

## Reporting a bug

Open an issue with:

- your Windows, OBS Studio and SignSwitch versions
- what you did, what you expected and what happened
- the OBS log (Help > Log Files > Upload Current Log File), with anything
  private removed

Please report security problems privately instead; see [SECURITY.md](SECURITY.md).

## Making a change

1. Fork the repository and create a branch from `main`.
2. Get the Zoom Meeting SDK as described in
   [zoom-sdk/README.md](zoom-sdk/README.md) and build locally (see
   [README.md](README.md#building)). Pull requests from forks cannot use this
   repository's secrets, so CI skips the Windows build for them. Please say in
   the pull request how you built and tested your change.
3. Keep each pull request to one change, and explain why it is needed.
4. Format C and C++ code with `clang-format` (the repository's
   `.clang-format`) and CMake files with `gersemi` (`.gersemirc`).

## Rules

- **Never commit Zoom SDK files**, Zoom app credentials, Cloudflare account
  details, tokens or other secrets. The Zoom SDK is proprietary and only its
  placeholder README belongs in `zoom-sdk/`.
- Keep the user's Zoom tokens on the user's PC. They must only ever be sent
  to Zoom, as the privacy policy in `relay/src/pages.js` promises.
- SignSwitch is GPL-2.0. By submitting a contribution you agree to license it
  under GPL-2.0.
- SignSwitch is not supported by Let's Do Video, the authors of Feeds. Please
  do not send them SignSwitch issues.
