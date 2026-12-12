import { courseOf, courseTitle, courseToneOf, enrolled, nextSession, nm, progress, studentName, studentOfUser, teacherOfUser, userOf, visibleStudents } from "../queries.mjs";
import { meter, weekday } from "./parts.mjs";
import { escapeHtml } from "../../shared/domain.mjs";

export function courseList(db, user, lang, s, url) {
  const q = (url.searchParams.get("q") || "").trim().toLowerCase();
  const subject = url.searchParams.get("subject") || "";
  const owned = user.role === "TEA" ? db.courses.filter((item) => item.teacherId === teacherOfUser(db, user.id).id) : user.role === "ADM" ? db.courses : visibleStudents(db, user).flatMap((student) => enrolled(db, student.id).map((item) => courseOf(db, item.courseId)));
  const unique = [...new Map(owned.filter(Boolean).map((item) => [item.id, item])).values()];
  const subjects = db.subjects.filter((item) => unique.some((course) => course.subjectId === item.id));
  const list = unique.filter((course) => {
    const teacher = userOf(db, db.teachers.find((item) => item.id === course.teacherId)?.userId);
    const title = nm(course, lang, "titleAr", "titleEn").toLowerCase();
    return (!subject || course.subjectId === subject) && (!q || title.includes(q) || nm(teacher, lang).toLowerCase().includes(q));
  });
  const href = (id) => {
    const params = new URLSearchParams();
    if (q) params.set("q", q);
    if (id) params.set("subject", id);
    const text = params.toString();
    return text ? `/demo/courses?${text}` : "/demo/courses";
  };
  const chips = `<nav class="chips">${[[ "", s.all ], ...subjects.map((item) => [item.id, nm(item, lang)])].map(([id, label]) => `<a class="filter-chip" href="${href(id)}"${id === subject ? ` aria-current="true"` : ""}>${escapeHtml(label)}</a>`).join("")}</nav>`;
  const filters = `<form class="filter-bar" method="get" action="/demo/courses">${subject ? `<input type="hidden" name="subject" value="${escapeHtml(subject)}">` : ""}<input name="q" value="${escapeHtml(q)}" placeholder="${escapeHtml(s.search)}"><button class="btn small" type="submit">${escapeHtml(s.filter)}</button></form>`;
  const cards = list.map((course) => {
    const teacher = userOf(db, db.teachers.find((item) => item.id === course.teacherId).userId);
    const student = user.role === "STU" ? studentOfUser(db, user.id) : null;
    const info = student ? progress(db, student.id, course.id) : null;
    const lessons = db.lessons.filter((item) => item.courseId === course.id).sort((a, b) => a.order - b.order);
    const nextLesson = student ? lessons.find((lesson) => !db.completions.some((item) => item.lessonId === lesson.id && item.studentId === student.id)) : null;
    const coming = nextSession(db, course.id);
    const openTasks = student ? db.assignments.filter((task) => task.courseId === course.id && !db.submissions.some((item) => item.assignmentId === task.id && item.studentId === student.id)).length : db.assignments.filter((task) => task.courseId === course.id).length;
    const learners = user.role === "PAR" ? visibleStudents(db, user).filter((kid) => enrolled(db, kid.id).some((item) => item.courseId === course.id)) : [];
    const kidLine = learners.map((kid) => `${escapeHtml(studentName(db, kid.id, lang))} ${progress(db, kid.id, course.id).pct}%`).join(" · ");
    const count = db.enrollments.filter((item) => item.courseId === course.id).length;
    const when = coming ? `${escapeHtml(weekday(coming.date, lang))} · <span class="ltr-field">${escapeHtml(coming.start)}</span>` : escapeHtml(s.empty);
    const action = nextLesson ? `/demo/lessons/${nextLesson.id}` : `/demo/courses/${course.id}`;
    return `<article class="course-work tone-${courseToneOf(course)}"><div class="row"><span class="chip">${escapeHtml(nm(db.subjects.find((item) => item.id === course.subjectId), lang))}</span><span class="chip">${escapeHtml(nm(course, lang, "levelAr", "levelEn"))}</span></div><h2><a href="/demo/courses/${course.id}">${escapeHtml(nm(course, lang, "titleAr", "titleEn"))}</a></h2><p>${escapeHtml(nm(teacher, lang))}</p>${info ? `${meter(info.pct)}<p class="ltr-field path-pct">${info.done}/${info.total} · ${info.pct}%</p>` : ""}${kidLine ? `<p>${kidLine}</p>` : ""}<div class="course-facts"><span>${escapeHtml(s.sessions)}: ${when}</span><span>${escapeHtml(s.tasks)}: <b class="ltr-field">${openTasks}</b></span>${user.role === "TEA" || user.role === "ADM" ? `<span>${escapeHtml(lang === "ar" ? "الطلاب" : "Students")}: <b class="ltr-field">${count}</b></span>` : ""}</div><a class="btn small" href="${action}">${escapeHtml(nextLesson ? s.continue : s.open)}</a></article>`;
  }).join("");
  return `<section class="panel block task-filters">${chips}${filters}</section>${cards ? `<div class="course-board">${cards}</div>` : `<section class="empty"><h2>${escapeHtml(s.empty)}</h2></section>`}`;
}

export function coursePage(db, user, course, lang, s) {
  const teacher = userOf(db, db.teachers.find((item) => item.id === course.teacherId).userId);
  const lessons = db.lessons.filter((item) => item.courseId === course.id).sort((a, b) => a.order - b.order);
  const student = user.role === "STU" ? studentOfUser(db, user.id) : null;
  const info = student ? progress(db, student.id, course.id) : null;
  const rows = lessons.map((lesson) => {
    const complete = student && db.completions.some((item) => item.lessonId === lesson.id && item.studentId === student.id);
    return `<a class="lesson-row" href="/demo/lessons/${lesson.id}"><span class="chip">${lesson.order}</span><span><strong>${escapeHtml(nm(lesson, lang, "titleAr", "titleEn"))}</strong><small>${lesson.duration} ${lang === "ar" ? "دقيقة" : "min"}</small></span><span class="chip ${complete ? "state-graded" : "state-open"}">${escapeHtml(complete ? s.done : s.open)}</span></a>`;
  }).join("");
  const coming = nextSession(db, course.id);
  const tasks = db.assignments.filter((item) => item.courseId === course.id).map((task) => `<a class="bar-line" href="/demo/assignments/${task.id}"><span>${escapeHtml(nm(task, lang, "titleAr", "titleEn"))}<small class="ltr-field">${escapeHtml(task.due)}</small></span></a>`).join("");
  const rosterSource = user.role === "STU" ? [] : user.role === "PAR" ? visibleStudents(db, user).filter((kid) => enrolled(db, kid.id).some((item) => item.courseId === course.id)) : db.enrollments.filter((item) => item.courseId === course.id).map((item) => db.students.find((row) => row.id === item.studentId)).filter(Boolean);
  const people = rosterSource.map((item) => `<a class="bar-line" href="/demo/children/${item.id}"><span>${escapeHtml(studentName(db, item.id, lang))}</span><b class="ltr-field">${progress(db, item.id, course.id).pct}%</b></a>`).join("");
  const sessionLine = coming ? `<a href="/demo/sessions/${coming.id}">${escapeHtml(weekday(coming.date, lang))} · <span class="ltr-field">${escapeHtml(coming.start)}</span></a>` : `<p>${escapeHtml(s.empty)}</p>`;
  return `<article class="course-work tone-${courseToneOf(course)}"><div class="row"><span class="chip">${escapeHtml(nm(db.subjects.find((item) => item.id === course.subjectId), lang))}</span><span class="chip">${escapeHtml(nm(course, lang, "levelAr", "levelEn"))}</span></div><h2>${escapeHtml(nm(course, lang, "titleAr", "titleEn"))}</h2><p>${escapeHtml(nm(course, lang, "descriptionAr", "descriptionEn"))}</p><p>${escapeHtml(nm(teacher, lang))}</p>${info ? `${meter(info.pct)}<p class="ltr-field path-pct">${info.pct}%</p>` : ""}</article><div class="studio"><section class="panel block"><h2>${escapeHtml(lang === "ar" ? "الدروس" : "Lessons")}</h2><div class="lesson-list">${rows}</div></section><section class="panel block"><h2>${escapeHtml(s.sessions)}</h2>${sessionLine}<h2>${escapeHtml(s.tasks)}</h2>${tasks || `<p>${escapeHtml(s.empty)}</p>`}${people ? `<h2>${escapeHtml(lang === "ar" ? "الطلاب" : "Students")}</h2>${people}` : ""}<p><a class="more" href="/demo/courses">${escapeHtml(s.back)}</a></p></section></div>`;
}

export function lessonPage(db, user, lesson, lang, s) {
  const student = user.role === "STU" ? studentOfUser(db, user.id) : null;
  const complete = student && db.completions.some((item) => item.lessonId === lesson.id && item.studentId === student.id);
  const next = db.lessons.find((item) => item.courseId === lesson.courseId && item.order === lesson.order + 1);
  const prev = db.lessons.find((item) => item.courseId === lesson.courseId && item.order === lesson.order - 1);
  const tasks = db.assignments.filter((item) => item.courseId === lesson.courseId).map((task) => `<a class="bar-line" href="/demo/assignments/${task.id}"><span>${escapeHtml(nm(task, lang, "titleAr", "titleEn"))}<small class="ltr-field">${escapeHtml(task.due)}</small></span></a>`).join("");
  const coming = nextSession(db, lesson.courseId);
  return `<p class="trail"><a href="/demo/courses">${escapeHtml(s.courses)}</a><span>/</span><a href="/demo/courses/${lesson.courseId}">${escapeHtml(courseTitle(db, lesson.courseId, lang))}</a></p><div class="studio"><section class="panel block"><div class="video-placeholder">${escapeHtml(lang === "ar" ? "موضع مشغل الفيديو. البث غير موصول في النموذج." : "Video player placeholder. Streaming is not connected in the demo.")}</div><h2>${escapeHtml(nm(lesson, lang, "titleAr", "titleEn"))}</h2><p>${escapeHtml(lesson.type)} · ${lesson.duration} ${lang === "ar" ? "دقيقة" : "min"}</p>${student && !complete ? `<form method="post" action="/demo/lessons/${lesson.id}/complete"><button class="btn" type="submit">${escapeHtml(s.mark)}</button></form>` : complete ? `<p class="alert ok">${escapeHtml(s.done)}</p>` : ""}<p class="row">${prev ? `<a class="btn secondary" href="/demo/lessons/${prev.id}">${escapeHtml(lang === "ar" ? "السابق" : "Previous")}</a>` : ""}${next ? `<a class="btn" href="/demo/lessons/${next.id}">${escapeHtml(s.next)}</a>` : ""}</p></section><section class="panel block"><h2>${escapeHtml(s.tasks)}</h2>${tasks || `<p>${escapeHtml(s.empty)}</p>`}<h2>${escapeHtml(s.sessions)}</h2>${coming ? `<a href="/demo/sessions/${coming.id}">${escapeHtml(weekday(coming.date, lang))} · <span class="ltr-field">${escapeHtml(coming.start)}</span></a>` : `<p>${escapeHtml(s.empty)}</p>`}</section></div>`;
}
