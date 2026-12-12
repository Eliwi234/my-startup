import { courseTitle, progress } from "../queries.mjs";
import { escapeHtml } from "../../shared/domain.mjs";

export function statusLabel(s, value) { return s[value] || value; }

export function kpis(pairs) {
  return `<section class="stats">${pairs.map(([value, label, href]) => {
    const inner = `<b class="ltr-field">${escapeHtml(String(value))}</b><span>${escapeHtml(label)}</span>`;
    return href ? `<a class="stat" href="${href}">${inner}</a>` : `<article class="stat">${inner}</article>`;
  }).join("")}</section>`;
}

export function table(headers, rows) {
  return `<div class="table-wrap"><table><thead><tr>${headers.map((item) => `<th>${escapeHtml(item)}</th>`).join("")}</tr></thead><tbody>${rows.join("")}</tbody></table></div>`;
}

export function meter(pct) {
  return `<span class="meter" role="img" aria-label="${pct}%"><span style="width:${pct}%"></span></span>`;
}

export function weekday(iso, lang) {
  const names = lang === "ar" ? ["الأحد", "الإثنين", "الثلاثاء", "الأربعاء", "الخميس", "الجمعة", "السبت"] : ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  return `${names[new Date(`${iso}T12:00:00Z`).getUTCDay()]} ${iso.slice(8)}/${iso.slice(5, 7)}`;
}

export function ring(pct, label, href) {
  const inner = `<span class="ring" style="--p:${pct}"><span class="ltr-field">${pct}%</span></span><small>${escapeHtml(label)}</small>`;
  return href ? `<a class="ring-wrap" href="${href}">${inner}</a>` : `<div class="ring-wrap">${inner}</div>`;
}

export function courseLine(db, studentId, courseId, lang, s) {
  const info = progress(db, studentId, courseId);
  return `<a class="bar-line" href="/demo/courses/${courseId}"><span>${escapeHtml(courseTitle(db, courseId, lang))}<small>${info.done}/${info.total}</small></span>${meter(info.pct)}<b class="ltr-field">${info.pct}%</b></a>`;
}

export function noteKind(type, lang) {
  const names = { grade: ["درجة", "Grade"], attendance: ["حضور", "Attendance"], assignment: ["واجب", "Assignment"], session: ["حصة", "Session"], announcement: ["إعلان", "Announcement"], enrollment: ["تسجيل", "Enrollment"], subscription: ["اشتراك", "Subscription"] };
  const pair = names[type] || [type, type];
  return lang === "ar" ? pair[0] : pair[1];
}
