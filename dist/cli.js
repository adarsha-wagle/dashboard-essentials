#!/usr/bin/env node
var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
  // If the importer is in node compatibility mode or this is not an ESM
  // file that has been converted to a CommonJS file using a Babel-
  // compatible transform (i.e. "__esModule" has not been set), then set
  // "default" to the CommonJS "module.exports" for node compatibility.
  isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
  mod
));

// bin/cli.ts
var import_fs = __toESM(require("fs"));
var import_path = __toESM(require("path"));
var registryPath = import_path.default.join(__dirname, "../registry.json");
var registry = JSON.parse(import_fs.default.readFileSync(registryPath, "utf-8"));
var componentName = process.argv[2];
if (!componentName) {
  console.error("\u274C Please specify a component name");
  process.exit(1);
}
var component = registry.components[componentName];
if (!component) {
  console.error(`\u274C Unknown component: ${componentName}`);
  process.exit(1);
}
var cwd = process.cwd();
for (const file of component.files) {
  const source = import_path.default.join(__dirname, "..", file.source);
  const target = import_path.default.join(cwd, file.target);
  import_fs.default.mkdirSync(import_path.default.dirname(target), { recursive: true });
  import_fs.default.copyFileSync(source, target);
  console.log(`\u2714 Installed ${file.target}`);
}
