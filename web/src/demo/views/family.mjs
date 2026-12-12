import { attendanceRate, courseTitle, enrolled, nm } from "../queries.mjs";
import { DEMO_TODAY } from "../seed.mjs";
import { parentDash } from "./home.mjs";
import { courseLine, kpis, weekday } from "./parts.mjs";
import { escapeHtml } from "../../shared/domain.mjs";

export function childList(db, user, lang, s) { return parentDash(db, user, lang, s); }

export function childPage(db, student, lang, s) {
  const courses = enrolled(db, student.id);
  const grades = db.submissions.filter((item) => item.studentId === student.id && item.status === "graded");
  const absents = db.attendance.filter((item) => item.studentId === student.id && item.status === "absent");
  const upcoming = db.sessions.filter((item) => courses.some((row) => row.courseId === item.courseId) && item.date >= DEMO_TODAY && item.status !== "cancelled");
  const overdue = db.assignments.filter((task) => courses.some((row) => row.courseId === task.courseId) && task.due < DEMO_TODAY && !db.submissions.some((item) => item.assignmentId === task.id && item.studentId === student.id));
  const gradeRows = grades.map((item) => { const task = db.assignments.find((row) => row.id === item.assignmentId); return `<a class="bar-line" href="/demo/assignments/${task.id}"><span>${escapeHtml(nm(task, lang, "titleAr", "titleEn"))}<small>${escapeHtml(courseTitle(db, task.courseId, lang))}</small></span><b class="ltr-field">${item.grade}/${task.max}</b></a>`; }).join("");
  const sessionRows = upcoming.map((item) => `<a class="session-row" href="/demo/sessions/${item.id}"><b class="ltr-field">${escapeHtml(item.start)}</b><span>${escapeHtml(courseTitle(db, item.courseId, lang))}<small>${escapeHtml(weekday(item.date, lang))}</small></span></a>`).join("");
  return `${kpis([[attendanceRate(db, student.id) + "%", s.attendance, "/demo/calendar"], [courses.length, s.courses, "/demo/courses"], [grades.length, s.grades, `/demo/grades?child=${student.id}`], [overdue.length, lang === "ar" ? "واجبات متأخرة" : "Overdue", "/demo/assignments"]])}<div class="studio"><section class="panel block"><h2>${escapeHtml(s.courses)}</h2>${courses.map((item) => courseLine(db, student.id, item.courseId, lang, s)).join("") || `<p>${escapeHtml(s.empty)}</p>`}<h2>${escapeHtml(s.grades)}</h2>${gradeRows || `<p>${escapeHtml(s.empty)}</p>`}</section><section class="panel block"><h2>${escapeHtml(s.sessions)}</h2>${sessionRows || `<p>${escapeHtml(s.empty)}</p>`}<h2>${escapeHtml(s.attendance)}</h2>${absents.map((item) => `<p>${escapeHtml(db.sessions.find((row) => row.id === item.sessionId)?.date || "")} · ${escapeHtml(s.absent)}</p>`).join("") || `<p>${escapeHtml(s.empty)}</p>`}</section></div>`;
}
