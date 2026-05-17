import { spawn } from "node:child_process";
import { createRequire } from "node:module";
import path from "node:path";

const require = createRequire(import.meta.url);
const command = process.argv[2] ?? "dev";
const rest = process.argv.slice(3);

const nextBin = require.resolve("next/dist/bin/next");
const wasmDir = path.dirname(require.resolve("@next/swc-wasm-nodejs/package.json"));
const args = [nextBin, command, ...rest];

if ((command === "dev" || command === "build") && !rest.includes("--webpack")) {
  args.push("--webpack");
}

const child = spawn(process.execPath, args, {
  env: {
    ...process.env,
    NEXT_TEST_WASM_DIR: wasmDir,
  },
  shell: false,
  stdio: "inherit",
});

child.on("exit", (code, signal) => {
  if (signal) {
    process.kill(process.pid, signal);
  }

  process.exit(code ?? 1);
});
