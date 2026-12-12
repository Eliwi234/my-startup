import { send } from "../../http/respond.mjs";
import { escapeHtml } from "../../shared/domain.mjs";
import { icon, page } from "../../shared/ui.mjs";
import { guard } from "../session.mjs";
import { readDb } from "../store.mjs";
import { familyHome, learnHome, teachHome } from "../views/workspaces.mjs";

// Each role owns one base path; sub-pages are views of the same workspace.
const WORKSPACES = [
  { base: "/student", role: "STU", render: learnHome, views: { schedule: "navSchedule", payments: "navPayments" } },
  { base: "/parent", role: "PAR", render: familyHome, views: { schedule: "navSchedule", payments: "navPayments" } },
  { base: "/teacher", role: "TEA", render: teachHome, views: { schedule: "navSchedule", courses: "navMyCourses" } },
];

export function workspaceRoutes(router) {
  for (const space of WORKSPACES) {
    const entries = [["home", space.base, "navOverview"], ...Object.entries(space.views).map(([view, title]) => [view, `${space.base}/${view}`, title])];
    for (const [view, path, title] of entries) {
      router.get(path, ({ req, res, url, lang, s }) => {
        const db = readDb();
        const found = guard(req, res, db, [space.role], url.pathname, lang);
        if (!found) return;
        send(res, 200, page({ lang, title: s[title], body: space.render(db, found.user, lang, url, view), user: found.user, currentPath: url.pathname }));
      });
    }
  }

  // Parents cannot add children themselves (DEC-PROV-001).
  router.any("/parent/children/new", ({ req, res, url, lang, s }) => {
    const found = guard(req, res, readDb(), ["PAR"], url.pathname, lang);
    if (!found) return;
    const body = `<div class="desk"><section class="empty"><div class="empty-icon">${icon("people")}</div><h1>${escapeHtml(s.orgOnlyTitle)}</h1><p>${escapeHtml(s.orgOnly)}</p></section></div>`;
    send(res, 403, page({ lang, title: s.orgOnlyTitle, body, user: found.user, currentPath: url.pathname }));
  });
}
