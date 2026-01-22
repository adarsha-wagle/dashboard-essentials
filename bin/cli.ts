#!/usr/bin/env node
import fs from "fs";
import path from "path";

const registryPath = path.join(__dirname, "../registry.json");
const registry = JSON.parse(fs.readFileSync(registryPath, "utf-8"));

const componentName = process.argv[2];
if (!componentName) {
  console.error("❌ Please specify a component name");
  process.exit(1);
}

const component = registry.components[componentName];
if (!component) {
  console.error(`❌ Unknown component: ${componentName}`);
  process.exit(1);
}

const cwd = process.cwd();

for (const file of component.files) {
  const source = path.join(__dirname, "..", file.source);
  const target = path.join(cwd, file.target);

  fs.mkdirSync(path.dirname(target), { recursive: true });
  fs.copyFileSync(source, target);

  console.log(`✔ Installed ${file.target}`);
}
