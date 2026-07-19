const fs = require("node:fs");
const path = require("node:path");

const outputDirectory = path.join(__dirname, "public");

fs.rmSync(outputDirectory, { recursive: true, force: true });
fs.mkdirSync(outputDirectory, { recursive: true });
fs.copyFileSync(
  path.join(__dirname, "index.html"),
  path.join(outputDirectory, "index.html")
);

console.log("Static site built in public/");
