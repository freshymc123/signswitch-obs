// feeds-backend.h — Single source of truth for the sign-in relay hostname.
//
// STAGE SOURCES (modified from Feeds by Let's Do Video, GPL-2.0): this build
// does not use the Feeds publisher's servers. The host below is this build's
// own small Cloudflare Worker (source in relay/ in this repository). It does
// one job, the OAuth code handoff:
//   GET /loginsuccess?code=...&state=... — Zoom redirects the browser here
//   GET /authresult?state=...            — the engine polls for that code
// There is no /tier endpoint: this build has no entitlement lookup.
//
// Both narrow and wide forms are needed — WinHTTP takes wide strings, logging
// and JSON take narrow — so the host is a macro and every form below is built
// from it by string-literal concatenation. Changing the domain is a one-line
// edit here; nothing else in this repo spells the hostname out.
//
// The OAuth redirect URI must be registered, exactly, on the Zoom app whose
// Client ID this build is compiled with.

#pragma once

#define FEEDS_BACKEND_HOST "signswitch.signreachapp.cc"

// Widen a macro's string literal. Two levels so the argument expands before
// the L is pasted on.
#define FEEDS_WIDEN_INNER(x) L##x
#define FEEDS_WIDEN(x)       FEEDS_WIDEN_INNER(x)

#define FEEDS_BACKEND_HOST_W   FEEDS_WIDEN(FEEDS_BACKEND_HOST)
#define FEEDS_BACKEND_ORIGIN   "https://" FEEDS_BACKEND_HOST
#define FEEDS_BACKEND_ORIGIN_W L"https://" FEEDS_BACKEND_HOST_W

// Where Zoom sends the browser after the user approves the login.
#define FEEDS_LOGIN_REDIRECT_URI   FEEDS_BACKEND_ORIGIN "/loginsuccess"

// Shown to meeting participants when this build asks for video access.
#define FEEDS_BROADCAST_NAME       "SignSwitch"
#define FEEDS_BROADCAST_NAME_W     L"SignSwitch"
#define FEEDS_BROADCAST_URL        FEEDS_BACKEND_ORIGIN "/"
#define FEEDS_BROADCAST_URL_W      FEEDS_BACKEND_ORIGIN_W L"/"
