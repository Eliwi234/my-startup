import { escapeHtml } from "../../shared/domain.mjs";
import { t } from "../../shared/i18n.mjs";
import { homeFor, icon, page } from "../../shared/ui.mjs";

export function forbiddenPage(lang, user, currentPath) {
  const s = t(lang);
  const body = `<div class="desk"><section class="empty"><div class="empty-icon">${icon("shield")}</div><h1>${escapeHtml(s.deniedTitle)}</h1><p>${escapeHtml(s.deniedBody)}</p><p class="actions"><a class="btn" href="${user ? homeFor(user.role) : "/"}">${escapeHtml(s.myPortal)}</a></p></section></div>`;
  return page({ lang, title: s.deniedTitle, body, user, currentPath });
}

export function notFoundPage(lang, user, currentPath) {
  const s = t(lang);
  const home = user ? homeFor(user.role) : "/";
  const body = `<div class="desk"><section class="empty"><h1>404</h1><p class="actions"><a class="btn" href="${home}">${escapeHtml(user ? s.myPortal : s.home)}</a></p></section></div>`;
  return page({ lang, title: "404", body, user, currentPath });
}

// A single centred card for confirmations, expired links and closed doors.
export function messagePage(lang, { title, text = "", iconName = "", action = null, currentPath = "/", user = null }) {
  const s = t(lang);
  const badge = iconName ? `<div class="empty-icon">${icon(iconName)}</div>` : "";
  const lead = text ? `<p>${escapeHtml(text)}</p>` : "";
  const button = action ? `<p class="actions"><a class="btn${action.secondary ? " secondary" : ""}" href="${action.href}">${escapeHtml(action.label)}</a></p>` : "";
  const body = `<main class="center-page"><section class="form-card panel">${badge}<h1>${escapeHtml(title || s.brand)}</h1>${lead}${button}</section></main>`;
  return page({ lang, title, body, user, currentPath });
}

export function welcome(s, user, lang, lead) {
  const initial = String(user.name || "ن").trim().slice(0, 1);
  return `<header class="welcome-band"><span class="avatar lg" aria-hidden="true">${escapeHtml(initial)}</span><div><p class="eyebrow">${escapeHtml(s.brand)}</p><h1>${escapeHtml(s.hello)}${lang === "ar" ? "، " : ", "}${escapeHtml(user.name)}</h1><p class="muted">${escapeHtml(lead)}</p></div></header>`;
}

export function stat(value, label) {
  return `<article class="stat"><b class="ltr-field">${escapeHtml(String(value))}</b><span>${escapeHtml(label)}</span></article>`;
}

export function monthDay(iso, lang) {
  const names = lang === "ar"
    ? ["كانون الثاني", "شباط", "آذار", "نيسان", "أيار", "حزيران", "تموز", "آب", "أيلول", "تشرين الأول", "تشرين الثاني", "كانون الأول"]
    : ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
  const [, month, day] = iso.split("-");
  return `${Number(day)} ${names[Number(month) - 1]}`;
}

export function bySession(a, b) {
  return a.date.localeCompare(b.date) || a.time.localeCompare(b.time);
}

export function catName(s, tone) {
  return tone === "math" ? s.catMath : tone === "phys" ? s.catPhys : s.catProg;
}

export function ageText(course, lang) {
  const min = course.ageMin || 5;
  const max = course.ageMax || 40;
  return lang === "ar" ? `من ${min} إلى ${max} سنة` : `Ages ${min} to ${max}`;
}

export function metaItem(label, value) {
  return `<div class="meta-item"><small>${escapeHtml(label)}</small><strong>${escapeHtml(value)}</strong></div>`;
}

export function roleName(s, role) {
  const names = { STU: s.student, PAR: s.parent, TEA: s.teacher, SUP: s.roleSup, CNT: s.roleCnt, SUPP: s.roleSupp, FIN: s.roleFin, ADM: s.roleAdm };
  return names[role] || role;
}
