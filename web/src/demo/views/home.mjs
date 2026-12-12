import { attendanceRate, courseOf, courseTitle, enrolled, kidsOf, nextSession, nm, progress, studentName, studentOfUser, teacherOfUser, visibleSessions } from "../queries.mjs";
import { DEMO_TODAY } from "../seed.mjs";
import { kpis, meter, ring, statusLabel, weekday } from "./parts.mjs";
import { escapeHtml } from "../../shared/domain.mjs";

export function dashboard(db, user, lang, s) {
  if (user.role === "STU") return studentDash(db, user, lang, s);
  if (user.role === "PAR") return parentDash(db, user, lang, s);
  if (user.role === "TEA") return teacherDash(db, user, lang, s);
  return adminDash(db, lang, s);
}

function studentDash(db, user, lang, s) {
  const student = studentOfUser(db, user.id);
  const mine = enrolled(db, student.id);
  const upcoming = visibleSessions(db, user).filter((item) => item.date >= DEMO_TODAY && item.status !== "cancelled").slice(0, 4);
  const pending = db.assignments.filter((task) => mine.some((item) => item.courseId === task.courseId) && !db.submissions.some((sub) => sub.assignmentId === task.id && sub.studentId === student.id)).sort((a, b) => a.due.localeCompare(b.due));
  const overall = mine.length ? Math.round(mine.reduce((sum, item) => sum + progress(db, student.id, item.courseId).pct, 0) / mine.length) : 0;
  const current = [...mine].sort((a, b) => progress(db, student.id, b.courseId).pct - progress(db, student.id, a.courseId).pct)[0];
  const currentInfo = current ? progress(db, student.id, current.courseId) : null;
  const course = current ? courseOf(db, current.courseId) : null;
  const path = course ? `<article class="path-card"><div><p class="eyebrow">${escapeHtml(s.currentPath)}</p><h2>${escapeHtml(nm(course, lang, "titleAr", "titleEn"))}</h2><p class="muted">${escapeHtml(nm(course, lang, "levelAr", "levelEn"))} · ${currentInfo.done}/${currentInfo.total}</p>${meter(currentInfo.pct)}<p class="ltr-field path-pct">${currentInfo.pct}%</p><a class="btn" href="/demo/courses/${course.id}">${escapeHtml(s.continue)}</a></div><div class="path-art" aria-hidden="true"><strong class="ltr-field">${currentInfo.pct}%</strong><span>${escapeHtml(nm(course, lang, "levelAr", "levelEn"))}</span></div></article>` : `<section class="panel block"><p>${escapeHtml(s.empty)}</p></section>`;
  const sessions = upcoming.map((item) => `<a class="session-row" href="/demo/sessions/${item.id}"><b class="ltr-field">${escapeHtml(item.start)}</b><span>${escapeHtml(courseTitle(db, item.courseId, lang))}<small>${escapeHtml(weekday(item.date, lang))}</small></span></a>`).join("") || `<p>${escapeHtml(s.empty)}</p>`;
  const next = pending[0] ? `<a class="next-task" href="/demo/assignments/${pending[0].id}"><strong>${escapeHtml(nm(pending[0], lang, "titleAr", "titleEn"))}</strong><small class="ltr-field">${escapeHtml(pending[0].due)}</small></a>` : `<p>${escapeHtml(s.empty)}</p>`;
  return `${kpis([[overall + "%", s.progress, "/demo/courses"], [mine.length, s.courses, "/demo/courses"], [pending.length, s.tasks, "/demo/assignments"], [attendanceRate(db, student.id) + "%", s.attendance, "/demo/calendar"]])}<div class="studio">${path}<section class="panel block"><h2>${escapeHtml(s.upcoming)}</h2>${sessions}<p><a class="more" href="/demo/calendar">${escapeHtml(s.calendar)}</a></p></section></div><div class="studio studio-bottom"><section class="panel block"><h2>${escapeHtml(s.performance)}</h2><div class="rings">${mine.map((item) => ring(progress(db, student.id, item.courseId).pct, courseTitle(db, item.courseId, lang), `/demo/courses/${item.courseId}`)).join("") || `<p>${escapeHtml(s.empty)}</p>`}</div></section><section class="panel block"><h2>${escapeHtml(s.nextTask)}</h2>${next}<p><a class="more" href="/demo/assignments">${escapeHtml(s.tasks)}</a> <a class="more" href="/demo/grades">${escapeHtml(s.grades)}</a></p></section></div>`;
}

export function parentDash(db, user, lang, s) {
  const kids = kidsOf(db, user);
  const notes = db.notifications.filter((item) => item.userId === user.id && !item.read);
  const upcoming = visibleSessions(db, user).filter((item) => item.date >= DEMO_TODAY && item.status !== "cancelled").slice(0, 4);
  const average = kids.length ? Math.round(kids.reduce((sum, kid) => {
    const courses = enrolled(db, kid.id);
    return sum + (courses.length ? courses.reduce((inner, item) => inner + progress(db, kid.id, item.courseId).pct, 0) / courses.length : 0);
  }, 0) / kids.length) : 0;
  const cards = kids.map((kid, index) => {
    const courses = enrolled(db, kid.id);
    const pct = courses.length ? Math.round(courses.reduce((sum, item) => sum + progress(db, kid.id, item.courseId).pct, 0) / courses.length) : 0;
    const coming = courses.map((item) => nextSession(db, item.courseId)).filter(Boolean).sort((a, b) => a.date.localeCompare(b.date) || a.start.localeCompare(b.start))[0];
    return `<a class="kid-card family-card" style="animation-delay:${index * 70}ms" href="/demo/children/${kid.id}"><span class="avatar lg">${escapeHtml(studentName(db, kid.id, lang).slice(0, 1))}</span><strong>${escapeHtml(studentName(db, kid.id, lang))}</strong><small>${escapeHtml(lang === "ar" ? kid.levelAr : kid.levelEn)}</small>${meter(pct)}<b class="ltr-field">${pct}%</b><span>${escapeHtml(s.attendance)} ${attendanceRate(db, kid.id)}%</span><small>${coming ? `${escapeHtml(weekday(coming.date, lang))} · ${escapeHtml(coming.start)}` : escapeHtml(s.empty)}</small></a>`;
  }).join("");
  const lines = kids.flatMap((kid) => enrolled(db, kid.id).map((item) => {
    const info = progress(db, kid.id, item.courseId);
    return `<a class="bar-line" href="/demo/courses/${item.courseId}"><span>${escapeHtml(studentName(db, kid.id, lang))}<small>${escapeHtml(courseTitle(db, item.courseId, lang))}</small></span>${meter(info.pct)}<b class="ltr-field">${info.pct}%</b></a>`;
  })).join("");
  const sessions = upcoming.map((item) => `<a class="session-row" href="/demo/sessions/${item.id}"><b class="ltr-field">${escapeHtml(item.start)}</b><span>${escapeHtml(courseTitle(db, item.courseId, lang))}<small>${escapeHtml(weekday(item.date, lang))}</small></span></a>`).join("");
  return `${kpis([[kids.length, s.children, "/demo/children"], [average + "%", s.progress, "/demo/grades"], [upcoming.length, s.sessions, "/demo/calendar"], [notes.length, s.notes, "/demo/notifications"]])}<div class="kid-row">${cards}</div><div class="studio"><section class="panel block"><h2>${escapeHtml(s.performance)}</h2>${lines || `<p>${escapeHtml(s.empty)}</p>`}</section><section class="panel block"><h2>${escapeHtml(s.upcoming)}</h2>${sessions || `<p>${escapeHtml(s.empty)}</p>`}<h2>${escapeHtml(s.activity)}</h2>${notes.slice(0, 3).map((item) => `<a class="bar-line" href="/demo/notifications"><span>${escapeHtml(nm(item, lang, "titleAr", "titleEn"))}<small>${escapeHtml(nm(item, lang, "messageAr", "messageEn"))}</small></span></a>`).join("") || `<p>${escapeHtml(s.empty)}</p>`}</section></div>`;
}

function teacherDash(db, user, lang, s) {
  const teacher = teacherOfUser(db, user.id);
  const courses = db.courses.filter((item) => item.teacherId === teacher.id);
  const students = new Set(courses.flatMap((course) => db.enrollments.filter((item) => item.courseId === course.id).map((item) => item.studentId)));
  const today = visibleSessions(db, user).filter((item) => item.date === DEMO_TODAY);
  const week = visibleSessions(db, user).filter((item) => item.date >= DEMO_TODAY && item.date <= "2026-12-13");
  const pending = db.submissions.filter((item) => item.status === "submitted" && db.assignments.some((task) => task.id === item.assignmentId && task.teacherId === teacher.id));
  const marked = db.attendance.filter((item) => db.sessions.some((session) => session.id === item.sessionId && session.teacherId === teacher.id));
  const rate = marked.length ? Math.round((marked.filter((item) => item.status !== "absent").length / marked.length) * 100) : 0;
  const waiting = lang === "ar" ? "بانتظار التقييم" : "Waiting for a grade";
  const cards = courses.map((course, index) => {
    const roster = db.enrollments.filter((item) => item.courseId === course.id).length;
    const coming = nextSession(db, course.id);
    const queue = pending.filter((item) => db.assignments.find((task) => task.id === item.assignmentId)?.courseId === course.id).length;
    const subject = db.subjects.find((item) => item.id === course.subjectId);
    return `<a class="kid-card teach-card" style="animation-delay:${index * 70}ms" href="/demo/courses/${course.id}"><span class="chip">${escapeHtml(nm(subject, lang))}</span><strong>${escapeHtml(nm(course, lang, "titleAr", "titleEn"))}</strong><b class="ltr-field">${roster}</b><span>${escapeHtml(lang === "ar" ? "طلاب" : "Students")}</span><small>${coming ? `${escapeHtml(weekday(coming.date, lang))} · ${escapeHtml(coming.start)}` : escapeHtml(s.empty)}</small><small>${queue} ${escapeHtml(waiting)}</small></a>`;
  }).join("");
  const sessions = today.map((item) => `<a class="session-row" href="/demo/sessions/${item.id}"><b class="ltr-field">${escapeHtml(item.start)}</b><span>${escapeHtml(courseTitle(db, item.courseId, lang))}<small>${escapeHtml(statusLabel(s, item.status))}</small></span></a>`).join("");
  const queue = pending.slice(0, 5).map((item) => {
    const task = db.assignments.find((row) => row.id === item.assignmentId);
    return `<a class="session-row" href="/demo/assignments/${task.id}"><b>${escapeHtml(studentName(db, item.studentId, lang).slice(0, 1))}</b><span>${escapeHtml(studentName(db, item.studentId, lang))}<small>${escapeHtml(nm(task, lang, "titleAr", "titleEn"))}</small></span></a>`;
  }).join("");
  return `${kpis([[courses.length, s.courses, "/demo/courses"], [students.size, lang === "ar" ? "الطلاب" : "Students", "/demo/courses"], [today.length, lang === "ar" ? "حصص اليوم" : "Today", "/demo/calendar"], [pending.length, waiting, "/demo/assignments"]])}<div class="kid-row">${cards}</div><div class="studio"><section class="panel block"><h2>${escapeHtml(s.upcoming)}</h2>${sessions || `<p>${escapeHtml(s.empty)}</p>`}<p><a class="btn" href="/demo/calendar">${escapeHtml(s.calendar)}</a></p></section><section class="panel block"><h2>${escapeHtml(waiting)}</h2>${queue || `<p>${escapeHtml(s.empty)}</p>`}<p class="muted">${escapeHtml(lang === "ar" ? `جلسات هذا الأسبوع: ${week.length} · الحضور ${rate}%` : `Sessions this week: ${week.length} · attendance ${rate}%`)}</p></section></div>`;
}

function adminDash(db, lang, s) {
  const revenue = db.payments.filter((item) => item.status === "paid").reduce((sum, item) => sum + item.amount, 0);
  const pendingPay = db.payments.filter((item) => item.status === "pending").length;
  const upcoming = db.sessions.filter((item) => item.date >= DEMO_TODAY && item.status !== "cancelled").slice(0, 5);
  const bars = db.subjects.map((subject) => {
    const count = db.enrollments.filter((item) => courseOf(db, item.courseId)?.subjectId === subject.id).length;
    return { subject, count };
  });
  const max = Math.max(...bars.map((item) => item.count), 1);
  const chart = bars.map((item) => `<div class="vbar"><span style="height:${Math.round((item.count / max) * 100)}%"></span><small>${escapeHtml(nm(item.subject, lang))}</small><b class="ltr-field">${item.count}</b></div>`).join("");
  return `${kpis([[db.students.length, lang === "ar" ? "الطلاب" : "Students"], [db.teachers.length, lang === "ar" ? "المعلمون" : "Teachers"], [db.courses.length, s.courses], [pendingPay, s.pending]])}<div class="studio"><section class="panel block"><h2>${escapeHtml(s.enroll)}</h2><div class="vbars">${chart}</div><p class="muted">${escapeHtml(s.simulated)}</p></section><section class="panel block"><h2>${escapeHtml(s.sessions)}</h2>${upcoming.map((item) => `<a class="session-row" href="/demo/sessions/${item.id}"><b class="ltr-field">${escapeHtml(item.start)}</b><span>${escapeHtml(courseTitle(db, item.courseId, lang))}<small>${escapeHtml(weekday(item.date, lang))}</small></span></a>`).join("")}<p class="price">${escapeHtml(revenue.toLocaleString("en-GB"))} SYP</p><p><a class="btn small" href="/demo/admin/users">${escapeHtml(s.users)}</a></p></section></div>`;
}
