// Serves the invite landing page for /join/<CODE> without changing the URL.
//
// A `_redirects` rewrite cannot do this: Cloudflare answers /join/<CODE> with a
// 308 to the extensionless asset path, which throws the room code away before
// the page can read it. A function keeps the original URL, so the page still
// sees the code in location.pathname.
export async function onRequest({ request, env }) {
  const page = await env.ASSETS.fetch(new URL("/invite", request.url));
  return new Response(page.body, {
    status: 200,
    headers: {
      "content-type": "text/html; charset=utf-8",
      "cache-control": "public, max-age=300",
    },
  });
}
