import { courseName } from "../queries.mjs";
import { calendarBlock, courseRows, monthView } from "./calendar.mjs";
import { bySession, monthDay, stat, welcome } from "./common.mjs";
import { paymentsBlock } from "./payments.mjs";
import { escapeHtml } from "../../shared/domain.mjs";
import { t } from "../../shared/i18n.mjs";
import { icon } from "../../shared/ui.mjs";

export function learnHome(db, user, lang, url, pageView = "home") {
  const s = t(lang);
  const mine = db.enrollments.filter((item) => item.studentId === user.id);
  const ids = new Set(mine.map((item) => item.courseId));
  const month = monthView(url);
  const sessions = (db.lessons || []).filter((item) => ids.has(item.courseId));
  const monthSessions = sessions.filter((item) => item.date.startsWith(month.ym));
  const waiting = db.payments.filter((item) => item.studentId === user.id && item.status === "submitted").length;
  const minor = user.minor ? `<div class="alert info">${escapeHtml(s.minorPay)}</div>` : "";
  const courses = mine.length ? courseRows(db, [...ids], sessions, month, lang, s) : `<section class="empty"><div class="empty-icon">${icon("book")}</div><h2>${escapeHtml(s.noEnroll)}</h2><p>${escapeHtml(s.emptyLead)}</p><p class="actions"><a class="btn" href="/courses">${escapeHtml(s.courses)}</a></p></section>`;
  const cal = calendarBlock(db, sessions, month, lang, "/student/schedule", s);
  const history = paymentsBlock(db, db.payments.filter((item) => item.studentId === user.id), lang, s, false) || `<section class="empty"><h2>${escapeHtml(s.myPayments)}</h2><p>${escapeHtml(s.noneYet)}</p></section>`;
  const listBlock = mine.length ? `<section class="panel block"><h2>${escapeHtml(s.yourCourses)}</h2><div class="lesson-list">${courses}</div></section>` : courses;
  if (pageView === "schedule") return `<div class="desk">${welcome(s, user, lang, s.navSchedule)}${cal}</div>`;
  if (pageView === "payments") return `<div class="desk">${welcome(s, user, lang, s.navPayments)}${history}</div>`;
  return `<div class="desk">${welcome(s, user, lang, s.yourCourses)}${minor}<section class="stats">${stat(mine.length, s.openCourses)}${stat(monthSessions.filter((item) => item.date >= month.today).length, s.upcoming)}${stat(waiting, s.waitingPay)}</section>${listBlock}<p class="actions"><a class="btn secondary" href="/student/schedule">${escapeHtml(s.navSchedule)}</a><a class="btn" href="/courses">${escapeHtml(s.courses)}</a></p></div>`;
}

export function familyHome(db, user, lang, url, pageView = "home") {
  const s = t(lang);
  const kids = db.links.filter((item) => item.parentId === user.id && item.status === "active").map((item) => db.users.find((row) => row.id === item.studentId)).filter(Boolean);
  const month = monthView(url);
  const kidIds = new Set(kids.map((kid) => kid.id));
  const enrolled = db.enrollments.filter((item) => kidIds.has(item.studentId));
  const courseIds = new Set(enrolled.map((item) => item.courseId));
  const sessions = (db.lessons || []).filter((item) => courseIds.has(item.courseId));
  const monthSessions = sessions.filter((item) => item.date.startsWith(month.ym));
  const waiting = db.payments.filter((item) => item.payerId === user.id && item.status === "submitted").length;
  const cards = kids.map((kid) => {
    const own = enrolled.filter((item) => item.studentId === kid.id);
    const next = (db.lessons || []).filter((item) => own.some((row) => row.courseId === item.courseId) && item.date >= month.today).sort(bySession)[0];
    const line = next ? `${escapeHtml(courseName(db, next.courseId, lang))} · ${escapeHtml(monthDay(next.date, lang))} · <span class="ltr-field">${escapeHtml(next.time)}</span>` : escapeHtml(s.noSession);
    return `<article class="lesson-row"><span class="avatar">${escapeHtml(String(kid.name || "ن").slice(0, 1))}</span><span><strong>${escapeHtml(kid.name)}</strong><small class="ltr-field">${escapeHtml(kid.email)}</small><small>${escapeHtml(s.nextSession)}: ${line}</small></span><a class="more" href="/courses">${escapeHtml(s.payCourse)}</a></article>`;
  }).join("");
  const list = kids.length ? `<section class="panel block"><h2>${escapeHtml(s.children)}</h2><div class="lesson-list">${cards}</div></section>` : `<section class="empty"><div class="empty-icon">${icon("people")}</div><h2>${escapeHtml(s.noKids)}</h2><p>${escapeHtml(s.orgOnly)}</p></section>`;
  const cal = calendarBlock(db, sessions, month, lang, "/parent/schedule", s);
  const history = paymentsBlock(db, db.payments.filter((item) => item.payerId === user.id), lang, s, true) || `<section class="empty"><h2>${escapeHtml(s.myPayments)}</h2><p>${escapeHtml(s.noneYet)}</p></section>`;
  if (pageView === "schedule") return `<div class="desk">${welcome(s, user, lang, s.navSchedule)}${cal}</div>`;
  if (pageView === "payments") return `<div class="desk">${welcome(s, user, lang, s.navPayments)}${history}</div>`;
  return `<div class="desk">${welcome(s, user, lang, s.kidsLead)}<section class="stats">${stat(kids.length, s.children)}${stat(enrolled.length, s.openCourses)}${stat(monthSessions.filter((item) => item.date >= month.today).length, s.upcoming)}${stat(waiting, s.waitingPay)}</section>${list}<p class="actions"><a class="btn secondary" href="/parent/schedule">${escapeHtml(s.navSchedule)}</a><a class="btn" href="/courses">${escapeHtml(s.payCourse)}</a></p></div>`;
}

export function teachHome(db, user, lang, url, pageView = "home") {
  const s = t(lang);
  const month = monthView(url);
  const sessions = db.lessons || [];
  const monthSessions = sessions.filter((item) => item.date.startsWith(month.ym));
  const students = new Set(db.enrollments.map((item) => item.studentId));
  const courses = db.courses.filter((item) => item.published);
  const list = `<section class="panel block"><h2>${escapeHtml(s.courses)}</h2><div class="lesson-list">${courseRows(db, courses.map((item) => item.id), sessions, month, lang, s)}</div><p class="help">${escapeHtml(s.sampleSchedule)}</p></section>`;
  const cal = calendarBlock(db, sessions, month, lang, "/teacher/schedule", s);
  if (pageView === "schedule") return `<div class="desk">${welcome(s, user, lang, s.navSchedule)}${cal}</div>`;
  if (pageView === "courses") return `<div class="desk">${welcome(s, user, lang, s.navMyCourses)}${list}</div>`;
  return `<div class="desk">${welcome(s, user, lang, s.workspaceLead)}<section class="stats">${stat(courses.length, s.publishedCourses)}${stat(students.size, s.allStudents)}${stat(monthSessions.filter((item) => item.date >= month.today).length, s.upcoming)}${stat(monthSessions.filter((item) => item.date < month.today).length, s.doneSessions)}</section><p class="actions"><a class="btn secondary" href="/teacher/schedule">${escapeHtml(s.navSchedule)}</a><a class="btn" href="/teacher/courses">${escapeHtml(s.navMyCourses)}</a></p></div>`;
}
