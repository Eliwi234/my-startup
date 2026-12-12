import { courseTitle, nm, shiftDate, studentName, teacherOfUser, visibleSessions, visibleTasks } from "../queries.mjs";
import { DEMO_TODAY } from "../seed.mjs";
import { statusLabel } from "./parts.mjs";
import { escapeHtml } from "../../shared/domain.mjs";

export function calendar(db, user, lang, s, url) {
  const view = ["week", "day", "month"].includes(url.searchParams.get("view")) ? url.searchParams.get("view") : "month";
  const day = url.searchParams.get("day") || DEMO_TODAY;
  const course = url.searchParams.get("course") || "";
  const status = url.searchParams.get("status") || "";
  const type = url.searchParams.get("type") || "";
  const q = (url.searchParams.get("q") || "").trim().toLowerCase();
  const taskLabel = lang === "ar" ? "واجب" : "Assignment";
  let items = [
    ...visibleSessions(db, user).map((item) => ({ kind: "session", href: `/demo/sessions/${item.id}`, date: item.date, start: item.start, end: item.end, courseId: item.courseId, status: item.status, type: item.type, title: courseTitle(db, item.courseId, lang) })),
    ...visibleTasks(db, user).map((item) => ({ kind: "task", href: `/demo/assignments/${item.id}`, date: item.due, start: "23:59", end: "", courseId: item.courseId, status: "task", type: "assignment", title: nm(item, lang, "titleAr", "titleEn") })),
  ];
  items = items.filter((item) => (!course || item.courseId === course) && (!status || item.status === status) && (!type || item.type === type));
  if (q) items = items.filter((item) => item.title.toLowerCase().includes(q) || courseTitle(db, item.courseId, lang).toLowerCase().includes(q));
  const href = (nextView, nextDay) => {
    const params = new URLSearchParams({ view: nextView, day: nextDay });
    if (course) params.set("course", course);
    if (status) params.set("status", status);
    if (type) params.set("type", type);
    if (q) params.set("q", q);
    return `/demo/calendar?${params}`;
  };
  const types = [["live", lang === "ar" ? "حصة مباشرة" : "Live class"], ["exam", lang === "ar" ? "اختبار" : "Exam"], ["review", lang === "ar" ? "مراجعة" : "Review"], ["assignment", taskLabel]];
  const filters = `<form class="filter-bar" method="get" action="/demo/calendar"><input type="hidden" name="view" value="${view}"><input type="hidden" name="day" value="${escapeHtml(day)}"><input name="q" value="${escapeHtml(q)}" placeholder="${escapeHtml(s.search)}"><select name="course"><option value="">${escapeHtml(s.all)}</option>${db.courses.map((item) => `<option value="${item.id}"${item.id === course ? " selected" : ""}>${escapeHtml(nm(item, lang, "titleAr", "titleEn"))}</option>`).join("")}</select><select name="status"><option value="">${escapeHtml(s.all)}</option>${["scheduled", "completed", "cancelled", "rescheduled"].map((item) => `<option value="${item}"${item === status ? " selected" : ""}>${escapeHtml(statusLabel(s, item))}</option>`).join("")}</select><select name="type"><option value="">${escapeHtml(s.all)}</option>${types.map(([value, label]) => `<option value="${value}"${value === type ? " selected" : ""}>${escapeHtml(label)}</option>`).join("")}</select><button class="btn small" type="submit">${escapeHtml(s.filter)}</button></form><p class="month-bar"><a href="${href(view, shiftDate(day, -1))}">${escapeHtml(lang === "ar" ? "الشهر السابق" : "Previous")}</a><strong class="ltr-field">${escapeHtml(day.slice(0, 7))}</strong><a href="${href(view, shiftDate(day, 1))}">${escapeHtml(lang === "ar" ? "الشهر التالي" : "Next")}</a></p><p class="row">${["month", "week", "day"].map((item) => `<a class="chip${item === view ? " on" : ""}" href="${href(item, day)}">${escapeHtml(s[item])}</a>`).join("")}<a class="chip" href="${href(view, DEMO_TODAY)}">${escapeHtml(s.today)}</a></p><p class="legend">${["scheduled", "completed", "cancelled", "rescheduled"].map((item) => `<span class="chip status-${item}">${escapeHtml(statusLabel(s, item))}</span>`).join(" ")} <span class="chip status-task">${escapeHtml(taskLabel)}</span></p>`;
  const teacher = user.role === "TEA" ? teacherOfUser(db, user.id) : null;
  const create = teacher ? `<form class="panel task-create" method="post" action="/demo/sessions"><h2>${escapeHtml(s.create)}</h2><select name="courseId" required>${db.courses.filter((item) => item.teacherId === teacher.id).map((item) => `<option value="${item.id}">${escapeHtml(nm(item, lang, "titleAr", "titleEn"))}</option>`).join("")}</select><input name="date" type="date" required value="${DEMO_TODAY}"><input name="start" type="time" required value="16:00"><input name="end" type="time" value="16:45"><button class="btn" type="submit">${escapeHtml(s.save)}</button></form>` : "";
  const selected = items.filter((item) => item.date === day);
  const main = view === "day" ? "" : view === "week" ? weekList(items, day, lang, s) : monthGrid(items, day.slice(0, 7), day, lang);
  return `${filters}<div class="cal-work">${main}<section class="panel block cal-agenda"><h2 class="ltr-field">${escapeHtml(day)}</h2>${agenda(selected, lang, s)}</section></div>${create}`;
}

function agenda(list, lang, s) {
  if (!list.length) return `<p>${escapeHtml(s.empty)}</p>`;
  return [...list].sort((a, b) => a.start.localeCompare(b.start)).map((item) => {
    const when = item.kind === "task" ? escapeHtml(s.due) : `${escapeHtml(item.start)}–${escapeHtml(item.end)}`;
    const label = item.kind === "task" ? s.tasks : statusLabel(s, item.status);
    return `<p class="cal-item"><a href="${item.href}"><b class="ltr-field">${when}</b> ${escapeHtml(item.title)}</a> <span class="chip status-${item.status}">${escapeHtml(label)}</span></p>`;
  }).join("");
}

function weekList(items, day, lang, s) {
  const start = new Date(`${day}T00:00:00Z`);
  const lead = (start.getUTCDay() + 1) % 7;
  const days = Array.from({ length: 7 }, (_, index) => new Date(start.getTime() + (index - lead) * 86400000).toISOString().slice(0, 10));
  return `<div class="stack">${days.map((date) => `<section class="panel"><h3 class="ltr-field">${date}</h3>${agenda(items.filter((item) => item.date === date), lang, s)}</section>`).join("")}</div>`;
}

function monthGrid(items, ym, selected, lang) {
  const [year, month] = ym.split("-").map(Number);
  const first = new Date(Date.UTC(year, month - 1, 1));
  const lead = (first.getUTCDay() + 1) % 7;
  const dim = new Date(Date.UTC(year, month, 0)).getUTCDate();
  let cells = Array.from({ length: lead }, () => `<span class="day out"></span>`).join("");
  for (let date = 1; date <= dim; date += 1) {
    const iso = `${ym}-${String(date).padStart(2, "0")}`;
    const found = items.filter((item) => item.date === iso);
    const marks = found.slice(0, 2).map((item) => `<small class="status-${item.status}">${escapeHtml(item.title)}</small>`).join("");
    const more = found.length > 2 ? `<small>+${found.length - 2}</small>` : "";
    cells += `<a class="day${iso === selected ? " on" : ""}${iso === DEMO_TODAY ? " today" : ""}" href="/demo/calendar?day=${iso}"><span class="num">${date}</span>${marks}${more}</a>`;
  }
  const days = lang === "ar" ? ["سبت", "أحد", "إثنين", "ثلاثاء", "أربعاء", "خميس", "جمعة"] : ["Sat", "Sun", "Mon", "Tue", "Wed", "Thu", "Fri"];
  return `<div class="calendar cal-desk"><div class="month">${days.map((item) => `<span class="dow">${escapeHtml(item)}</span>`).join("")}${cells}</div></div>`;
}

export function sessionPage(db, user, session, lang, s) {
  const students = db.enrollments.filter((item) => item.courseId === session.courseId);
  const marks = students.map((item) => ({ student: item.studentId, status: db.attendance.find((row) => row.sessionId === session.id && row.studentId === item.studentId)?.status || "—" }));
  const canTeach = user.role === "ADM" || (user.role === "TEA" && teacherOfUser(db, user.id).id === session.teacherId);
  const attendRows = students.map((item) => {
    const current = marks.find((row) => row.student === item.studentId).status;
    const chosen = ["present", "late", "absent"].includes(current) ? current : "present";
    return `<label class="attend-row" data-status="${chosen}"><span class="avatar">${escapeHtml(studentName(db, item.studentId, lang).slice(0, 1))}</span><strong>${escapeHtml(studentName(db, item.studentId, lang))}</strong><select name="att-${item.studentId}" aria-label="${escapeHtml(studentName(db, item.studentId, lang))}">${["present", "late", "absent"].map((status) => `<option value="${status}"${chosen === status ? " selected" : ""}>${escapeHtml(statusLabel(s, status))}</option>`).join("")}</select></label>`;
  }).join("");
  const attend = canTeach ? `<form class="review-card" method="post" action="/demo/attendance/${session.id}"><h2>${escapeHtml(s.attendance)}</h2><div class="attend-list">${attendRows}</div><p class="actions"><button class="btn" type="submit">${escapeHtml(s.save)}</button></p></form><script>document.querySelectorAll(".attend-row select").forEach((item)=>{const sync=()=>{item.closest(".attend-row").dataset.status=item.value;};item.addEventListener("change",sync);sync();});</script>` : `<div class="review-card"><h2>${escapeHtml(s.attendance)}</h2>${marks.map((item) => `<p class="attend-row" data-status="${item.status}"><span class="avatar">${escapeHtml(studentName(db, item.student, lang).slice(0, 1))}</span><strong>${escapeHtml(studentName(db, item.student, lang))}</strong><span class="chip">${escapeHtml(statusLabel(s, item.status))}</span></p>`).join("")}</div>`;
  const edit = canTeach ? `<form class="review-card" method="post" action="/demo/sessions/${session.id}"><h2>${lang === "ar" ? "تغيير الموعد" : "Change time"}</h2><div class="time-grid"><label>${lang === "ar" ? "التاريخ" : "Date"}<input name="date" type="date" value="${session.date}" required></label><label>${lang === "ar" ? "البداية" : "Start"}<input name="start" type="time" value="${session.start}" required></label><label>${lang === "ar" ? "النهاية" : "End"}<input name="end" type="time" value="${session.end}"></label><button class="btn" type="submit">${escapeHtml(s.save)}</button></div></form><form method="post" action="/demo/sessions/${session.id}"><input type="hidden" name="action" value="cancel"><button class="btn secondary" type="submit">${escapeHtml(s.cancelled)}</button></form>` : "";
  return `<p class="trail"><a href="/demo/calendar">${escapeHtml(s.calendar)}</a><span>/</span><a href="/demo/courses/${session.courseId}">${escapeHtml(courseTitle(db, session.courseId, lang))}</a></p><article class="task-card task-detail"><span class="due-mark"><b class="ltr-field">${Number(session.date.slice(8))}</b><small class="ltr-field">${escapeHtml(session.start)}</small></span><span class="task-copy"><h2>${escapeHtml(courseTitle(db, session.courseId, lang))}</h2><p class="ltr-field">${escapeHtml(session.date)} · ${escapeHtml(session.start)}–${escapeHtml(session.end)}</p><p><span class="chip status-${session.status}">${escapeHtml(statusLabel(s, session.status))}</span> <span class="chip">${escapeHtml(session.type)}</span></p><p class="muted">${escapeHtml(lang === "ar" ? "رابط اللقاء محاكاة وليس اتصالاً حقيقياً." : "The meeting link is simulated.")}</p></span><a class="btn small secondary" href="/demo/assignments?course=${session.courseId}">${escapeHtml(s.tasks)}</a></article><div class="session-stack">${attend}${edit}</div>`;
}
