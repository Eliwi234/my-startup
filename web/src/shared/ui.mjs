import { escapeHtml } from "./domain.mjs";
import { t } from "./i18n.mjs";

const MARK_PATHS = `
  <path fill="#3B82F6" d="M32 3 45 16 32 20 19 16Z"/>
  <path fill="#8B5CF6" d="M47 14 61 30 47 30Z"/>
  <path fill="#22D3EE" d="M3 32 17 16 22 32 17 48Z"/>
  <path fill="#2563EB" d="M19 50 32 61 32 44 23 38Z"/>
  <path fill="#E879F9" d="M34 44 45 36 61 46 36 61Z"/>
  <path fill="#60A5FA" d="M24 22 39 32 24 43Z"/>
  <path fill="#C4B5FD" d="M41 23 52 32 41 37Z"/>
`;

export function logoMark(large = false) {
  const cls = large ? "mark lg" : "mark";
  return `<svg class="${cls}" viewBox="0 0 64 64" aria-hidden="true">${MARK_PATHS}</svg>`;
}

export function faviconSvg() {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">${MARK_PATHS}</svg>`;
}

const ICONS = {
  book: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 5.5A2.5 2.5 0 0 1 7.5 3H19v16H7.5A2.5 2.5 0 0 0 5 21.5Z" fill="none" stroke="currentColor" stroke-width="1.7"/><path d="M5 5.5A2.5 2.5 0 0 1 7.5 3" fill="none" stroke="currentColor" stroke-width="1.7"/></svg>`,
  people: `<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="9" cy="8" r="2.4" fill="none" stroke="currentColor" stroke-width="1.7"/><path d="M4.5 18.5c.6-2.6 2.4-4 4.5-4s3.9 1.4 4.5 4" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/><circle cx="16.5" cy="9" r="1.8" fill="none" stroke="currentColor" stroke-width="1.7"/><path d="M16 14.6c1.6.3 2.8 1.4 3.4 3.4" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/></svg>`,
  board: `<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="4" y="4" width="16" height="11" rx="2" fill="none" stroke="currentColor" stroke-width="1.7"/><path d="M8 20h8M12 15v5" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/></svg>`,
  shield: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3.5 19 6v6.2c0 3.6-2.6 6.4-7 8.3-4.4-1.9-7-4.7-7-8.3V6Z" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/></svg>`,
  spark: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3.5 13.6 9 19 10.5 13.6 12 12 17.5 10.4 12 5 10.5 10.4 9Z" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/></svg>`,
  globe: `<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="8" fill="none" stroke="currentColor" stroke-width="1.7"/><path d="M4 12h16M12 4c2.2 2.4 2.2 13.6 0 16M12 4c-2.2 2.4-2.2 13.6 0 16" fill="none" stroke="currentColor" stroke-width="1.7"/></svg>`,
  path: `<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="6" cy="6" r="2" fill="none" stroke="currentColor" stroke-width="1.7"/><circle cx="18" cy="18" r="2" fill="none" stroke="currentColor" stroke-width="1.7"/><path d="M8 7c4 0 5 10 8 10" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/></svg>`,
  home: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 11 12 4l8 7v8a1 1 0 0 1-1 1h-4v-6H9v6H5a1 1 0 0 1-1-1Z" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/></svg>`,
  calendar: `<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="4" y="5.5" width="16" height="14" rx="2" fill="none" stroke="currentColor" stroke-width="1.7"/><path d="M4 10h16M8.5 3.5v4M15.5 3.5v4" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/></svg>`,
  wallet: `<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3.5" y="6" width="17" height="13" rx="2.5" fill="none" stroke="currentColor" stroke-width="1.7"/><path d="M16 12.5h2M3.5 9.5h17" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/></svg>`,
  mail: `<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3.5" y="5.5" width="17" height="13" rx="2" fill="none" stroke="currentColor" stroke-width="1.7"/><path d="m4.5 7 7.5 6 7.5-6" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/></svg>`,
};

export function icon(name) {
  return ICONS[name] || "";
}

export function homeFor(role) {
  if (role === "STU") return "/student";
  if (role === "PAR") return "/parent";
  if (role === "TEA") return "/teacher";
  return "/staff";
}

export function page({ lang, title, body, user, portal = "", currentPath = "/", bare = false }) {
  if (user) return appDocument({ lang, title, body, user, currentPath });
  const s = t(lang);
  if (bare) {
    return `<!doctype html>
<html lang="${lang}" dir="${s.dir}">
<head>
  ${headInner(title, s)}
</head>
<body class="login-body">
  <a class="skip" href="#content">${escapeHtml(s.skip)}</a>
  <div id="content">${body}</div>
</body>
</html>`;
  }
  const next = encodeURIComponent(currentPath || "/");
  const otherLang = lang === "ar" ? "en" : "ar";
  const mainName = lang === "ar" ? "نيكسورا" : "Nexora";
  const subName = lang === "ar" ? "Nexora" : "نيكسورا";
  return `<!doctype html>
<html lang="${lang}" dir="${s.dir}">
<head>
  ${headInner(title, s)}
</head>
<body>
  <a class="skip" href="#content">${escapeHtml(s.skip)}</a>
  <header class="topbar">
    <div class="wrap topbar-inner">
      <a class="brand" href="/">
        ${logoMark()}
        <span class="lockup"><span class="lockup-main">${escapeHtml(mainName)}</span><span class="lockup-sub">${escapeHtml(subName)}</span></span>
      </a>
      <nav class="nav" aria-label="${escapeHtml(s.navLabel)}">
        ${link("/", s.home, currentPath)}
        ${link("/courses", s.courses, currentPath)}
        <a class="lang" href="/lang?set=${otherLang}&next=${next}">${escapeHtml(s.language)}</a>
        <a class="btn small" href="/login">${escapeHtml(s.enter)}</a>
      </nav>
    </div>
  </header>
  <div id="content">${body}</div>
  <footer class="site-foot">
    <div class="wrap">
      <span>نيكسورا · Nexora</span>
      <span>فكّر، تعلّم، ابتكر. · Think. Learn. Create.</span>
    </div>
  </footer>
</body>
</html>`;
}

function appDocument({ lang, title, body, user, currentPath }) {
  const s = t(lang);
  const otherLang = lang === "ar" ? "en" : "ar";
  const next = encodeURIComponent(currentPath || "/");
  const mainName = lang === "ar" ? "نيكسورا" : "Nexora";
  const home = homeFor(user.role);
  const theme = roleTheme(user.role);
  return `<!doctype html>
<html lang="${lang}" dir="${s.dir}">
<head>
  ${headInner(title, s)}
</head>
<body class="app-body role-${theme}">
  <a class="skip" href="#content">${escapeHtml(s.skip)}</a>
  <div class="shell">
    <aside class="side" aria-label="${escapeHtml(s.navLabel)}">
      <a class="brand" href="${home}">${logoMark()}<span class="lockup"><span class="lockup-main">${escapeHtml(mainName)}</span><span class="lockup-sub">${escapeHtml(spaceName(user.role, s))}</span></span></a>
      <nav class="side-nav">${sideNav(user, s, currentPath)}</nav>
      <div class="side-user">
        <span class="avatar" aria-hidden="true">${escapeHtml(initial(user.name))}</span>
        <span class="side-id"><strong>${escapeHtml(user.name)}</strong><small>${escapeHtml(user.email)}</small></span>
        <form method="post" action="/logout"><button class="btn small ghost" type="submit">${escapeHtml(s.logout)}</button></form>
      </div>
    </aside>
    <div class="shell-main">
      <div class="shell-top">
        <span class="crumbs"><strong>${escapeHtml(title)}</strong></span>
        <a class="lang" href="/lang?set=${otherLang}&next=${next}">${escapeHtml(s.language)}</a>
      </div>
      ${journey(user.role, s, currentPath)}
      <div id="content">${body}</div>
    </div>
  </div>
</body>
</html>`;
}

function headInner(title, s) {
  return `<meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="theme-color" content="#0B1F44">
  <title>${escapeHtml(title)} · ${escapeHtml(s.brand)}</title>
  <link rel="icon" href="/favicon.svg" type="image/svg+xml">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=IBM+Plex+Sans+Arabic:wght@400;500;600;700&family=Manrope:wght@500;600;700;800&display=swap">
  <link rel="stylesheet" href="/app.css">`;
}

export function navFor(role, s) {
  if (role === "STU") {
    return [
      [s.navLearning, [["/student", s.navOverview, "home"], ["/student/schedule", s.navSchedule, "calendar"], ["/student/payments", s.navPayments, "wallet"]]],
      [s.navExplore, [["/courses", s.courses, "book"]]],
    ];
  }
  if (role === "PAR") {
    return [
      [s.navFamily, [["/parent", s.navOverview, "home"], ["/parent/schedule", s.navSchedule, "calendar"], ["/parent/payments", s.navPayments, "wallet"]]],
      [s.navExplore, [["/courses", s.courses, "book"]]],
    ];
  }
  if (role === "TEA") {
    return [
      [s.navTeaching, [["/teacher", s.navOverview, "home"], ["/teacher/schedule", s.navSchedule, "calendar"], ["/teacher/courses", s.navMyCourses, "board"]]],
      [s.navExplore, [["/courses", s.courses, "book"]]],
    ];
  }
  if (role === "ADM") {
    return [
      [s.navAdmin, [["/staff", s.navOverview, "home"], ["/staff/people", s.navPeople, "people"], ["/staff/finance", s.navFinance, "wallet"], ["/staff/audit", s.navAudit, "shield"], ["/staff/invites", s.navInvites, "mail"]]],
      [s.navExplore, [["/courses", s.courses, "book"]]],
    ];
  }
  if (role === "FIN") {
    return [
      [s.navAdmin, [["/staff", s.navOverview, "home"], ["/staff/finance", s.navFinance, "wallet"]]],
      [s.navExplore, [["/courses", s.courses, "book"]]],
    ];
  }
  return [[s.navAdmin, [["/staff", s.navOverview, "home"]]], [s.navExplore, [["/courses", s.courses, "book"]]]];
}

function journey(role, s, current) {
  const sets = {
    STU: [["/student", s.navOverview, s.hintHome], ["/student/schedule", s.navSchedule, s.hintSchedule], ["/student/payments", s.navPayments, s.hintPay], ["/courses", s.courses, s.hintCourses]],
    PAR: [["/parent", s.navOverview, s.hintHome], ["/parent/schedule", s.navSchedule, s.hintSchedule], ["/parent/payments", s.navPayments, s.hintPay], ["/courses", s.courses, s.hintCourses]],
    TEA: [["/teacher", s.navOverview, s.hintHome], ["/teacher/schedule", s.navSchedule, s.hintSchedule], ["/teacher/courses", s.navMyCourses, s.hintMine], ["/courses", s.courses, s.hintCourses]],
    FIN: [["/staff", s.navOverview, s.hintHome], ["/staff/finance", s.navFinance, s.hintFinance], ["/courses", s.courses, s.hintCourses]],
    ADM: [["/staff", s.navOverview, s.hintHome], ["/staff/people", s.navPeople, s.hintPeople], ["/staff/finance", s.navFinance, s.hintFinance], ["/staff/audit", s.navAudit, s.hintAudit]],
  };
  const items = sets[role] || sets.ADM;
  const path = String(current || "").split("?")[0];
  return `<nav class="journey" aria-label="${escapeHtml(s.jumpLabel)}">${items.map(([href, title, hint]) => {
    const on = path === href || (href !== "/courses" && href !== "/staff" && path.startsWith(`${href}/`)) || (href === "/courses" && path.startsWith("/courses"));
    return `<a class="jump${on ? " on" : ""}" href="${href}"${on ? ` aria-current="page"` : ""}><strong>${escapeHtml(title)}</strong><small>${escapeHtml(hint)}</small></a>`;
  }).join("")}</nav>`;
}

function sideNav(user, s, current) {
  const path = String(current || "").split("?")[0];
  const groups = navFor(user.role, s);
  const all = groups.flatMap(([, items]) => items.map(([href]) => href));
  const active = all
    .filter((href) => path === href || (href !== "/" && path.startsWith(`${href}/`)) || (href === "/courses" && path.startsWith("/courses")))
    .sort((a, b) => b.length - a.length)[0];
  return groups
    .map(([label, items]) => `<div class="side-section"><p class="side-group">${escapeHtml(label)}</p>${items
      .map(([href, text, name]) => `<a class="side-link" href="${href}"${href === active ? ` aria-current="page"` : ""}>${icon(name)}<span>${escapeHtml(text)}</span></a>`)
      .join("")}</div>`)
    .join("");
}

function roleTheme(role) {
  if (role === "STU") return "student";
  if (role === "PAR") return "parent";
  if (role === "TEA") return "teacher";
  return "staff";
}

function spaceName(role, s) {
  if (role === "STU") return s.spaceStudent;
  if (role === "PAR") return s.spaceParent;
  if (role === "TEA") return s.spaceTeacher;
  if (role === "FIN") return s.spaceFinance;
  return s.spaceStaff;
}

function link(href, label, current) {
  const on = current === href ? ` aria-current="page"` : "";
  return `<a href="${href}"${on}>${escapeHtml(label)}</a>`;
}

function initial(name) {
  const text = String(name || "").trim();
  return text ? text.slice(0, 1) : "ن";
}

export function field(label, name, type, extra = "") {
  return `<div class="field"><label for="${name}">${escapeHtml(label)}</label><input id="${name}" name="${name}" type="${type}" ${extra}></div>`;
}

export function selectField(label, name, options, extra = "", id = name) {
  return `<div class="field"><label for="${escapeHtml(id)}">${escapeHtml(label)}</label><select id="${escapeHtml(id)}" name="${escapeHtml(name)}" ${extra}>${options}</select></div>`;
}
