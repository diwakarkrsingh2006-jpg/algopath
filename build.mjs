import fs from "node:fs";
import { execFileSync } from "node:child_process";
execFileSync("zip", [
  "-q",
  "-r",
  "-FS",
  "source.zip",
  "web",
  "build.mjs",
  "tests.mjs",
  "serve.mjs",
  "README.md",
  "LICENSE",
  "licenses",
  "worker.js",
]);
const assets = {
  "/source.zip": ["application/zip", fs.readFileSync("source.zip", "base64")],
};
for (const name of fs.readdirSync("web")) {
  const ext = name.split(".").pop();
  assets["/" + name] = [
    {
      html: "text/html; charset=utf-8",
      js: "text/javascript; charset=utf-8",
      css: "text/css",
      woff2: "font/woff2",
      svg: "image/svg+xml",
    }[ext],
    fs.readFileSync("web/" + name, "base64"),
  ];
}
fs.mkdirSync("dist/server", { recursive: true });
fs.writeFileSync(
  "dist/server/index.js",
  "const assets=" +
    JSON.stringify(assets) +
    ";\n" +
    fs.readFileSync("worker.js", "utf8"),
);
