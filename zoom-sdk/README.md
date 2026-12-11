# Zoom Meeting SDK goes here

Zoom's Meeting SDK is proprietary software owned by Zoom. It is not covered by
SignSwitch's GPL-2.0 licence and must not be committed to this repository.
`.gitignore` ignores everything in this folder except this file.

## Getting the SDK

1. Sign in to the [Zoom App Marketplace](https://marketplace.zoom.us/) and
   create or open a General app with the Meeting SDK turned on.
2. Download the **Windows** Meeting SDK from the app's Embed section. SignSwitch
   is currently built against version **7.0.1 (build 35140)**. Newer versions
   usually work, but check Zoom's release notes for API changes.
3. From the SDK's `x64` folder, copy these three folders here:

```
zoom-sdk/
  bin/   all DLLs, EXEs and data files, including language/ and ringtone/
  h/     all headers
  lib/   sdk.lib
```

CMake reads headers from `zoom-sdk/h` and links `zoom-sdk/lib/sdk.lib`. The
build workflow copies everything in `zoom-sdk/bin` into the installer.

## For GitHub Actions

Put the same `bin/`, `h/` and `lib/` folders at the root of a **private**
repository, then set the `ZOOM_SDK_REPO` (`owner/name`) and `ZOOM_SDK_TOKEN`
secrets on this repository. A fine-grained token with read-only Contents
access to just that repository is enough.

## libcurl

OBS and the Zoom SDK each ship a `libcurl.dll`. `patch_zoom_imports.py` at the
repository root can rewrite the SDK DLLs' imports to a renamed copy if the two
ever clash. See `MAINTENANCE.md` for the background.
