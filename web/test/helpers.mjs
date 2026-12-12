import fs from "node:fs";
import os from "node:os";
import path from "node:path";

// Boots the real app on a random port with a throwaway data directory.
export async function boot() {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "nexora-test-"));
  process.env.NEXORA_DATA_DIR = dir;
  const { createServer } = await import("../src/app.mjs");
  const store = await import("../src/platform/store.mjs");
  const server = createServer();
  await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
  const base = `http://127.0.0.1:${server.address().port}`;
  return {
    base,
    dir,
    store,
    client: () => client(base),
    async close() {
      await new Promise((resolve) => server.close(resolve));
      fs.rmSync(dir, { recursive: true, force: true });
    },
  };
}

// A tiny browser: keeps cookies, never follows redirects.
export function client(base) {
  const jar = new Map();
  return {
    jar,
    async request(method, url, form = null, headers = {}) {
      const res = await fetch(base + url, {
        method,
        redirect: "manual",
        headers: {
          cookie: [...jar].map(([key, value]) => `${key}=${value}`).join("; "),
          ...(form ? { "content-type": "application/x-www-form-urlencoded" } : {}),
          ...headers,
        },
        body: form ? new URLSearchParams(form).toString() : undefined,
      });
      for (const line of res.headers.getSetCookie()) {
        const [pair] = line.split(";");
        const index = pair.indexOf("=");
        const key = pair.slice(0, index);
        const value = pair.slice(index + 1);
        if (/Max-Age=0/.test(line)) jar.delete(key);
        else jar.set(key, value);
      }
      return { status: res.status, location: res.headers.get("location"), text: await res.text() };
    },
    get(url, headers) {
      return this.request("GET", url, null, headers);
    },
    post(url, form = {}, headers) {
      return this.request("POST", url, form, headers);
    },
  };
}
