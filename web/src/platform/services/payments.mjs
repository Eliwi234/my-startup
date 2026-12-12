// Bank-transfer money flow (DEC-PAY-001 / DEC-CUR-001): amounts in SYP, access opens only on staff confirmation.
import crypto from "node:crypto";
import { amountDueSyp } from "../../shared/domain.mjs";
import { hasAccess, pickAccount } from "../queries.mjs";
import { addAudit, withDb } from "../store.mjs";
import { MIN_REASON, normalEmail } from "./accounts.mjs";

const clean = (value) => String(value || "").trim();
const now = () => new Date().toISOString();

function openCourse(db, studentId, courseId, entitlement) {
  if (!hasAccess(db, studentId, courseId)) db.entitlements.push({ id: crypto.randomUUID(), studentId, courseId, ...entitlement });
  if (!db.enrollments.some((item) => item.studentId === studentId && item.courseId === courseId)) {
    db.enrollments.push({ id: crypto.randomUUID(), studentId, courseId, at: now() });
  }
}

const isPending = (db, studentId, courseId) => db.payments.some((item) => item.studentId === studentId && item.courseId === courseId && item.status === "submitted");

// Result: { error: "forbidden" } | { error: "invalid" } | { ok }
export function submitPayment(payer, courseId, form) {
  const reference = clean(form.reference);
  return withDb((db) => {
    const course = db.courses.find((item) => item.id === courseId && item.published);
    const due = course ? amountDueSyp(course, db.rates) : { error: "missing" };
    if (!course || !due.syp) return { error: "invalid" };
    if (payer.role === "STU" && payer.minor) return { error: "forbidden" };
    const studentId = payer.role === "STU" ? payer.id : form.studentId;
    const linked = db.links.some((item) => item.parentId === payer.id && item.studentId === studentId && item.status === "active");
    if (payer.role === "PAR" && !linked) return { error: "forbidden" };
    if (!reference || hasAccess(db, studentId, course.id) || isPending(db, studentId, course.id)) return { error: "invalid" };
    const account = pickAccount(db, payer.region);
    if (!account) return { error: "invalid" };
    db.payments.push({ id: crypto.randomUUID(), courseId: course.id, payerId: payer.id, studentId, accountId: account.id, reference, syp: due.syp, rate: due.rate, currency: due.currency, status: "submitted", createdAt: now() });
    addAudit(db, { actor: payer.id, role: payer.role, action: "payment.submit", result: "submitted" });
    return { ok: true };
  });
}

export function confirmPayment(actor, paymentId) {
  return withDb((db) => {
    const payment = db.payments.find((item) => item.id === paymentId && item.status === "submitted");
    if (!payment) return { error: "missing" };
    Object.assign(payment, { status: "confirmed", confirmedBy: actor.id, confirmedAt: now() });
    openCourse(db, payment.studentId, payment.courseId, { source: "course_payment", paymentId: payment.id });
    addAudit(db, { actor: actor.id, role: actor.role, action: "payment.confirm", result: payment.id });
    return { ok: true };
  });
}

export function rejectPayment(actor, paymentId, reasonInput) {
  const reason = clean(reasonInput);
  if (reason.length < MIN_REASON) return Promise.resolve({ error: "reasonShort" });
  return withDb((db) => {
    const payment = db.payments.find((item) => item.id === paymentId && item.status === "submitted");
    if (!payment) return { error: "missing" };
    Object.assign(payment, { status: "rejected", reason, rejectedBy: actor.id, rejectedAt: now() });
    addAudit(db, { actor: actor.id, role: actor.role, action: "payment.reject", result: payment.id });
    return { ok: true };
  });
}

// Admin-only manual access, e.g. scholarships; optional end date.
export function grantAccess(actor, form) {
  const email = normalEmail(form.studentEmail);
  const reason = clean(form.reason);
  const until = /^\d{4}-\d{2}-\d{2}$/.test(form.until || "") ? form.until : "";
  return withDb((db) => {
    const student = db.users.find((item) => item.email === email && item.role === "STU" && item.status === "active");
    const course = db.courses.find((item) => item.id === form.courseId && item.published);
    if (!student || !course || reason.length < MIN_REASON) return { error: "grantMissing" };
    if (until && until < now().slice(0, 10)) return { error: "grantMissing" };
    if (hasAccess(db, student.id, course.id)) return { error: "opened" };
    openCourse(db, student.id, course.id, { source: "admin_grant", reason, grantedBy: actor.id, expiresAt: until ? `${until}T23:59:59.000Z` : "", at: now() });
    addAudit(db, { actor: actor.id, role: "ADM", action: "entitlement.grant", result: `${course.id}:${email}` });
    return { ok: true };
  });
}

export function saveRate(actor, form) {
  const currency = clean(form.currency).toUpperCase();
  const sypPerUnit = Number(form.sypPerUnit);
  if (!/^[A-Z]{3}$/.test(currency) || currency === "SYP" || !Number.isFinite(sypPerUnit) || sypPerUnit <= 0) return Promise.resolve({ error: "invalid" });
  return withDb((db) => {
    db.rates = db.rates.filter((item) => item.currency !== currency);
    db.rates.push({ currency, sypPerUnit, active: true, at: now(), by: actor.id });
    addAudit(db, { actor: actor.id, role: actor.role, action: "fx.rate", result: currency });
    return { ok: true };
  });
}

export function addReceivingAccount(actor, form) {
  const holder = clean(form.holder);
  const instructions = clean(form.instructions);
  const region = form.region === "EU" ? "EU" : "SY";
  if (!holder || !instructions) return Promise.resolve({ error: "invalid" });
  return withDb((db) => {
    db.accounts.push({ id: crypto.randomUUID(), holder, region, currency: "SYP", instructions, active: true, sample: false });
    addAudit(db, { actor: actor.id, role: actor.role, action: "account.add", result: region });
    return { ok: true };
  });
}
