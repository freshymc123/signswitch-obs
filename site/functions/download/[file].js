// Serves the installer from storage. Only the file names listed here can be
// fetched; nothing from the request reaches storage except a listed name.
const FILES = new Set(["SignSwitch-Setup-1.8.2.exe"]);

export async function onRequestGet({ params, request, env }) {
  const name = String(params.file);
  if (!FILES.has(name)) return new Response("Not found", { status: 404 });

  const object = await env.DOWNLOADS.get(name, { range: request.headers });
  if (!object) return new Response("Not found", { status: 404 });

  const headers = new Headers({
    "Content-Type": "application/octet-stream",
    "Content-Disposition": `attachment; filename="${name}"`,
    "Accept-Ranges": "bytes",
    "ETag": object.httpEtag,
    "Cache-Control": "public, max-age=3600",
    "X-Content-Type-Options": "nosniff",
  });
  let status = 200;
  if (object.range && request.headers.has("range")) {
    const { offset, length } = object.range;
    headers.set("Content-Range", `bytes ${offset}-${offset + length - 1}/${object.size}`);
    headers.set("Content-Length", String(length));
    status = 206;
  } else {
    headers.set("Content-Length", String(object.size));
  }
  return new Response(object.body, { status, headers });
}
