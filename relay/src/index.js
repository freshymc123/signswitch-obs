// SignSwitch sign-in relay.
//
// The OBS plugin cannot receive Zoom's OAuth redirect itself, so Zoom sends the
// browser here instead and the plugin collects the result:
//
//   1. The plugin opens the browser at Zoom's authorize page with a random
//      `state` and a PKCE challenge, then polls GET /authresult?state=...
//   2. After the user approves, Zoom redirects the browser to
//      GET /loginsuccess?code=...&state=...   and the code is stored briefly.
//   3. The plugin's next poll gets 200 {"code":"..."} exactly once. Until then
//      it gets 204.
//
// What is stored: the one-time authorization code, keyed by `state`, for at
// most five minutes, deleted the moment it is collected. The code is useless
// without the PKCE verifier, which never leaves the plugin. No access token,
// refresh token, name or email ever reaches this service.

import { DurableObject } from "cloudflare:workers";
import { PAGES, PAGES_PUBLISHED, PRODUCT } from "./pages.js";

const CODE_TTL_MS = 5 * 60 * 1000;
// The plugin's state is 32 random bytes in base64url (43 characters).
const STATE_PATTERN = /^[A-Za-z0-9_-]{32,128}$/;
const CODE_PATTERN = /^[A-Za-z0-9._~-]{8,512}$/;

export function isValidState(value) {
  return typeof value === "string" && STATE_PATTERN.test(value);
}

export function isValidCode(value) {
  return typeof value === "string" && CODE_PATTERN.test(value);
}

const SECURITY_HEADERS = {
  "Strict-Transport-Security": "max-age=31536000; includeSubDomains",
  "X-Content-Type-Options": "nosniff",
  "Referrer-Policy": "no-referrer",
  "Content-Security-Policy": "default-src 'none'; style-src 'unsafe-inline'; base-uri 'none'; form-action 'none'; frame-ancestors 'none'",
  "Cache-Control": "no-store",
};

function respond(body, status, contentType) {
  const headers = new Headers(SECURITY_HEADERS);
  if (contentType) headers.set("Content-Type", contentType);
  return new Response(body, { status, headers });
}

export function escapeHtml(text) {
  return String(text)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

// Renders the fixed pages in pages.js. Their text is written by the publisher
// and may contain simple markup, so it is not escaped; nothing from a request
// is ever passed in here.
function sectionsPage(title, sections) {
  const body = sections
    .map(([heading, paragraphs]) => {
      const head = heading ? `<h2>${escapeHtml(heading)}</h2>\n` : "";
      return head + paragraphs.map((p) => `<p>${p}</p>`).join("\n");
    })
    .join("\n");
  return documentShell(title, body);
}

function page(title, paragraphs) {
  return documentShell(title, paragraphs.map((p) => `<p>${p}</p>`).join("\n"));
}

function documentShell(title, body) {
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${escapeHtml(title)}</title>
<style>
  body { font-family: system-ui, sans-serif; background: #14161a; color: #f2f2f2;
         margin: 0; padding: 48px 16px; line-height: 1.5; }
  main { max-width: 520px; margin: 0 auto; }
  h1 { font-size: 22px; font-weight: 600; }
  h2 { font-size: 17px; font-weight: 600; margin-top: 28px; }
  a { color: #8ab4ff; }
  nav { margin-top: 40px; padding-top: 16px; border-top: 1px solid #2c3038; font-size: 14px; }
  nav a { margin-right: 14px; }
  code { background: #23262d; padding: 1px 5px; border-radius: 4px; }
</style>
</head>
<body><main>
<h1>${escapeHtml(title)}</h1>
${body}
${PAGES_PUBLISHED ? '<nav><a href="/">Home</a><a href="/docs">Documentation</a><a href="/support">Support</a><a href="/privacy">Privacy</a><a href="/terms">Terms</a></nav>' : ""}
</main></body>
</html>`;
}

// One object holds every pending code. Volume is a handful of logins, so a
// single instance is the simplest correct design.
export class CodeStore extends DurableObject {
  async put(state, code) {
    await this.ctx.storage.put(`code:${state}`, { code, expires: Date.now() + CODE_TTL_MS });
    // Purge leftovers even if the plugin never collects them.
    if ((await this.ctx.storage.getAlarm()) === null) {
      await this.ctx.storage.setAlarm(Date.now() + CODE_TTL_MS + 1000);
    }
  }

  // Returns the code once, then forgets it.
  async take(state) {
    const key = `code:${state}`;
    const entry = await this.ctx.storage.get(key);
    if (!entry) return null;
    await this.ctx.storage.delete(key);
    return entry.expires > Date.now() ? entry.code : null;
  }

  async alarm() {
    const now = Date.now();
    const entries = await this.ctx.storage.list({ prefix: "code:" });
    let remaining = 0;
    for (const [key, entry] of entries) {
      if (entry.expires <= now) await this.ctx.storage.delete(key);
      else remaining += 1;
    }
    if (remaining > 0) await this.ctx.storage.setAlarm(now + CODE_TTL_MS + 1000);
  }
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (request.method !== "GET" && request.method !== "HEAD") {
      return respond("Method not allowed", 405, "text/plain; charset=utf-8");
    }

    if (url.pathname === "/") {
      return respond(
        page(PRODUCT, [
          "SignSwitch is a plugin for OBS Studio that brings Zoom meeting participants into OBS as separate video sources. It is free software, licensed under GPL-2.0.",
          "This site hosts its documentation and completes its Zoom sign-in. It holds a one-time sign-in code for a few minutes and nothing else.",
          `If a firewall blocks the plugin, it needs to reach <code>${escapeHtml(url.hostname)}</code>, <code>zoom.us</code> and <code>api.zoom.us</code> on port 443.`,
        ]),
        200,
        "text/html; charset=utf-8",
      );
    }

    if (PAGES_PUBLISHED && Object.hasOwn(PAGES, url.pathname)) {
      const { title, sections } = PAGES[url.pathname];
      return respond(sectionsPage(title, sections), 200, "text/html; charset=utf-8");
    }

    if (url.pathname === "/healthz") {
      return respond('{"ok":true}', 200, "application/json");
    }

    if (url.pathname === "/loginsuccess") {
      const state = url.searchParams.get("state");
      const code = url.searchParams.get("code");
      const error = url.searchParams.get("error");

      if (error) {
        return respond(
          page("Sign-in was not completed", [
            "Zoom did not approve the sign-in. Close this tab and try again from OBS.",
          ]),
          400,
          "text/html; charset=utf-8",
        );
      }
      // Zoom's Marketplace "Add" button starts the authorization itself, so
      // the browser arrives with a code but no state from the plugin. That
      // code belongs to nobody waiting here: discard it and explain what to do.
      if (state === null && isValidCode(code)) {
        return respond(
          page("SignSwitch was added to your Zoom account", [
            "One more step: install the SignSwitch plugin for OBS Studio, then sign in from the SignSwitch Controls dock in OBS.",
            "You can close this tab.",
          ]),
          200,
          "text/html; charset=utf-8",
        );
      }
      if (!isValidState(state) || !isValidCode(code)) {
        return respond(
          page("This link is not valid", [
            "Start the sign-in again from the SignSwitch menu in OBS.",
          ]),
          400,
          "text/html; charset=utf-8",
        );
      }

      await env.CODES.getByName("global").put(state, code);
      return respond(
        page("You are signed in", [
          "Return to OBS. SignSwitch will finish signing in within a few seconds.",
          "You can close this tab.",
        ]),
        200,
        "text/html; charset=utf-8",
      );
    }

    if (url.pathname === "/authresult") {
      const state = url.searchParams.get("state");
      if (!isValidState(state)) {
        return respond('{"error":"bad_state"}', 400, "application/json");
      }
      const code = await env.CODES.getByName("global").take(state);
      if (code === null) return respond(null, 204);
      return respond(JSON.stringify({ code }), 200, "application/json");
    }

    return respond("Not found", 404, "text/plain; charset=utf-8");
  },
};
