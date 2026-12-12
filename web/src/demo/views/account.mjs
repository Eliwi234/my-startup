import { courseTitle, enrolled, kidsOf, nm, progress, studentName, studentOfUser, teacherOfUser, visibleStudents } from "../queries.mjs";
import { DEMO_TODAY } from "../seed.mjs";
import { noteKind, statusLabel } from "./parts.mjs";
import { escapeHtml } from "../../shared/domain.mjs";

export function profilePage(db, user, lang, s) {
  const ar = lang === "ar";
  const roleName = s[user.role === "STU" ? "student" : user.role === "PAR" ? "parent" : user.role === "TEA" ? "teacher" : "admin"];
  const student = user.role === "STU" ? studentOfUser(db, user.id) : null;
  const teacher = user.role === "TEA" ? teacherOfUser(db, user.id) : null;
  const kids = user.role === "PAR" ? kidsOf(db, user) : [];
  const courses = user.role === "STU" && student ? enrolled(db, student.id) : user.role === "TEA" && teacher ? db.courses.filter((item) => item.teacherId === teacher.id) : [];
  const average = student && courses.length ? Math.round(courses.reduce((sum, item) => sum + progress(db, student.id, item.courseId).pct, 0) / courses.length) : 0;
  const age = student ? (() => { const [y, m, d] = student.dob.split("-").map(Number); const [ty, tm, td] = DEMO_TODAY.split("-").map(Number); let years = ty - y; if (tm < m || (tm === m && td < d)) years -= 1; return years; })() : null;
  const facts = [
    [ar ? "البريد" : "Email", user.email],
    [ar ? "الهاتف" : "Phone", user.phone],
    [ar ? "الحالة" : "Status", user.status === "active" ? (ar ? "فعّال" : "Active") : user.status],
    [ar ? "منذ" : "Since", user.createdAt || ""],
  ];
  const detail = student
    ? `<p>${escapeHtml(ar ? student.levelAr : student.levelEn)} · ${age} ${ar ? "سنة" : "years"}</p><p class="ltr-field">${courses.length} ${escapeHtml(s.courses)} · ${average}%</p><p><a class="btn small" href="/demo/courses">${escapeHtml(s.courses)}</a> <a class="btn small secondary" href="/demo/grades">${escapeHtml(s.grades)}</a></p>`
    : kids.length
      ? kids.map((kid) => `<a class="bar-line" href="/demo/children/${kid.id}"><span>${escapeHtml(studentName(db, kid.id, lang))}<small>${escapeHtml(ar ? kid.levelAr : kid.levelEn)}</small></span></a>`).join("")
      : teacher
        ? `<p>${escapeHtml(ar ? teacher.specializationAr : teacher.specializationEn)}</p><p class="ltr-field">${courses.length} ${escapeHtml(s.courses)}</p><p><a class="btn small" href="/demo/courses">${escapeHtml(s.courses)}</a> <a class="btn small secondary" href="/demo/calendar">${escapeHtml(s.calendar)}</a></p>`
        : `<p class="ltr-field">${db.students.length} ${ar ? "طلاب" : "students"} · ${db.teachers.length} ${ar ? "معلمون" : "teachers"}</p><p><a class="btn small" href="/demo/admin/users">${escapeHtml(s.users)}</a></p>`;
  return `<section class="profile-head panel block"><span class="avatar lg">${escapeHtml(nm(user, lang).slice(0, 1))}</span><div><p class="eyebrow">${escapeHtml(roleName)}</p><h2>${escapeHtml(nm(user, lang))}</h2><p class="muted">${escapeHtml(s.simulated)}</p></div></section><div class="studio"><section class="panel block"><h2>${ar ? "بيانات الحساب" : "Account"}</h2><dl class="fact-list">${facts.map(([label, value]) => `<div><dt>${escapeHtml(label)}</dt><dd class="ltr-field">${escapeHtml(value || "")}</dd></div>`).join("")}</dl><form method="post" action="/demo/profile"><label for="phone">${ar ? "تحديث الهاتف" : "Update phone"}</label><input id="phone" name="phone" class="ltr-field" required value="${escapeHtml(user.phone || "")}"><p class="actions"><button class="btn small" type="submit">${escapeHtml(s.save)}</button></p></form></section><section class="panel block"><h2>${ar ? "في هذه المساحة" : "In this space"}</h2>${detail}<h2>${ar ? "اللغة" : "Language"}</h2><p><a class="btn small secondary" href="/lang?set=ar&next=${encodeURIComponent("/demo/profile")}">العربية</a> <a class="btn small secondary" href="/lang?set=en&next=${encodeURIComponent("/demo/profile")}">English</a></p></section></div>`;
}

export function noteList(db, user, lang, s, url) {
  const box = url.searchParams.get("box") === "unread" ? "unread" : "all";
  const type = url.searchParams.get("type") || "";
  const mine = db.notifications.filter((item) => item.userId === user.id);
  const rows = mine.filter((item) => (box === "all" || !item.read) && (!type || item.type === type));
  const unread = mine.filter((item) => !item.read).length;
  const href = (nextBox, nextType) => {
    const params = new URLSearchParams();
    if (nextBox === "unread") params.set("box", "unread");
    if (nextType) params.set("type", nextType);
    const text = params.toString();
    return text ? `/demo/notifications?${text}` : "/demo/notifications";
  };
  const kinds = [...new Set(mine.map((item) => item.type))];
  const chips = `<nav class="chips"><a class="filter-chip" href="${href("all", type)}"${box === "all" ? ` aria-current="true"` : ""}>${escapeHtml(s.all)}</a><a class="filter-chip" href="${href("unread", type)}"${box === "unread" ? ` aria-current="true"` : ""}>${escapeHtml(lang === "ar" ? "غير مقروء" : "Unread")}</a>${kinds.map((item) => `<a class="filter-chip" href="${href(box, item === type ? "" : item)}"${item === type ? ` aria-current="true"` : ""}>${escapeHtml(noteKind(item, lang))}</a>`).join("")}</nav>`;
  const cards = rows.map((item) => `<form method="post" action="/demo/notifications/${item.id}/open"><button class="task-card note-card${item.read ? "" : " note-unread"}" type="submit"><span class="due-mark"><b>${escapeHtml(noteKind(item.type, lang).slice(0, 1))}</b><small class="ltr-field">${escapeHtml(item.at.slice(8))}/${escapeHtml(item.at.slice(5, 7))}</small></span><span class="task-copy"><strong>${escapeHtml(nm(item, lang, "titleAr", "titleEn"))}</strong><small>${escapeHtml(nm(item, lang, "messageAr", "messageEn"))}</small></span><span class="chip ${item.read ? "state-graded" : "state-open"}">${escapeHtml(item.read ? (lang === "ar" ? "مقروء" : "Read") : (lang === "ar" ? "جديد" : "New"))}</span></button></form>`).join("");
  const mark = unread ? `<form method="post" action="/demo/notifications/read"><button class="btn small secondary" type="submit">${escapeHtml(lang === "ar" ? "تعليم الكل كمقروء" : "Mark all read")}</button></form>` : "";
  return `<section class="stats"><article class="stat"><b class="ltr-field">${unread}</b><span>${escapeHtml(lang === "ar" ? "غير مقروء" : "Unread")}</span></article><article class="stat"><b class="ltr-field">${mine.length}</b><span>${escapeHtml(s.notes)}</span></article></section><section class="panel block task-filters">${chips}${mark}</section>${cards ? `<div class="task-board">${cards}</div>` : `<section class="empty"><h2>${escapeHtml(s.empty)}</h2></section>`}`;
}

export function announcementPage(db, user, lang, s) {
  const teacher = teacherOfUser(db, user.id);
  const mine = db.announcements.filter((item) => !teacher || item.teacherId === teacher.id);
  const form = teacher ? `<form class="panel" method="post" action="/demo/announcements"><select name="courseId">${db.courses.filter((item) => item.teacherId === teacher.id).map((item) => `<option value="${item.id}">${escapeHtml(nm(item, lang, "titleAr", "titleEn"))}</option>`).join("")}</select><input name="title" required><textarea name="body"></textarea><button class="btn" type="submit">${escapeHtml(s.publish)}</button></form>` : "";
  return `${form}<div class="course-board">${mine.map((item) => `<a class="course-work" href="/demo/courses/${item.courseId}"><span class="chip">${escapeHtml(courseTitle(db, item.courseId, lang))}</span><h2>${escapeHtml(nm(item, lang, "titleAr", "titleEn"))}</h2><p>${escapeHtml(nm(item, lang, "bodyAr", "bodyEn"))}</p></a>`).join("")}</div>`;
}

export function planPage(db, user, lang, s) {
  const students = visibleStudents(db, user);
  const rows = db.subscriptions.filter((item) => user.role === "ADM" || students.some((student) => student.id === item.studentId));
  return `<div class="stack">${rows.map((item) => `<article class="panel"><h2>${escapeHtml(studentName(db, item.studentId, lang))}</h2><p><span class="chip">${escapeHtml(statusLabel(s, item.status))}</span> ${escapeHtml(nm(item, lang, "planAr", "planEn"))}</p><p class="ltr-field">${escapeHtml(item.start)} → ${escapeHtml(item.end)}</p>${user.role === "ADM" ? `<form method="post" action="/demo/subscriptions/${item.id}"><select name="status">${["active", "expiring", "expired"].map((status) => `<option${status === item.status ? " selected" : ""}>${status}</option>`).join("")}</select><button class="btn small" type="submit">${escapeHtml(s.save)}</button></form>` : ""}</article>`).join("")}</div>`;
}
