export default {
  async fetch(req) {
    const path = new URL(req.url).pathname;
    if (path === "/me") {
      const id = req.headers.get("oai-authenticated-user-id");
      let key = null;
      if (id)
        key = Array.from(
          new Uint8Array(
            await crypto.subtle.digest("SHA-256", new TextEncoder().encode(id)),
          ),
        ).join("-");
      return Response.json(
        { key },
        { headers: { "Cache-Control": "private, no-store" } },
      );
    }
    const asset = assets[path === "/" ? "/index.html" : path];
    if (!asset) return new Response("Missing", { status: 404 });
    return new Response(
      Uint8Array.from(atob(asset[1]), (c) => c.charCodeAt(0)),
      { headers: { "Content-Type": asset[0], "Cache-Control": "no-cache" } },
    );
  },
};
