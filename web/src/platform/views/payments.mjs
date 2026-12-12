import { courseName, personName } from "../queries.mjs";
import { escapeHtml, formatSyp } from "../../shared/domain.mjs";

export function paymentTable(db, rows, lang, s) {
  const label = { submitted: s.statusSubmitted, confirmed: s.statusConfirmed, rejected: s.statusRejected };
  if (!rows.length) return `<p class="muted">${escapeHtml(s.nothingDue)}</p>`;
  const body = rows.map((item) => {
    const when = String(item.createdAt || "").slice(0, 16).replace("T", " ");
    const account = db.accounts.find((row) => row.id === item.accountId);
    const action = item.status === "submitted"
      ? `<div class="row-actions"><form method="post" action="/staff/payments/${item.id}/confirm"><button class="btn small" type="submit">${escapeHtml(s.confirmReceipt)}</button></form><form method="post" action="/staff/payments/${item.id}/reject"><input class="inline-reason" name="reason" required minlength="3" placeholder="${escapeHtml(s.rejectReason)}" aria-label="${escapeHtml(s.rejectReason)}"><button class="btn small secondary" type="submit">${escapeHtml(s.rejectReceipt)}</button></form></div>`
      : `<span class="status ${escapeHtml(item.status)}">${escapeHtml(label[item.status] || item.status)}</span>${item.reason ? `<small>${escapeHtml(item.reason)}</small>` : ""}`;
    return `<tr><td>${escapeHtml(courseName(db, item.courseId, lang))}<small>${escapeHtml(account?.holder || "")}</small></td><td>${escapeHtml(personName(db, item.studentId))}<small>${escapeHtml(s.payer)}: ${escapeHtml(personName(db, item.payerId))}</small></td><td class="ltr-field">${escapeHtml(formatSyp(item.syp))}<small class="ltr-field">${escapeHtml(item.reference)}</small></td><td class="ltr-field">${escapeHtml(when)}</td><td>${action}</td></tr>`;
  }).join("");
  return `<div class="table-wrap"><table><thead><tr><th>${escapeHtml(s.courses)}</th><th>${escapeHtml(s.student)}</th><th>${escapeHtml(s.dueLabel)}</th><th>${escapeHtml(s.paidAt)}</th><th></th></tr></thead><tbody>${body}</tbody></table></div>`;
}

export function paymentsBlock(db, rows, lang, s, showChild) {
  if (!rows.length) return "";
  const label = { submitted: s.statusSubmitted, confirmed: s.statusConfirmed, rejected: s.statusRejected };
  const items = [...rows].sort((a, b) => String(b.createdAt).localeCompare(String(a.createdAt))).map((item) => {
    const child = showChild ? personName(db, item.studentId) : "";
    const when = String(item.createdAt || "").slice(0, 16).replace("T", " ");
    return `<li class="pay-row"><span><strong>${escapeHtml(courseName(db, item.courseId, lang))}</strong><small>${child ? `${escapeHtml(child)} · ` : ""}<span class="ltr-field">${escapeHtml(formatSyp(item.syp))}</span> · <span class="ltr-field">${escapeHtml(item.reference)}</span> · <span class="ltr-field">${escapeHtml(when)}</span></small>${item.reason ? `<small>${escapeHtml(item.reason)}</small>` : ""}</span><span class="status ${escapeHtml(item.status)}">${escapeHtml(label[item.status] || item.status)}</span></li>`;
  }).join("");
  return `<section class="panel block"><h2>${escapeHtml(s.myPayments)}</h2><ul class="pay-list">${items}</ul></section>`;
}
