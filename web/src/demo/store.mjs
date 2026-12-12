import fs from "node:fs";
import path from "node:path";
import { DATA_DIR } from "../config.mjs";
import { createSeed } from "./seed.mjs";

const file = path.join(DATA_DIR, "demo.json");
let queue = Promise.resolve();

function write(data) {
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, JSON.stringify(data, null, 2));
}

export function readDemo() {
  if (!fs.existsSync(file)) {
    const data = createSeed();
    write(data);
    return data;
  }
  return JSON.parse(fs.readFileSync(file, "utf8"));
}

export function resetDemo() {
  const data = createSeed();
  write(data);
  return data;
}

export function updateDemo(mutator) {
  const run = queue.then(async () => {
    const data = readDemo();
    const result = await mutator(data);
    write(data);
    return result;
  });
  queue = run.then(() => undefined, () => undefined);
  return run;
}
