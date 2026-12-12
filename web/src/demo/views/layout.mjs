import { sOf } from "../copy.mjs";
import { enrolled, kidsOf, nm, progress, studentName } from "../queries.mjs";
import { DEMO_TODAY } from "../seed.mjs";
import { escapeHtml } from "../../shared/domain.mjs";
import { logoMark } from "../../shared/ui.mjs";

const PERSONAS = [["u-s1", "أحمد محمد", "Ahmad Mohammad", "student"], ["u-p1", "سارة محمد", "Sara Mohammad", "parent"], ["u-t1", "ليلى حسن", "Layla Hasan", "teacher"], ["u-admin", "مدير نيكسورا", "Nexora Admin", "admin"]];

// Shown when no demo persona is signed in.
export function pickerPage(lang) {
  const s = sOf(lang);
  const cards = PERSONAS.map(([id, ar, en, role]) => `<form method="post" action="/demo/switch"><input type="hidden" name="userId" value="${id}"><button class="course" type="submit"><span class="chip">${escapeHtml(s[role])}</span><h2>${escapeHtml(lang === "ar" ? ar : en)}</h2><span class="more">${escapeHtml(s.enter)}</span></button></form>`).join("");
  const body = `<main class="wrap page"><header class="page-head"><p class="eyebrow">DEMO</p><h1>${escapeHtml(s.demo)}</h1><p class="lead">${escapeHtml(s.simulated)}</p></header><div class="course-grid">${cards}</div></main>`;
  return `<!doctype html><html lang="${lang}" dir="${s.dir}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>NEXORA</title><link rel="stylesheet" href="/app.css"></head><body>${body}</body></html>`;
}

export function shell(lang, user, db, title, body, path) {
  const s = sOf(lang);
  const other = lang === "ar" ? "en" : "ar";
  const items = nav(user.role, s);
  const unreadNotes = db.notifications.filter((item) => item.userId === user.id && !item.read).length;
  const links = items.map(([href, label]) => `<a class="side-link" href="${href}"${path === href ? " aria-current=\"page\"" : ""}><span>${escapeHtml(label)}</span>${href === "/demo/notifications" && unreadNotes ? `<b class="nav-count ltr-field">${unreadNotes}</b>` : ""}</a>`).join("");
  const options = db.users.map((item) => `<option value="${item.id}"${item.id === user.id ? " selected" : ""}>${escapeHtml(nm(item, lang))} · ${escapeHtml(s[item.role === "STU" ? "student" : item.role === "PAR" ? "parent" : item.role === "TEA" ? "teacher" : "admin"])}</option>`).join("");
  const roleName = s[user.role === "STU" ? "student" : user.role === "PAR" ? "parent" : user.role === "TEA" ? "teacher" : "admin"];
  const heading = path === "/demo/home" ? `${s.welcome}، ${nm(user, lang)}` : title;
  const leadKey = user.role === "STU" ? "stuLead" : user.role === "PAR" ? "parLead" : user.role === "TEA" ? "teaLead" : "admLead";
  const helloLead = path === "/demo/home" ? `<p class="muted">${escapeHtml(s[leadKey])}</p>` : "";
  const jumps = {
    STU: [["/demo/home", s.home, s.hintHome], ["/demo/courses", s.courses, s.hintCourses], ["/demo/calendar", s.calendar, s.hintCalendar], ["/demo/assignments", s.tasks, s.hintTasks]],
    PAR: [["/demo/home", s.home, s.hintHome], ["/demo/children", s.children, s.hintKids], ["/demo/grades", s.grades, s.hintTasks], ["/demo/calendar", s.calendar, s.hintCalendar]],
    TEA: [["/demo/home", s.home, s.hintHome], ["/demo/courses", s.courses, s.hintCourses], ["/demo/calendar", s.calendar, s.hintCalendar], ["/demo/assignments", s.tasks, s.hintTasks]],
    ADM: [["/demo/home", s.home, s.hintHome], ["/demo/admin/users", s.users, s.hintPeople], ["/demo/calendar", s.calendar, s.hintCalendar], ["/demo/admin/enroll", s.enroll, s.hintTasks]],
  }[user.role] || [];
  const journey = `<nav class="journey" aria-label="${escapeHtml(s.jump)}">${jumps.map(([href, title, hint]) => `<a class="jump${path === href ? " on" : ""}" href="${href}"${path === href ? ` aria-current="page"` : ""}><strong>${escapeHtml(title)}</strong><small>${escapeHtml(hint)}</small></a>`).join("")}</nav>`;
  const childRail = user.role === "PAR" ? `<nav class="child-rail" aria-label="${escapeHtml(s.children)}">${kidsOf(db, user).map((kid) => {
    const courses = enrolled(db, kid.id);
    const pct = courses.length ? Math.round(courses.reduce((sum, item) => sum + progress(db, kid.id, item.courseId).pct, 0) / courses.length) : 0;
    const on = path === `/demo/children/${kid.id}`;
    return `<a class="child-pill${on ? " on" : ""}" href="/demo/children/${kid.id}"${on ? ` aria-current="page"` : ""}><span class="avatar">${escapeHtml(studentName(db, kid.id, lang).slice(0, 1))}</span><span><strong>${escapeHtml(studentName(db, kid.id, lang))}</strong><small>${escapeHtml(lang === "ar" ? kid.levelAr : kid.levelEn)} · ${pct}%</small></span></a>`;
  }).join("")}</nav>` : "";
  return `<!doctype html><html lang="${lang}" dir="${s.dir}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>${escapeHtml(title)} · NEXORA</title><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=IBM+Plex+Sans+Arabic:wght@400;600;700&family=Manrope:wght@600;700&display=swap"><link rel="stylesheet" href="/app.css"></head><body class="board role-${user.role === "STU" ? "student" : user.role === "PAR" ? "parent" : user.role === "TEA" ? "teacher" : "staff"}"><div class="shell"><aside class="side"><a class="brand" href="/demo/home">${logoMark()}<span class="lockup"><span class="lockup-main">${lang === "ar" ? "نيكسورا" : "Nexora"}</span><span class="lockup-sub">${escapeHtml(roleName)}</span></span></a><nav class="side-nav">${links}</nav><div class="side-user"><span class="avatar">${escapeHtml(nm(user, lang).slice(0, 1))}</span><span class="side-id"><strong>${escapeHtml(nm(user, lang))}</strong><small>${escapeHtml(roleName)}</small></span></div></aside><div class="shell-main"><div class="demo-bar"><form method="post" action="/demo/switch"><select name="userId" aria-label="${escapeHtml(s.switch)}" onchange="this.form.submit()">${options}</select></form><span class="chip ltr-field">${DEMO_TODAY}</span><a href="/lang?set=${other}&next=${encodeURIComponent(path)}">${lang === "ar" ? "English" : "العربية"}</a><form method="post" action="/demo/reset"><button class="btn small ghost" type="submit">${escapeHtml(s.reset)}</button></form></div>${journey}${childRail}<header class="hello-row"><div><p class="eyebrow">${escapeHtml(roleName)}</p><h1>${escapeHtml(heading)}</h1>${helloLead}</div><span class="avatar lg">${escapeHtml(nm(user, lang).slice(0, 1))}</span></header>${body}</div></div></body></html>`;
}

function nav(role, s) {
  const base = [["/demo/home", s.home], ["/demo/courses", s.courses], ["/demo/calendar", s.calendar]];
  if (role === "STU") return [...base, ["/demo/assignments", s.tasks], ["/demo/grades", s.grades], ["/demo/notifications", s.notes], ["/demo/profile", s.profile]];
  if (role === "PAR") return [["/demo/home", s.home], ["/demo/children", s.children], ["/demo/grades", s.grades], ["/demo/calendar", s.calendar], ["/demo/notifications", s.notes], ["/demo/plans", s.plans], ["/demo/profile", s.profile]];
  if (role === "TEA") return [...base, ["/demo/assignments", s.tasks], ["/demo/announcements", s.announce], ["/demo/notifications", s.notes], ["/demo/profile", s.profile]];
  return [["/demo/home", s.home], ["/demo/admin/users", s.users], ["/demo/admin/sessions", s.sessions], ["/demo/admin/enroll", s.enroll], ["/demo/plans", s.plans], ["/demo/reports", s.reports], ["/demo/notifications", s.notes]];
}
