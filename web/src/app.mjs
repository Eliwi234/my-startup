import fs from "node:fs";
import http from "node:http";
import path from "node:path";
import { COOKIES, PUBLIC_DIR } from "./config.mjs";
import { handleDemo } from "./demo/routes.mjs";
import { createRouter } from "./http/router.mjs";
import { cookie, localPath, readBody, redirect, sameOrigin, send } from "./http/respond.mjs";
import { authRoutes } from "./platform/routes/auth.mjs";
import { publicRoutes } from "./platform/routes/public.mjs";
import { staffRoutes } from "./platform/routes/staff.mjs";
import { workspaceRoutes } from "./platform/routes/workspaces.mjs";
import { currentUser, langOf, secret } from "./platform/session.mjs";
import { readDb } from "./platform/store.mjs";
import { notFoundPage } from "./platform/views/common.mjs";
import { readForm } from "./shared/domain.mjs";
import { t } from "./shared/i18n.mjs";
import { faviconSvg } from "./shared/ui.mjs";

const CSS_DIR = path.join(PUBLIC_DIR, "css");

// Stylesheets are authored as ordered layers in public/css and served as one file.
function stylesheet() {
  return fs.readdirSync(CSS_DIR).filter((name) => name.endsWith(".css")).sort().map((name) => fs.readFileSync(path.join(CSS_DIR, name), "utf8")).join("\n");
}

const router = createRouter();
publicRoutes(router);
authRoutes(router);
workspaceRoutes(router);
staffRoutes(router);

async function handle(req, res) {
  const url = new URL(req.url, `http://${req.headers.host || "localhost"}`);
  const lang = langOf(req);

  if (url.pathname === "/favicon.svg") {
    res.writeHead(200, { "content-type": "image/svg+xml; charset=utf-8" });
    return res.end(faviconSvg());
  }
  if (url.pathname === "/app.css") {
    res.writeHead(200, { "content-type": "text/css; charset=utf-8" });
    return res.end(stylesheet());
  }
  if (url.pathname === "/lang") {
    const set = url.searchParams.get("set") === "en" ? "en" : "ar";
    return redirect(res, localPath(url.searchParams.get("next")), [cookie(COOKIES.lang, set, 60 * 60 * 24 * 365)]);
  }
  if (req.method === "POST" && !sameOrigin(req)) return send(res, 403, "Forbidden");

  let parsed = null;
  const ctx = { req, res, url, lang, s: t(lang), params: {}, form: async () => (parsed ??= readForm(await readBody(req))) };

  if (url.pathname === "/demo" || url.pathname.startsWith("/demo/")) return handleDemo(ctx, { secret });

  const hit = router.match(req.method, url.pathname);
  if (hit) return hit.handler({ ...ctx, params: hit.params });
  send(res, 404, notFoundPage(lang, currentUser(req, readDb())?.user || null, url.pathname));
}

export function createServer() {
  return http.createServer((req, res) => {
    handle(req, res).catch((error) => {
      console.error(error);
      if (!res.headersSent) send(res, 500, "<!doctype html><title>NEXORA</title><p>Something went wrong. Please try again.</p>");
      else res.end();
    });
  });
}
