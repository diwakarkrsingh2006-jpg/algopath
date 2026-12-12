import http from "node:http";
import "./build.mjs";
const { default: handler } = await import("./dist/server/index.js");
http
  .createServer(async (req, res) => {
    if (req.url.startsWith("/signin-with-chatgpt")) {
      res.writeHead(302, { Location: "/" });
      res.end();
      return;
    }
    const response = await handler.fetch(
      new Request("http://localhost" + req.url),
    );
    res.writeHead(response.status, Object.fromEntries(response.headers));
    res.end(Buffer.from(await response.arrayBuffer()));
  })
  .listen(3000, "127.0.0.1", () =>
    console.log("Open http://127.0.0.1:3000 and select Start free as guest"),
  );
