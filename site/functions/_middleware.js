// Hands the sign-in relay's paths, and the pages it renders, to the relay
// Worker. Everything else is this site's own static page and download.
const RELAY_PATHS = new Set([
  "/loginsuccess", "/authresult", "/healthz",
  "/privacy", "/terms", "/support", "/docs",
]);

export async function onRequest({ request, env, next }) {
  const { pathname } = new URL(request.url);
  if (RELAY_PATHS.has(pathname)) return env.RELAY.fetch(request);
  return next();
}
