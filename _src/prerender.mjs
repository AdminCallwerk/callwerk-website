import fs from "node:fs";
const { render } = await import("./dist-ssr/entry-server.js");
const f = "dist/index.html";
fs.writeFileSync(f, fs.readFileSync(f, "utf8").replace("<!--app-->", render()));
fs.rmSync("dist-ssr", { recursive: true, force: true });
console.log("prerendered");
