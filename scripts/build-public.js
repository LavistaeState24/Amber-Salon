const fs = require("node:fs");
const path = require("node:path");

const projectRoot = path.resolve(__dirname, "..");
const outputDirectory = path.join(projectRoot, "public");
const staticDirectories = ["assets", "components", "dist"];

fs.rmSync(outputDirectory, { recursive: true, force: true });
fs.mkdirSync(outputDirectory, { recursive: true });

for (const entry of fs.readdirSync(projectRoot, { withFileTypes: true })) {
  if (entry.isFile() && path.extname(entry.name).toLowerCase() === ".html") {
    fs.copyFileSync(
      path.join(projectRoot, entry.name),
      path.join(outputDirectory, entry.name)
    );
  }
}

for (const directory of staticDirectories) {
  fs.cpSync(
    path.join(projectRoot, directory),
    path.join(outputDirectory, directory),
    { recursive: true }
  );
}
