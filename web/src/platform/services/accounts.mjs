// Identity and provisioning (DEC-IAM-001, DEC-IAM-004, DEC-PROV-001). Every write is audited.
import crypto from "node:crypto";
import { dummyVerify, hashPassword, passwordError, randomBase32, randomToken, sha256, verifyPassword } from "../../shared/crypto.mjs";
import { STAFF_ROLES, ageFlags, ageOn } from "../../shared/domain.mjs";
import { enterAccount, isLocked, issueSession, mfaTicket, pickTicket, sessionCookie } from "../session.mjs";
import { addAudit, withDb } from "../store.mjs";

export const MIN_REASON = 3;
export const PROVISIONED_ROLES = ["STU", "PAR", "TEA"];
const INVITE_HOURS = 72;

export const normalEmail = (value) => String(value || "").trim().toLowerCase();
const clean = (value) => String(value || "").trim();

function matchingAccounts(db, email, password) {
  const found = db.users.filter((item) => item.email === email);
  if (!found.length) {
    dummyVerify(password);
    return [];
  }
  return found.filter((item) => verifyPassword(password, item.passwordHash));
}

// Result: { error } | { pick } | { mfa } | { cookie, next }
export function login(emailInput, password, next) {
  const email = normalEmail(emailInput);
  if (!email || !password) return Promise.resolve({ error: "invalid" });
  return withDb((db) => {
    if (isLocked(db, email)) return { error: "locked" };
    const matches = matchingAccounts(db, email, password);
    if (!matches.length) {
      db.attempts.push({ email, at: new Date().toISOString() });
      addAudit(db, { actor: email, role: "login", action: "login", result: "invalid" });
      return { error: "invalid" };
    }
    const active = matches.filter((item) => item.status === "active");
    if (!active.length) return { error: matches.some((item) => item.status === "suspended") ? "suspended" : "pending" };
    if (active.length > 1) return { pick: pickTicket(active, next) };
    return enterAccount(db, active[0], next);
  });
}

export function chooseAccount(ticket, userId) {
  return withDb((db) => {
    const user = ticket?.ids?.includes(userId) ? db.users.find((item) => item.id === userId && item.status === "active") : null;
    return user ? enterAccount(db, user, ticket.next) : { error: "invalid" };
  });
}

export function logout(found) {
  return withDb((db) => {
    db.sessions = db.sessions.filter((item) => item.id !== found.session.id);
    addAudit(db, { actor: found.user.id, role: found.user.role, action: "logout", result: "ok" });
  });
}

export function completeMfa(userId) {
  return withDb((db) => {
    const user = db.users.find((item) => item.id === userId);
    user.mfaEnrolled = true;
    return issueSession(db, user);
  });
}

export function verifyCode(emailInput, role, code) {
  const email = normalEmail(emailInput);
  return withDb((db) => {
    const match = db.codes.find((item) => item.email === email && item.role === role && item.exp > Date.now() && item.hash === sha256(code || ""));
    const user = db.users.find((item) => item.email === email && item.role === role);
    if (!match || !user) return false;
    user.status = "active";
    db.codes = db.codes.filter((item) => item !== match);
    addAudit(db, { actor: user.id, role, action: "verify", result: "ok" });
    return true;
  });
}

function newUser({ role, email, name, password, dob = "", flags = { minor: false, under13: false }, region = "SY", mfaSecret = "" }) {
  return {
    id: crypto.randomUUID(),
    role,
    email,
    name,
    passwordHash: hashPassword(password),
    dob,
    minor: flags.minor,
    under13: flags.under13,
    status: "active",
    region,
    mfaSecret,
    mfaEnrolled: false,
    createdAt: new Date().toISOString(),
  };
}

// Result: { error: "outOfRange" | "weak" | "conflict" } | { ok, role, email, name }
export function provisionAccount(actor, form) {
  const role = PROVISIONED_ROLES.includes(form.role) ? form.role : "";
  const email = normalEmail(form.email);
  const name = clean(form.name);
  const age = role === "STU" ? ageOn(form.dob) : null;
  if (role === "STU" && (age === null || age < 5 || age > 40)) return Promise.resolve({ error: "outOfRange" });
  if (!role || !name || !email || passwordError(form.password, email)) return Promise.resolve({ error: "weak" });
  return withDb((db) => {
    if (db.users.some((item) => item.email === email && item.role === role)) return { error: "conflict" };
    const flags = role === "STU" ? ageFlags(age) : undefined;
    db.users.push(newUser({ role, email, name, password: form.password, dob: role === "STU" ? form.dob : "", flags, region: form.region === "EU" ? "EU" : "SY" }));
    addAudit(db, { actor: actor.id, role: "ADM", action: "provision", result: `${role}:${email}` });
    return { ok: true, role, email, name };
  });
}

export function linkFamily(actor, parentEmail, studentEmail) {
  return withDb((db) => {
    const parent = db.users.find((item) => item.email === normalEmail(parentEmail) && item.role === "PAR" && item.status === "active");
    const student = db.users.find((item) => item.email === normalEmail(studentEmail) && item.role === "STU" && item.status === "active");
    if (!parent || !student) return { error: "linkMissing" };
    if (!db.links.some((item) => item.parentId === parent.id && item.studentId === student.id && item.status === "active")) {
      db.links.push({ id: crypto.randomUUID(), parentId: parent.id, studentId: student.id, status: "active", createdAt: new Date().toISOString() });
    }
    addAudit(db, { actor: actor.id, role: "ADM", action: "family.link", result: student.id });
    return { ok: true };
  });
}

export function revokeLink(actor, linkId, reasonInput) {
  const reason = clean(reasonInput);
  if (reason.length < MIN_REASON) return Promise.resolve({ error: "reasonShort" });
  return withDb((db) => {
    const link = db.links.find((item) => item.id === linkId && item.status === "active");
    if (!link) return { error: "missing" };
    Object.assign(link, { status: "revoked", revokedAt: new Date().toISOString(), reason });
    addAudit(db, { actor: actor.id, role: "ADM", action: "family.revoke", result: link.studentId });
    return { ok: true };
  });
}

export function setAccountStatus(actor, userId, status, reasonInput) {
  const next = ["active", "suspended"].includes(status) ? status : "";
  const reason = clean(reasonInput);
  if (userId === actor.id) return Promise.resolve({ error: "selfStatus" });
  if (!next || reason.length < MIN_REASON) return Promise.resolve({ error: "reasonShort" });
  return withDb((db) => {
    const person = db.users.find((item) => item.id === userId);
    if (!person) return { error: "missing" };
    person.status = next;
    if (next === "suspended") db.sessions = db.sessions.filter((item) => item.userId !== person.id);
    addAudit(db, { actor: actor.id, role: "ADM", action: next === "suspended" ? "user.suspend" : "user.restore", result: `${person.role}:${person.email}` });
    return { ok: true };
  });
}

// Staff accounts only arrive by invite; the raw token exists only in the returned path.
export function createInvite(actor, emailInput, role) {
  const email = normalEmail(emailInput);
  if (!STAFF_ROLES.includes(role) || !email) return Promise.resolve({ error: "invalid" });
  const token = randomToken(24);
  return withDb((db) => {
    db.invites.push({ tokenHash: sha256(token), email, role, exp: Date.now() + INVITE_HOURS * 3600 * 1000, used: false, createdBy: actor.id });
    addAudit(db, { actor: actor.id, role: "ADM", action: "invite", result: role });
    return { invitePath: `/invite/${token}` };
  });
}

export function findInvite(db, token) {
  return db.invites.find((item) => item.tokenHash === sha256(token) && !item.used && item.exp > Date.now()) || null;
}

// Result: { error } | { mfa } | { cookie, next }
export function acceptInvite(token, form) {
  return withDb((db) => {
    const invite = findInvite(db, token);
    if (!invite) return { error: "expired" };
    if (passwordError(form.password, invite.email)) return { error: "weak" };
    if (db.users.some((item) => item.email === invite.email && item.role === invite.role)) return { error: "conflict" };
    const staff = STAFF_ROLES.includes(invite.role);
    const user = newUser({ role: invite.role, email: invite.email, name: clean(form.name) || invite.email, password: form.password, mfaSecret: staff ? randomBase32() : "" });
    db.users.push(user);
    invite.used = true;
    addAudit(db, { actor: user.id, role: user.role, action: "invite.accept", result: "ok" });
    if (staff) return { mfa: mfaTicket(user) };
    return { cookie: sessionCookie(issueSession(db, user)), next: "/teacher" };
  });
}
