import { courseTitle, nm, studentName, userOf } from "../queries.mjs";
import { DEMO_TODAY } from "../seed.mjs";
import { statusLabel, table } from "./parts.mjs";
import { escapeHtml } from "../../shared/domain.mjs";

export function userAdmin(db, lang, s, url) {
  const role = url.searchParams.get("role") || "";
  const q = (url.searchParams.get("q") || "").trim().toLowerCase();
  const people = db.users.filter((item) => (!role || item.role === role) && (!q || nm(item, lang).toLowerCase().includes(q) || item.email.includes(q)));
  return `<form class="filter-bar" method="get"><input name="q" value="${escapeHtml(q)}" placeholder="${escapeHtml(s.search)}"><select name="role"><option value="">${escapeHtml(s.all)}</option>${["STU", "PAR", "TEA", "ADM"].map((item) => `<option${item === role ? " selected" : ""}>${item}</option>`).join("")}</select><button class="btn small">${escapeHtml(s.filter)}</button></form>${table([lang === "ar" ? "الاسم" : "Name", s.status, ""], people.map((item) => `<tr><td>${escapeHtml(nm(item, lang))}<small class="ltr-field">${escapeHtml(item.email)}</small></td><td>${escapeHtml(item.status)}</td><td><form method="post" action="/demo/admin/users/${item.id}"><select name="status"><option${item.status === "active" ? " selected" : ""}>active</option><option${item.status === "suspended" ? " selected" : ""}>suspended</option></select><button class="btn small" type="submit">${escapeHtml(s.save)}</button></form></td></tr>`))}`;
}

export function sessionAdmin(db, lang, s) {
  return `<form class="panel" method="post" action="/demo/sessions"><h2>${escapeHtml(s.create)}</h2><select name="courseId">${db.courses.map((item) => `<option value="${item.id}">${escapeHtml(nm(item, lang, "titleAr", "titleEn"))}</option>`).join("")}</select><select name="teacherId">${db.teachers.map((item) => `<option value="${item.id}">${escapeHtml(nm(userOf(db, item.userId), lang))}</option>`).join("")}</select><input name="date" type="date" value="${DEMO_TODAY}" required><input name="start" type="time" value="16:00" required><button class="btn" type="submit">${escapeHtml(s.save)}</button></form>${table([s.course, lang === "ar" ? "الموعد" : "When", s.status, ""], db.sessions.map((item) => `<tr><td>${escapeHtml(courseTitle(db, item.courseId, lang))}</td><td class="ltr-field">${escapeHtml(item.date)} ${escapeHtml(item.start)}</td><td>${escapeHtml(statusLabel(s, item.status))}</td><td><a href="/demo/sessions/${item.id}">${escapeHtml(s.open)}</a></td></tr>`))}`;
}

export function enrollAdmin(db, lang, s) {
  return `<form class="panel" method="post" action="/demo/admin/enroll"><select name="studentId">${db.students.map((item) => `<option value="${item.id}">${escapeHtml(studentName(db, item.id, lang))}</option>`).join("")}</select><select name="courseId">${db.courses.map((item) => `<option value="${item.id}">${escapeHtml(nm(item, lang, "titleAr", "titleEn"))}</option>`).join("")}</select><button class="btn" type="submit">${escapeHtml(s.save)}</button></form>${table([lang === "ar" ? "الطالب" : "Student", s.course], db.enrollments.map((item) => `<tr><td>${escapeHtml(studentName(db, item.studentId, lang))}</td><td><a href="/demo/courses/${item.courseId}">${escapeHtml(courseTitle(db, item.courseId, lang))}</a></td></tr>`))}`;
}

export function reportPage(db, lang, s, url) {
  const rows = db.courses.map((course) => {
    const students = db.enrollments.filter((item) => item.courseId === course.id);
    const grades = db.submissions.filter((item) => item.status === "graded" && db.assignments.some((task) => task.id === item.assignmentId && task.courseId === course.id));
    const avg = grades.length ? Math.round(grades.reduce((sum, item) => sum + item.grade, 0) / grades.length) : 0;
    const present = db.attendance.filter((item) => item.status !== "absent" && db.sessions.some((session) => session.id === item.sessionId && session.courseId === course.id));
    const all = db.attendance.filter((item) => db.sessions.some((session) => session.id === item.sessionId && session.courseId === course.id));
    return `<tr><td>${escapeHtml(nm(course, lang, "titleAr", "titleEn"))}</td><td class="ltr-field">${students.length}</td><td class="ltr-field">${avg}</td><td class="ltr-field">${all.length ? Math.round((present.length / all.length) * 100) : 0}%</td></tr>`;
  });
  const csv = ["course,students,avg,attendance", ...db.courses.map((course) => course.id)].join("\n");
  const show = url.searchParams.get("export") === "1";
  return `${table([s.course, lang === "ar" ? "الطلاب" : "Students", s.grade, s.attendance], rows)}<p><a class="btn secondary" href="/demo/reports?export=1">${escapeHtml(s.export)}</a></p>${show ? `<pre class="path-box">${escapeHtml(csv)}\n${escapeHtml(s.exported)}</pre>` : ""}`;
}
