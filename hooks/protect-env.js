// PreToolUse: block Write and Edit on .env files. Exit code 2 blocks the call.
const fs = require("fs");
const path = require("path");

const input = JSON.parse(fs.readFileSync(0, "utf8"));
const name = path.basename(input.tool_input?.file_path ?? "").toLowerCase();
const isEnv = name === ".env" || name.startsWith(".env.");
const isTemplate = /\.(example|sample|template)$/.test(name);

if (isEnv && !isTemplate) {
  console.error(`ctb: ${name} may hold secrets, so editing it is blocked.`);
  process.exit(2);
}
