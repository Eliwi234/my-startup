// The /demo prototype: a separate seeded world (demo.json) with a persona switcher instead of real sign-in.
import { COOKIES } from "../config.mjs";
import { createRouter } from "../http/router.mjs";
import { cookie, redirect, send } from "../http/respond.mjs";
import { sign, unsign } from "../shared/crypto.mjs";
import { escapeHtml, parseCookies } from "../shared/domain.mjs";
import * as act from "./actions.mjs";
import { sOf } from "./copy.mjs";
import { courseOf, courseTitle, nm, studentName, visibleStudents } from "./queries.mjs";
import { readDemo, resetDemo, updateDemo } from "./store.mjs";
import { announcementPage, noteList, planPage, profilePage } from "./views/account.mjs";
import { enrollAdmin, reportPage, sessionAdmin, userAdmin } from "./views/admin.mjs";
import { assignmentList, gradeList, taskPage } from "./views/assignments.mjs";
import { calendar, sessionPage } from "./views/calendar.mjs";
import { coursePage, courseList, lessonPage } from "./views/courses.mjs";
import { childList, childPage } from "./views/family.mjs";
import { dashboard } from "./views/home.mjs";
import { pickerPage, shell } from "./views/layout.mjs";

const TEACHING = ["TEA", "ADM"];
const ANY = ["STU", "PAR", "TEA", "ADM"];

// Listing pages: path -> [title key, render(db, user, lang, s, url)].
const PAGES = {
  "/demo": ["home", (db, user, lang, s) => dashboard(db, user, lang, s)],
  "/demo/home": ["home", (db, user, lang, s) => dashboard(db, user, lang, s)],
  "/demo/courses": ["courses", courseList],
  "/demo/calendar": ["calendar", calendar],
  "/demo/assignments": ["tasks", assignmentList],
  "/demo/grades": ["grades", gradeList],
  "/demo/notifications": ["notes", noteList],
  "/demo/children": ["children", (db, user, lang, s) => childList(db, user, lang, s)],
  "/demo/announcements": ["announce", (db, user, lang, s) => announcementPage(db, user, lang, s)],
  "/demo/plans": ["plans", (db, user, lang, s) => planPage(db, user, lang, s)],
  "/demo/profile": ["profile", (db, user, lang, s) => profilePage(db, user, lang, s)],
  "/demo/reports": ["reports", (db, user, lang, s, url) => reportPage(db, lang, s, url)],
  "/demo/admin/users": ["users", (db, user, lang, s, url) => userAdmin(db, lang, s, url)],
  "/demo/admin/sessions": ["sessions", (db, user, lang, s) => sessionAdmin(db, lang, s)],
  "/demo/admin/enroll": ["enroll", (db, user, lang, s) => enrollAdmin(db, lang, s)],
};

// Detail pages: find the record, then title + body. A missing record is a 404.
const DETAILS = [
  ["/demo/courses/:id", (db, id) => courseOf(db, id), (row, lang) => nm(row, lang, "titleAr", "titleEn"), (db, user, row, lang, s) => coursePage(db, user, row, lang, s)],
  ["/demo/lessons/:id", (db, id) => db.lessons.find((item) => item.id === id), (row, lang) => nm(row, lang, "titleAr", "titleEn"), (db, user, row, lang, s) => lessonPage(db, user, row, lang, s)],
  ["/demo/sessions/:id", (db, id) => db.sessions.find((item) => item.id === id), (row, lang, db) => courseTitle(db, row.courseId, lang), (db, user, row, lang, s) => sessionPage(db, user, row, lang, s)],
  ["/demo/assignments/:id", (db, id) => db.assignments.find((item) => item.id === id), (row, lang) => nm(row, lang, "titleAr", "titleEn"), (db, user, row, lang, s) => taskPage(db, user, row, lang, s)],
  ["/demo/children/:id", (db, id, user) => visibleStudents(db, user).find((item) => item.id === id), (row, lang, db) => studentName(db, row.id, lang), (db, user, row, lang, s) => childPage(db, row, lang, s)],
];

// Actions: path, allowed roles, run(db, user, params, form) -> { to } | { error, back }.
const ACTIONS = [
  ["/demo/sessions", TEACHING, (db, user, p, form) => act.createSession(db, user, form)],
  ["/demo/sessions/:id", TEACHING, (db, user, p, form) => act.updateSession(db, p.id, form)],
  ["/demo/attendance/:id", TEACHING, (db, user, p, form) => act.saveAttendance(db, p.id, form)],
  ["/demo/assignments", ["TEA"], (db, user, p, form) => act.createAssignment(db, user, form)],
  ["/demo/assignments/:id/submit", ["STU"], (db, user, p, form) => act.submitAssignment(db, user, p.id, form)],
  ["/demo/submissions/:id/grade", ["TEA"], (db, user, p, form) => act.gradeSubmission(db, user, p.id, form)],
  ["/demo/lessons/:id/complete", ["STU"], (db, user, p) => act.completeLesson(db, user, p.id)],
  ["/demo/announcements", ["TEA"], (db, user, p, form) => act.publishAnnouncement(db, user, form)],
  ["/demo/admin/enroll", ["ADM"], (db, user, p, form) => act.enrollStudent(db, form)],
  ["/demo/subscriptions/:id", ["ADM"], (db, user, p, form) => act.setSubscription(db, p.id, form.status)],
  ["/demo/admin/users/:id", ["ADM"], (db, user, p, form) => (p.id === user.id ? { error: "You cannot change your own status.", back: "/demo/admin/users" } : act.setUserStatus(db, p.id, form.status))],
  ["/demo/notifications/read", ANY, (db, user) => act.readAllNotifications(db, user)],
  ["/demo/notifications/:id/open", ANY, (db, user, p) => act.openNotification(db, user, p.id)],
  ["/demo/profile", ANY, (db, user, p, form) => act.saveProfile(db, user, form)],
];

const pages = createRouter();
for (const [path, [titleKey, render]] of Object.entries(PAGES)) pages.get(path, { titleKey, render });
for (const [path, find, title, render] of DETAILS) pages.get(path, { find, title, render });
const actions = createRouter();
for (const [path, roles, run] of ACTIONS) actions.post(path, { roles, run });

function signedInPersona(req, db, secret) {
  const token = unsign(parseCookies(req.headers.cookie)[COOKIES.demo], secret);
  return db.users.find((item) => item.id === token?.uid && item.status !== "suspended") || null;
}

export async function handleDemo({ req, res, url, lang, form }, { secret }) {
  const s = sOf(lang);
  if (req.method === "POST" && url.pathname === "/demo/switch") {
    const input = await form();
    if (!readDemo().users.some((item) => item.id === input.userId && item.status !== "suspended")) return redirect(res, "/demo");
    return redirect(res, "/demo/home", [cookie(COOKIES.demo, sign({ uid: input.userId }, secret), 60 * 60 * 12)]);
  }
  if (req.method === "POST" && url.pathname === "/demo/reset") {
    resetDemo();
    return redirect(res, "/demo/home");
  }

  const db = readDemo();
  const user = signedInPersona(req, db, secret);
  if (!user) return send(res, 200, pickerPage(lang));
  const render = (title, body, status = 200) => send(res, status, shell(lang, user, db, title, body, url.pathname));
  const missing = () => render("404", `<p>${escapeHtml(s.empty)}</p><p><a href="/demo/home">${escapeHtml(s.home)}</a></p>`, 404);

  if (req.method === "POST") {
    const hit = actions.match("POST", url.pathname);
    const input = await form();
    const result = hit && hit.handler.roles.includes(user.role)
      ? await updateDemo((state) => hit.handler.run(state, state.users.find((item) => item.id === user.id), hit.params, input))
      : { error: "This action is not available for the current demo role.", back: "/demo/home" };
    if (result?.error) return render(s.demo, `<div class="alert error">${escapeHtml(result.error)}</div><p><a href="${escapeHtml(result.back || "/demo/home")}">${escapeHtml(s.back)}</a></p>`, 422);
    return redirect(res, result?.to || "/demo/home");
  }

  const hit = pages.match(req.method, url.pathname);
  if (!hit) return missing();
  const route = hit.handler;
  if (route.titleKey) return render(s[route.titleKey], route.render(db, user, lang, s, url));
  const row = route.find(db, hit.params.id, user);
  if (!row) return missing();
  render(route.title(row, lang, db), route.render(db, user, row, lang, s));
}
