import { ALL_ROLES, CAN } from "../permissions.mjs";
import { courseName, personName } from "../queries.mjs";
import { roleName, stat, welcome } from "./common.mjs";
import { paymentTable } from "./payments.mjs";
import { escapeHtml, formatSyp, portalForRole } from "../../shared/domain.mjs";
import { t } from "../../shared/i18n.mjs";
import { field, selectField } from "../../shared/ui.mjs";

const GOOD_NOTICES = ["linkSaved", "accessGranted", "confirmedOk", "rejectedOk", "statusSaved", "linkRevoked"];
const PAY_STATUSES = ["submitted", "confirmed", "rejected", "all"];

const reasonInput = (s) => `<input class="inline-reason" name="reason" required minlength="3" placeholder="${escapeHtml(s.actionReason)}" aria-label="${escapeHtml(s.actionReason)}">`;
const regionOptions = (s) => `<option value="SY">${escapeHtml(s.syria)}</option><option value="EU">${escapeHtml(s.europe)}</option>`;
const tableOf = (heads, rows) => `<div class="table-wrap"><table><thead><tr>${heads.map((head) => `<th>${head}</th>`).join("")}</tr></thead><tbody>${rows}</tbody></table></div>`;
const none = (s) => `<p class="muted">${escapeHtml(s.noneYet)}</p>`;
const dobToggle = `<script>const role=document.querySelector('#accountRole');const dob=document.querySelector('#dob-block');function syncDob(){if(dob&&role) dob.hidden=role.value!=='STU';}if(role&&dob){role.addEventListener('change',syncDob);syncDob();}</script>`;

function noticeAlert(s, notice) {
  if (!notice || notice === "createdOk") return "";
  return `<div class="alert ${GOOD_NOTICES.includes(notice) ? "ok" : "error"}" role="alert">${escapeHtml(s[notice] || notice)}</div>`;
}

// Account creation, family linking and the latest accounts (admin only).
function provisionTools(db, s, created) {
  const accountRoles = `<option value="STU">${escapeHtml(s.student)}</option><option value="PAR">${escapeHtml(s.parent)}</option><option value="TEA">${escapeHtml(s.teacher)}</option>`;
  const createdCard = created?.role && created?.email
    ? `<section class="tool created-card"><h2>${escapeHtml(s.createdOk)}</h2><p>${escapeHtml(created.name)} · ${escapeHtml(roleName(s, created.role))}</p><p class="ltr-field">${escapeHtml(created.email)}</p><p class="muted">${escapeHtml(s.createdLogin)}</p><p class="actions"><a class="btn" href="/login?portal=${portalForRole(created.role)}">${escapeHtml(s.openPortal)} ${escapeHtml(roleName(s, created.role))}</a></p></section>`
    : "";
  const people = db.users.filter((item) => ["STU", "PAR", "TEA"].includes(item.role)).slice(-12).reverse().map((item) => `<li><span class="chip">${escapeHtml(roleName(s, item.role))}</span><span><strong>${escapeHtml(item.name)}</strong><small class="ltr-field">${escapeHtml(item.email)}</small></span></li>`).join("") || `<li class="muted">${escapeHtml(s.noneYet)}</li>`;
  const create = `<section class="tool"><h2>${escapeHtml(s.provision)}</h2><p>${escapeHtml(s.provisionLead)}</p><form method="post" action="/staff/people">${field(s.name, "name", "text", "required autocomplete=\"name\"")}${field(s.identifier, "email", "email", 'class="ltr-field" required')}${selectField(s.inviteRole, "role", accountRoles, "", "accountRole")}<div id="dob-block">${field(s.dob, "dob", "date")}<p class="help">${escapeHtml(s.ageRange)}</p></div>${selectField(s.region, "region", regionOptions(s), "", "personRegion")}${field(s.password, "password", "password", "required autocomplete=\"new-password\"")}<p class="help">${escapeHtml(s.passwordHelp)}</p><p class="actions"><button class="btn" type="submit">${escapeHtml(s.provision)}</button></p></form></section>`;
  const link = `<section class="tool"><h2>${escapeHtml(s.linkPair)}</h2><form method="post" action="/staff/links">${field(s.parentEmail, "parentEmail", "email", 'class="ltr-field" required')}${field(s.studentEmail, "studentEmail", "email", 'class="ltr-field" required')}<p class="actions"><button class="btn secondary" type="submit">${escapeHtml(s.linkPair)}</button></p></form></section>`;
  return `${createdCard}${create}${link}<section class="tool"><h2>${escapeHtml(s.recentPeople)}</h2><ul class="people">${people}</ul></section>`;
}

function directory(db, user, lang, s, params) {
  const query = String(params.get("q") || "").trim().toLowerCase();
  const roleFilter = ALL_ROLES.includes(params.get("role")) ? params.get("role") : "";
  const rows = db.users
    .filter((item) => ALL_ROLES.includes(item.role) && (!roleFilter || item.role === roleFilter) && (!query || item.name.toLowerCase().includes(query) || item.email.toLowerCase().includes(query)))
    .sort((a, b) => a.name.localeCompare(b.name, lang === "ar" ? "ar" : "en"));
  const body = rows.map((item) => {
    const next = item.status === "active" ? "suspended" : "active";
    const form = item.id === user.id ? "" : `<form class="row-actions" method="post" action="/staff/users/${item.id}/status"><input type="hidden" name="status" value="${next}">${reasonInput(s)}<button class="btn small${next === "suspended" ? " secondary" : ""}" type="submit">${escapeHtml(next === "suspended" ? s.suspend : s.restore)}</button></form>`;
    return `<tr><td>${escapeHtml(item.name)}<small class="ltr-field">${escapeHtml(item.email)}</small></td><td>${escapeHtml(roleName(s, item.role))}</td><td><span class="status ${item.status === "active" ? "confirmed" : "rejected"}">${escapeHtml(item.status === "active" ? s.activeStatus : s.suspendedStatus)}</span></td><td>${form}</td></tr>`;
  }).join("");
  const roleOptions = [`<option value="">${lang === "ar" ? "كل الأدوار" : "All roles"}</option>`, ...ALL_ROLES.map((role) => `<option value="${role}"${role === roleFilter ? " selected" : ""}>${escapeHtml(roleName(s, role))}</option>`)].join("");
  const links = db.links.filter((item) => item.status === "active").map((link) => {
    const parent = db.users.find((item) => item.id === link.parentId);
    const student = db.users.find((item) => item.id === link.studentId);
    return `<tr><td>${escapeHtml(parent?.name || "")}<small class="ltr-field">${escapeHtml(parent?.email || "")}</small></td><td>${escapeHtml(student?.name || "")}<small class="ltr-field">${escapeHtml(student?.email || "")}</small></td><td><form class="row-actions" method="post" action="/staff/links/${link.id}/revoke">${reasonInput(s)}<button class="btn small secondary" type="submit">${escapeHtml(s.revokeLink)}</button></form></td></tr>`;
  }).join("");
  const search = `<form class="filter-bar people-tools" method="get" action="/staff/people"><input name="q" value="${escapeHtml(query)}" placeholder="${escapeHtml(s.searchPeople)}"><select name="role">${roleOptions}</select><button class="btn small" type="submit">${escapeHtml(s.filter)}</button></form>`;
  const people = rows.length ? tableOf([escapeHtml(s.name), escapeHtml(s.inviteRole), lang === "ar" ? "الحالة" : "Status", ""], body) : none(s);
  const family = links ? tableOf([escapeHtml(s.parent), escapeHtml(s.student), ""], links) : none(s);
  return `<section class="tool"><h2>${escapeHtml(s.navPeople)}</h2>${search}${people}</section><section class="tool"><h2>${escapeHtml(s.familyLinks)}</h2>${family}</section>`;
}

// Pay desk with filters, exchange rates, receiving accounts and (admin) manual grants.
function financeTools(db, user, lang, s, params) {
  const status = PAY_STATUSES.includes(params.get("status")) ? params.get("status") : "submitted";
  const query = String(params.get("q") || "").trim().toLowerCase();
  const matches = (item) => !query || item.reference.toLowerCase().includes(query) || personName(db, item.studentId).toLowerCase().includes(query) || personName(db, item.payerId).toLowerCase().includes(query);
  const rows = db.payments.filter((item) => (status === "all" || item.status === status) && matches(item)).sort((a, b) => String(b.createdAt).localeCompare(String(a.createdAt)));
  const statusOptions = [["submitted", s.statusSubmitted], ["confirmed", s.statusConfirmed], ["rejected", s.statusRejected], ["all", lang === "ar" ? "الكل" : "All"]].map(([value, label]) => `<option value="${value}"${value === status ? " selected" : ""}>${escapeHtml(label)}</option>`).join("");
  const rates = db.rates.map((item) => `<span class="chip ltr-field">1 ${escapeHtml(item.currency)} = ${escapeHtml(String(item.sypPerUnit))} SYP</span>`).join(" ");
  const accounts = db.accounts.filter((item) => item.active).map((item) => `<li><strong>${escapeHtml(item.holder)}</strong> <span class="chip">${escapeHtml(item.region)}</span><small>${escapeHtml(item.instructions)}</small></li>`).join("") || `<li class="muted">${escapeHtml(s.noneYet)}</li>`;
  const courseOptions = db.courses.filter((item) => item.published).map((item) => `<option value="${item.id}">${escapeHtml(courseName(db, item.id, lang))}</option>`).join("");
  const desk = `<section class="tool"><h2>${escapeHtml(s.payDesk)}</h2><p class="muted">${escapeHtml(s.step3)}</p><form class="filter-bar people-tools" method="get" action="/staff/finance"><input name="q" value="${escapeHtml(query)}" placeholder="${escapeHtml(s.reference)}"><select name="status">${statusOptions}</select><button class="btn small" type="submit">${escapeHtml(s.filter)}</button></form>${paymentTable(db, rows, lang, s)}</section>`;
  const rateTool = `<section class="tool"><h2>${escapeHtml(s.rates)}</h2><p class="row">${rates}</p><form method="post" action="/staff/rates">${field(s.currency, "currency", "text", 'class="ltr-field" maxlength="3" required')}${field(s.perUnit, "sypPerUnit", "number", 'class="ltr-field" min="0.01" step="0.01" required')}<p class="actions"><button class="btn" type="submit">${escapeHtml(s.saveRate)}</button></p></form></section>`;
  const accountTool = `<section class="tool"><h2>${escapeHtml(s.accounts)}</h2><ul class="people">${accounts}</ul><form method="post" action="/staff/accounts">${field(s.holder, "holder", "text", "required")}${selectField(s.region, "region", regionOptions(s))}${field(s.instructions, "instructions", "text", "required")}<p class="actions"><button class="btn" type="submit">${escapeHtml(s.saveAccount)}</button></p></form></section>`;
  const grant = CAN.grantAccess.includes(user.role) ? `<section class="tool"><h2>${escapeHtml(s.grantAccess)}</h2><p>${escapeHtml(s.grantLead)}</p><form method="post" action="/staff/grants">${field(s.studentEmail, "studentEmail", "email", 'class="ltr-field" required')}${selectField(s.courses, "courseId", courseOptions, "required")}${field(s.grantReason, "reason", "text", "required")}${field(s.until, "until", "date")}<p class="actions"><button class="btn" type="submit">${escapeHtml(s.grantAccess)}</button></p></form></section>` : "";
  return `${desk}${rateTool}${accountTool}${grant}`;
}

function inviteTool(s, invitePath) {
  const roles = ["SUP", "CNT", "SUPP", "FIN", "ADM"].map((role) => `<option value="${role}">${escapeHtml(roleName(s, role))}</option>`).join("");
  return `<section class="tool"><h2>${escapeHtml(s.invites)}</h2><p class="muted">${escapeHtml(s.orgOnly)}</p>${invitePath ? `<p class="path-box">${escapeHtml(invitePath)}</p>` : ""}<form method="post" action="/staff/invites">${field(s.inviteEmail, "email", "email", 'class="ltr-field" required')}${selectField(s.inviteRole, "role", roles)}<p class="actions"><button class="btn" type="submit">${escapeHtml(s.sendInvite)}</button></p></form></section>`;
}

function auditLog(db, s) {
  const rows = db.audit.slice(0, 40).map((item) => {
    const actor = db.users.find((row) => row.id === item.actor);
    return `<tr><td class="ltr-field">${escapeHtml(String(item.at || "").slice(0, 16).replace("T", " "))}</td><td>${escapeHtml(actor?.name || "")}<small>${escapeHtml(item.role || "")}</small></td><td>${escapeHtml(item.action || "")}</td><td>${escapeHtml(item.result || "")}</td></tr>`;
  }).join("");
  return `<section class="tool"><h2>${escapeHtml(s.navAudit)}</h2>${rows ? tableOf([escapeHtml(s.paidAt), escapeHtml(s.name), escapeHtml(s.inviteRole), escapeHtml(s.audit)], rows) : none(s)}</section>`;
}

function overviewCounts(db, s) {
  const active = (role) => db.users.filter((item) => item.role === role && item.status === "active").length;
  const pending = db.payments.filter((item) => item.status === "submitted").length;
  return `<section class="stats">${stat(active("STU"), s.studentsTotal)}${stat(active("PAR"), s.parentsTotal)}${stat(active("TEA"), s.teachersTotal)}${stat(pending, s.pendingTotal)}</section>`;
}

function pendingTransfers(db, lang, s) {
  const submitted = db.payments.filter((item) => item.status === "submitted");
  const rows = submitted.slice(0, 6).map((item) => `<tr><td>${escapeHtml(courseName(db, item.courseId, lang))}</td><td>${escapeHtml(personName(db, item.studentId))}</td><td class="ltr-field">${escapeHtml(formatSyp(item.syp))}</td><td class="ltr-field">${escapeHtml(item.reference)}</td></tr>`).join("");
  const list = submitted.length ? tableOf([escapeHtml(s.courses), escapeHtml(s.student), escapeHtml(s.dueLabel), escapeHtml(s.reference)], rows) : `<p class="muted">${escapeHtml(s.nothingDue)}</p>`;
  return `<section class="tool"><h2>${escapeHtml(s.payDesk)}</h2>${list}<p class="actions"><a class="btn small" href="/staff/finance">${escapeHtml(s.payDesk)}</a></p></section>`;
}

// One body per staff page; the route has already checked the role for that page.
export function staffHome(db, user, lang, notice = "", pageView = "home", extra = null, url = null) {
  const s = t(lang);
  const params = url?.searchParams || new URLSearchParams();
  const alert = noticeAlert(s, notice);
  const may = (ability) => CAN[ability].includes(user.role);
  const money = may("handleMoney");
  if (pageView === "people") return `<div class="desk">${welcome(s, user, lang, s.provisionLead)}${alert}${directory(db, user, lang, s, params)}<div class="ops"><div class="stack">${may("managePeople") ? provisionTools(db, s, extra) : ""}</div></div></div>${dobToggle}`;
  if (pageView === "finance") return `<div class="desk">${welcome(s, user, lang, s.payDesk)}${alert}<div class="stack">${money ? financeTools(db, user, lang, s, params) : ""}</div></div>`;
  if (pageView === "invites") return `<div class="desk">${welcome(s, user, lang, s.navInvites)}${alert}<div class="stack">${may("inviteStaff") ? inviteTool(s, extra?.invitePath) : ""}</div></div>`;
  if (pageView === "audit") return `<div class="desk">${welcome(s, user, lang, s.navAudit)}${alert}${auditLog(db, s)}</div>`;
  const head = `${welcome(s, user, lang, s.staffLead)}${overviewCounts(db, s)}`;
  if (user.role === "ADM") return `<div class="desk">${head}${alert}<div class="ops"><div class="stack">${provisionTools(db, s, extra)}</div><div class="stack">${pendingTransfers(db, lang, s)}</div></div></div>${dobToggle}`;
  if (money) return `<div class="desk">${head}${pendingTransfers(db, lang, s)}</div>`;
  return `<div class="desk">${head}</div>`;
}
