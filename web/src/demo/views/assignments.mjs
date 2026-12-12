import { assignmentState, courseOf, courseTitle, courseToneOf, enrolled, nm, studentName, studentOfUser, teacherOfUser, visibleStudents } from "../queries.mjs";
import { statusLabel } from "./parts.mjs";
import { escapeHtml } from "../../shared/domain.mjs";

export function assignmentList(db, user, lang, s, url) {
  const teacher = user.role === "TEA" ? teacherOfUser(db, user.id) : null;
  const q = (url.searchParams.get("q") || "").trim().toLowerCase();
  const course = url.searchParams.get("course") || "";
  const state = url.searchParams.get("state") || "";
  let tasks = teacher ? db.assignments.filter((item) => item.teacherId === teacher.id) : db.assignments.filter((item) => visibleStudents(db, user).some((student) => enrolled(db, student.id).some((row) => row.courseId === item.courseId)));
  tasks = tasks.filter((task) => (!course || task.courseId === course) && (!state || assignmentState(db, task, user) === state) && (!q || nm(task, lang, "titleAr", "titleEn").toLowerCase().includes(q) || courseTitle(db, task.courseId, lang).toLowerCase().includes(q)));
  tasks.sort((a, b) => a.due.localeCompare(b.due));
  const states = ["open", "submitted", "graded", "overdue", "published"];
  const labels = { open: lang === "ar" ? "غير مُسلّم" : "Not submitted", submitted: s.submitted, graded: s.graded, overdue: lang === "ar" ? "متأخر" : "Overdue", published: lang === "ar" ? "منشور" : "Published" };
  const scope = teacher ? db.assignments.filter((task) => task.teacherId === teacher.id) : db.assignments.filter((task) => visibleStudents(db, user).some((student) => enrolled(db, student.id).some((row) => row.courseId === task.courseId)));
  const summary = ["open", "submitted", "graded", "overdue"].map((item) => {
    const count = scope.filter((task) => assignmentState(db, task, user) === item).length;
    return [count, labels[item]];
  });
  const months = lang === "ar" ? ["كانون الثاني", "شباط", "آذار", "نيسان", "أيار", "حزيران", "تموز", "آب", "أيلول", "تشرين الأول", "تشرين الثاني", "كانون الأول"] : ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  const hrefFor = (nextState) => {
    const params = new URLSearchParams();
    if (q) params.set("q", q);
    if (course) params.set("course", course);
    if (nextState) params.set("state", nextState);
    const text = params.toString();
    return text ? `/demo/assignments?${text}` : "/demo/assignments";
  };
  const create = teacher ? `<form class="panel task-create" method="post" action="/demo/assignments"><h2>${escapeHtml(s.create)}</h2><select name="courseId">${db.courses.filter((item) => item.teacherId === teacher.id).map((item) => `<option value="${item.id}">${escapeHtml(nm(item, lang, "titleAr", "titleEn"))}</option>`).join("")}</select><input name="title" required placeholder="${escapeHtml(s.tasks)}"><input name="due" type="date" value="2026-12-20"><button class="btn" type="submit">${escapeHtml(s.save)}</button></form>` : "";
  const filters = `<form class="filter-bar" method="get" action="/demo/assignments"><input name="q" value="${escapeHtml(q)}" placeholder="${escapeHtml(s.search)}"><select name="course"><option value="">${escapeHtml(s.all)}</option>${db.courses.map((item) => `<option value="${item.id}"${item.id === course ? " selected" : ""}>${escapeHtml(nm(item, lang, "titleAr", "titleEn"))}</option>`).join("")}</select><select name="state"><option value="">${escapeHtml(s.all)}</option>${states.map((item) => `<option value="${item}"${item === state ? " selected" : ""}>${escapeHtml(labels[item])}</option>`).join("")}</select><button class="btn small" type="submit">${escapeHtml(s.filter)}</button></form>`;
  const cards = tasks.map((task) => {
    const current = assignmentState(db, task, user);
    const submission = user.role === "STU" ? db.submissions.find((item) => item.assignmentId === task.id && item.studentId === studentOfUser(db, user.id)?.id) : null;
    const subject = courseOf(db, task.courseId)?.subjectId;
    const tone = subject === "SUB-MATH" ? "math" : subject === "SUB-PHY" ? "phys" : "prog";
    const day = Number(task.due.slice(8));
    const month = months[Number(task.due.slice(5, 7)) - 1] || task.due;
    const score = submission?.grade != null ? `${submission.grade}/${task.max}` : "—";
    return `<a class="task-card tone-${tone} is-${current}" href="/demo/assignments/${task.id}"><span class="due-mark"><b class="ltr-field">${day}</b><small>${escapeHtml(month)}</small></span><span class="task-copy"><strong>${escapeHtml(nm(task, lang, "titleAr", "titleEn"))}</strong><small>${escapeHtml(courseTitle(db, task.courseId, lang))}</small></span><span class="task-meta"><span class="chip state-${current}">${escapeHtml(labels[current])}</span><b class="ltr-field">${escapeHtml(score)}</b></span></a>`;
  }).join("");
  const stats = `<section class="stats">${summary.map(([count, label], index) => {
    const key = ["open", "submitted", "graded", "overdue"][index];
    return `<a class="stat${state === key ? " on" : ""}" href="${hrefFor(state === key ? "" : key)}"><b class="ltr-field">${escapeHtml(String(count))}</b><span>${escapeHtml(label)}</span></a>`;
  }).join("")}</section>`;
  return `${stats}<section class="panel block task-filters">${filters}</section>${create}${cards ? `<div class="task-board">${cards}</div>` : `<section class="empty"><h2>${escapeHtml(s.empty)}</h2></section>`}`;
}

export function taskPage(db, user, task, lang, s) {
  const student = user.role === "STU" ? studentOfUser(db, user.id) : null;
  const mine = student ? db.submissions.find((item) => item.assignmentId === task.id && item.studentId === student.id) : null;
  const submit = student && mine?.status !== "graded" ? `<form method="post" action="/demo/assignments/${task.id}/submit"><label>${escapeHtml(s.answer)}</label><textarea name="answer" required>${escapeHtml(mine?.answer || "")}</textarea><button class="btn" type="submit">${escapeHtml(s.submit)}</button></form>` : "";
  const mineView = mine ? `<p><span class="chip">${escapeHtml(statusLabel(s, mine.status))}</span> ${mine.grade != null ? `<strong class="ltr-field">${mine.grade}/${task.max}</strong>` : ""}</p><p>${escapeHtml(lang === "ar" ? mine.feedbackAr : mine.feedbackEn)}</p>` : "";
  const reviews = user.role === "TEA" ? `<div class="review-list">${db.submissions.filter((item) => item.assignmentId === task.id).map((item) => `<form class="review-card" method="post" action="/demo/submissions/${item.id}/grade"><div class="review-head"><span class="avatar">${escapeHtml(studentName(db, item.studentId, lang).slice(0, 1))}</span><div><strong>${escapeHtml(studentName(db, item.studentId, lang))}</strong><span class="chip state-${item.status === "graded" ? "graded" : "submitted"}">${escapeHtml(item.status === "graded" ? s.graded : s.submitted)}</span></div></div><blockquote class="answer-box">${escapeHtml(item.answer || "")}</blockquote><div class="review-grid"><label>${escapeHtml(s.grade)}<input name="grade" type="number" min="0" max="${task.max}" value="${item.grade ?? ""}" required></label><label>${escapeHtml(s.feedback)}<input name="feedback" value="${escapeHtml(lang === "ar" ? item.feedbackAr || "" : item.feedbackEn || item.feedbackAr || "")}" placeholder="${escapeHtml(s.feedback)}"></label><button class="btn" type="submit">${escapeHtml(s.publish)}</button></div></form>`).join("")}</div>` : "";
  const months = lang === "ar" ? ["كانون الثاني", "شباط", "آذار", "نيسان", "أيار", "حزيران", "تموز", "آب", "أيلول", "تشرين الأول", "تشرين الثاني", "كانون الأول"] : ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  const subject = courseOf(db, task.courseId)?.subjectId;
  const tone = subject === "SUB-MATH" ? "math" : subject === "SUB-PHY" ? "phys" : "prog";
  return `<article class="task-card tone-${tone} task-detail"><span class="due-mark"><b class="ltr-field">${Number(task.due.slice(8))}</b><small>${escapeHtml(months[Number(task.due.slice(5, 7)) - 1] || "")}</small></span><span class="task-copy"><p class="eyebrow"><a href="/demo/courses/${task.courseId}">${escapeHtml(courseTitle(db, task.courseId, lang))}</a></p><h2>${escapeHtml(nm(task, lang, "titleAr", "titleEn"))}</h2><p>${escapeHtml(lang === "ar" ? task.descriptionAr : task.descriptionEn)}</p></span></article>${mineView || submit ? `<section class="panel block">${mineView}${submit}</section>` : ""}${reviews}<p><a class="more" href="/demo/assignments">${escapeHtml(s.back)}</a></p>`;
}

export function gradeList(db, user, lang, s, url) {
  const course = url.searchParams.get("course") || "";
  const child = url.searchParams.get("child") || "";
  const people = user.role === "PAR" ? visibleStudents(db, user) : user.role === "STU" ? [studentOfUser(db, user.id)].filter(Boolean) : [];
  const chosen = child ? people.filter((item) => item.id === child) : people;
  const rows = db.submissions.filter((item) => chosen.some((student) => student.id === item.studentId) && (item.status === "graded" || item.status === "submitted"));
  const visible = rows.filter((item) => {
    const task = db.assignments.find((row) => row.id === item.assignmentId);
    return task && (!course || task.courseId === course);
  });
  const published = visible.filter((item) => item.status === "graded" && item.grade != null);
  const waiting = visible.filter((item) => item.status !== "graded");
  const average = published.length ? Math.round(published.reduce((sum, item) => sum + item.grade, 0) / published.length) : 0;
  const best = published.length ? Math.max(...published.map((item) => item.grade)) : 0;
  const courses = [...new Map(rows.map((item) => db.assignments.find((row) => row.id === item.assignmentId)).filter(Boolean).map((task) => [task.courseId, courseOf(db, task.courseId)])).values()];
  const href = (nextCourse, nextChild) => {
    const params = new URLSearchParams();
    if (nextCourse) params.set("course", nextCourse);
    if (nextChild) params.set("child", nextChild);
    const text = params.toString();
    return text ? `/demo/grades?${text}` : "/demo/grades";
  };
  const chips = `<nav class="chips"><a class="filter-chip" href="${href("", child)}"${course ? "" : ` aria-current="true"`}>${escapeHtml(s.all)}</a>${courses.map((item) => `<a class="filter-chip" href="${href(item.id, child)}"${item.id === course ? ` aria-current="true"` : ""}>${escapeHtml(nm(item, lang, "titleAr", "titleEn"))}</a>`).join("")}</nav>`;
  const kids = user.role === "PAR" ? `<nav class="chips">${people.map((item) => `<a class="filter-chip" href="${href(course, item.id === child ? "" : item.id)}"${item.id === child ? ` aria-current="true"` : ""}>${escapeHtml(studentName(db, item.id, lang))}</a>`).join("")}</nav>` : "";
  const cards = visible.sort((a, b) => (b.grade ?? -1) - (a.grade ?? -1)).map((item) => {
    const task = db.assignments.find((row) => row.id === item.assignmentId);
    const tone = courseToneOf(courseOf(db, task.courseId));
    const score = item.status === "graded" && item.grade != null ? String(item.grade) : "—";
    const note = item.status === "graded" ? (lang === "ar" ? item.feedbackAr : item.feedbackEn) : (lang === "ar" ? "بانتظار نشر العلامة" : "Waiting for the grade to be published");
    const who = user.role === "PAR" ? `<small>${escapeHtml(studentName(db, item.studentId, lang))}</small>` : "";
    return `<a class="task-card tone-${tone} is-${item.status === "graded" ? "graded" : "submitted"}" href="/demo/assignments/${task.id}"><span class="due-mark"><b class="ltr-field">${escapeHtml(score)}</b><small class="ltr-field">${item.status === "graded" ? `/${task.max}` : escapeHtml(s.submitted)}</small></span><span class="task-copy"><strong>${escapeHtml(nm(task, lang, "titleAr", "titleEn"))}</strong><small>${escapeHtml(courseTitle(db, task.courseId, lang))}</small>${who}<small>${escapeHtml(note || "")}</small></span><span class="chip state-${item.status === "graded" ? "graded" : "submitted"}">${escapeHtml(item.status === "graded" ? s.graded : s.submitted)}</span></a>`;
  }).join("");
  const stats = `<section class="stats">${[[published.length ? `${average}%` : "—", lang === "ar" ? "المعدل" : "Average"], [published.length, s.graded], [waiting.length, lang === "ar" ? "بانتظار النشر" : "Waiting"], [best || "—", lang === "ar" ? "الأعلى" : "Highest"]].map(([value, label]) => `<article class="stat"><b class="ltr-field">${escapeHtml(String(value))}</b><span>${escapeHtml(label)}</span></article>`).join("")}</section>`;
  return `${stats}<section class="panel block task-filters">${kids}${chips}</section>${cards ? `<div class="task-board">${cards}</div>` : `<section class="empty"><h2>${escapeHtml(s.empty)}</h2><p><a class="btn" href="/demo/assignments">${escapeHtml(s.tasks)}</a></p></section>`}`;
}
