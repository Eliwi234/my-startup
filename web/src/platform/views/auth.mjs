import { roleName } from "./common.mjs";
import { escapeHtml } from "../../shared/domain.mjs";
import { t } from "../../shared/i18n.mjs";
import { field, icon, logoMark, page } from "../../shared/ui.mjs";

// localCode is only passed for the seeded local administrator.
export function mfaPage(lang, { enroll = false, secretText = "", localCode = "", failed = false } = {}) {
  const s = t(lang);
  const alert = failed ? `<div class="alert error" role="alert">${escapeHtml(s.badCode)}</div>` : "";
  const intro = failed ? "" : `<div class="empty-icon">${icon("shield")}</div>`;
  const lead = failed ? "" : `<p>${escapeHtml(enroll ? s.enrollMfa : s.mfaLead)}</p>`;
  const setup = enroll && !failed ? `<p>${escapeHtml(s.secret)}</p><p class="path-box">${escapeHtml(secretText)}</p>` : "";
  const local = localCode ? `<p class="muted">${escapeHtml(s.localCode)}</p><p class="code-chip ltr-field">${escapeHtml(localCode)}</p><p class="muted">${escapeHtml(s.refreshCode)}</p>` : "";
  const body = `<main class="center-page"><form class="form-card panel" method="post">${alert}${intro}<h1>${escapeHtml(s.mfaTitle)}</h1>${lead}${setup}${local}${field(s.code, "code", "text", 'class="ltr-field" required inputmode="numeric" autocomplete="one-time-code"')}<p class="actions"><button class="btn" type="submit">${escapeHtml(s.confirm)}</button></p></form></main>`;
  return page({ lang, title: s.mfaTitle, body, user: null, currentPath: "/staff/mfa" });
}

export function invitePage(lang, invite, currentPath) {
  const s = t(lang);
  const body = `<main class="center-page"><form class="form-card panel" method="post"><p class="eyebrow">${escapeHtml(s.staff)}</p><h1>${escapeHtml(s.acceptInvite)}</h1><p>${escapeHtml(s.roleFixed)}</p><p><span class="chip">${escapeHtml(roleName(s, invite.role))}</span></p><p class="ltr-field">${escapeHtml(invite.email)}</p>${field(s.name, "name", "text", "required")}${field(s.password, "password", "password", "required")}<p class="help">${escapeHtml(s.passwordHelp)}</p><p class="actions"><button class="btn" type="submit">${escapeHtml(s.acceptInvite)}</button></p></form></main>`;
  return page({ lang, title: s.acceptInvite, body, user: null, currentPath });
}

export function renderLogin(lang, { error = "", next = "" } = {}) {
  const s = t(lang);
  const other = lang === "ar" ? "en" : "ar";
  const alert = error ? `<div class="alert error" role="alert">${escapeHtml(s[error] || s.invalid)}</div>` : "";
  const roles = [["book", s.student, s.studentHint], ["people", s.parent, s.parentHint], ["board", s.teacher, s.teacherHint], ["shield", s.staff, s.staffHint]]
    .map(([name, label, hint]) => `<li><span class="portal-icon">${icon(name)}</span><span><strong>${escapeHtml(label)}</strong><small>${escapeHtml(hint)}</small></span></li>`).join("");
  const body = `<main class="login-grid"><section class="form-side"><a class="login-lang" href="/lang?set=${other}&next=${encodeURIComponent("/login")}">${escapeHtml(s.language)}</a><form class="form-card" method="post" action="/login"><p class="eyebrow">${escapeHtml(s.brand)}</p><h1>${escapeHtml(s.loginTitle)}</h1><p class="lead">${escapeHtml(s.loginLead)}</p>${alert}${field(s.identifier, "email", "email", 'class="ltr-field" required autocomplete="username"')}${field(s.password, "password", "password", 'required autocomplete="current-password"')}<input type="hidden" name="next" value="${escapeHtml(next)}"><p class="actions"><button class="btn" type="submit">${escapeHtml(s.signIn)}</button></p><p><a href="/forgot">${escapeHtml(s.forgot)}</a></p><p class="muted">${escapeHtml(s.inviteOnly)}</p></form></section><section class="visual"><a class="brand light" href="/">${logoMark(true)}<span class="lockup"><span class="lockup-main">${escapeHtml(s.brand)}</span><span class="lockup-sub">Nexora</span></span></a><div><p class="hero-title">${escapeHtml(s.oneDoor)}</p><p class="lead">${escapeHtml(s.oneDoorLead)}</p><ul class="role-list">${roles}</ul></div></section></main>`;
  return page({ lang, title: s.loginTitle, body, user: null, currentPath: "/login", bare: true });
}

export function renderPick(lang, users) {
  const s = t(lang);
  const cards = users.map((user) => `<label class="pick"><input type="radio" name="userId" value="${escapeHtml(user.id)}" required><span><strong>${escapeHtml(user.name)}</strong><small>${escapeHtml(roleName(s, user.role))}</small></span></label>`).join("");
  const body = `<main class="login-grid"><section class="form-side"><form class="form-card" method="post" action="/login/choose"><p class="eyebrow">${escapeHtml(s.brand)}</p><h1>${escapeHtml(s.pickTitle)}</h1><p class="lead">${escapeHtml(s.pickLead)}</p><div class="picks">${cards}</div><p class="actions"><button class="btn" type="submit">${escapeHtml(s.signIn)}</button></p></form></section><section class="visual"><a class="brand light" href="/">${logoMark(true)}</a><p class="hero-title">${escapeHtml(s.oneDoor)}</p></section></main>`;
  return page({ lang, title: s.pickTitle, body, user: null, currentPath: "/login", bare: true });
}

export function closedRegister(lang) {
  const s = t(lang);
  const body = `<main class="center-page"><section class="form-card panel"><div class="empty-icon">${icon("shield")}</div><h1>${escapeHtml(s.orgOnlyTitle)}</h1><p>${escapeHtml(s.orgOnly)}</p><a class="btn" href="/login">${escapeHtml(s.enter)}</a></section></main>`;
  return page({ lang, title: s.orgOnlyTitle, body, user: null, currentPath: "/register" });
}
