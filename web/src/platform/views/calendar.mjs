import { courseName, courseTone } from "../queries.mjs";
import { bySession, monthDay } from "./common.mjs";
import { escapeHtml } from "../../shared/domain.mjs";

export function courseRows(db, ids, sessions, view, lang, s) {
  return ids.map((id) => {
    const count = db.enrollments.filter((item) => item.courseId === id).length;
    const next = sessions.filter((item) => item.courseId === id && item.date >= view.today).sort(bySession)[0];
    const when = next ? `${escapeHtml(monthDay(next.date, lang))} · <span class="ltr-field">${escapeHtml(next.time)}</span>` : escapeHtml(s.noSession);
    return `<a class="lesson-row" href="/courses/${id}"><span class="dot ${courseTone(id)}"></span><span><strong>${escapeHtml(courseName(db, id, lang))}</strong><small>${escapeHtml(s.nextSession)}: ${when}</small></span><span class="count">${count} ${escapeHtml(s.studentsCount)}</span></a>`;
  }).join("");
}

export function calendarBlock(db, sessions, view, lang, base, s) {
  const monthSessions = sessions.filter((item) => item.date.startsWith(view.ym));
  const names = lang === "ar"
    ? ["كانون الثاني", "شباط", "آذار", "نيسان", "أيار", "حزيران", "تموز", "آب", "أيلول", "تشرين الأول", "تشرين الثاني", "كانون الأول"]
    : ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
  const dow = lang === "ar" ? ["السبت", "الأحد", "الاثنين", "الثلاثاء", "الأربعاء", "الخميس", "الجمعة"] : ["Sat", "Sun", "Mon", "Tue", "Wed", "Thu", "Fri"];
  const first = new Date(Date.UTC(view.year, view.month - 1, 1));
  const lead = (first.getUTCDay() + 1) % 7;
  const dim = new Date(Date.UTC(view.year, view.month, 0)).getUTCDate();
  let cells = Array.from({ length: lead }, () => `<span class="day out"></span>`).join("");
  for (let day = 1; day <= dim; day += 1) {
    const iso = `${view.ym}-${String(day).padStart(2, "0")}`;
    const marks = monthSessions.filter((item) => item.date === iso).slice(0, 3).map((item) => `<span class="dot ${courseTone(item.courseId)}"></span>`).join("");
    const cls = ["day", iso === view.day ? "on" : "", iso === view.today ? "today" : ""].filter(Boolean).join(" ");
    cells += `<a class="${cls}" href="${base}?month=${view.ym}&day=${iso}"><span>${day}</span><span class="dots">${marks}</span></a>`;
  }
  const picked = monthSessions.filter((item) => item.date === view.day).sort(bySession);
  const agenda = picked.length
    ? `<ul>${picked.map((item) => `<li><span class="ltr-field">${escapeHtml(item.time)}</span><span><strong>${escapeHtml(courseName(db, item.courseId, lang))}</strong><small>${escapeHtml(lang === "ar" ? item.titleAr : item.titleEn)}</small></span></li>`).join("")}</ul>`
    : `<p class="muted">${escapeHtml(s.noSession)}</p>`;
  return `<section class="cal-grid"><div class="calendar"><div class="month-bar"><a href="${base}?month=${view.prev}&day=${view.prev}-01">${escapeHtml(names[Number(view.prev.slice(5)) - 1])}</a><strong>${escapeHtml(names[view.month - 1])} ${view.year}</strong><a href="${base}?month=${view.next}&day=${view.next}-01">${escapeHtml(names[Number(view.next.slice(5)) - 1])}</a></div><div class="month">${dow.map((item) => `<span class="dow">${escapeHtml(item)}</span>`).join("")}${cells}</div></div><aside class="agenda"><h2>${escapeHtml(s.agenda)}</h2><p class="muted">${escapeHtml(monthDay(view.day, lang))}</p>${agenda}</aside></section>`;
}

export function monthView(url) {
  const now = new Date();
  const today = isoDate(now);
  let year = now.getFullYear();
  let month = now.getMonth() + 1;
  const match = /^(\d{4})-(\d{2})$/.exec(url.searchParams.get("month") || "");
  if (match && Number(match[2]) >= 1 && Number(match[2]) <= 12) {
    year = Number(match[1]);
    month = Number(match[2]);
  }
  const ym = `${year}-${String(month).padStart(2, "0")}`;
  let day = url.searchParams.get("day") || (today.startsWith(ym) ? today : `${ym}-01`);
  if (!day.startsWith(`${ym}-`)) day = `${ym}-01`;
  return { year, month, ym, day, today, prev: shiftMonth(year, month, -1), next: shiftMonth(year, month, 1) };
}

function shiftMonth(year, month, delta) {
  const date = new Date(Date.UTC(year, month - 1 + delta, 1));
  return `${date.getUTCFullYear()}-${String(date.getUTCMonth() + 1).padStart(2, "0")}`;
}

function isoDate(date) {
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
}
