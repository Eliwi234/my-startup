import crypto from "node:crypto";
import { COOKIES, IDLE_HOURS, LOGIN_LOCK } from "../config.mjs";
import { clearCookie, cookie, localPath, redirect, send } from "../http/respond.mjs";
import { randomBase32, sign, unsign } from "../shared/crypto.mjs";
import { STAFF_ROLES, parseCookies } from "../shared/domain.mjs";
import { homeFor } from "../shared/ui.mjs";
import { addAudit, getSecret, withDb } from "./store.mjs";
import { forbiddenPage } from "./views/common.mjs";

export const secret = getSecret();

const TOUCH_AFTER_MS = 60 * 1000;
const idleMs = (role) => (IDLE_HOURS[role] || 8) * 3600 * 1000;

export function langOf(req) {
  return parseCookies(req.headers.cookie)[COOKIES.lang] === "en" ? "en" : "ar";
}

export function currentUser(req, db) {
  const token = unsign(parseCookies(req.headers.cookie)[COOKIES.session], secret);
  if (!token?.sid) return null;
  const session = db.sessions.find((item) => item.id === token.sid);
  if (!session) return null;
  const user = db.users.find((item) => item.id === session.userId && item.role === session.role && item.status === "active");
  if (!user) return null;
  const idle = Date.now() - new Date(session.lastSeen).getTime();
  if (idle > idleMs(user.role)) return null;
  if (idle > TOUCH_AFTER_MS) touch(session.id);
  return { user, session };
}

function touch(sessionId) {
  withDb((state) => {
    const row = state.sessions.find((item) => item.id === sessionId);
    if (row) row.lastSeen = new Date().toISOString();
  }).catch(() => undefined);
}

// Returns the signed-in account when its role is allowed; otherwise answers the request itself.
export function guard(req, res, db, roles, currentPath, lang) {
  const found = currentUser(req, db);
  if (!found) {
    redirect(res, `/login?next=${encodeURIComponent(currentPath)}`);
    return null;
  }
  if (!roles.includes(found.user.role)) {
    send(res, 403, forbiddenPage(lang, found.user, currentPath));
    return null;
  }
  return found;
}

export function sessionCookie(record) {
  return cookie(COOKIES.session, sign({ sid: record.id }, secret), Math.round((IDLE_HOURS[record.role] || 8) * 3600));
}

export function issueSession(db, user) {
  const now = Date.now();
  db.sessions = db.sessions.filter((item) => {
    const owner = db.users.find((row) => row.id === item.userId);
    return owner && now - new Date(item.lastSeen).getTime() <= idleMs(owner.role);
  });
  const record = { id: crypto.randomUUID(), userId: user.id, role: user.role, issuedAt: new Date(now).toISOString(), lastSeen: new Date(now).toISOString() };
  db.sessions.push(record);
  addAudit(db, { actor: user.id, role: user.role, action: "login", result: "ok" });
  return record;
}

export function isLocked(db, email) {
  const since = Date.now() - LOGIN_LOCK.windowMs;
  db.attempts = db.attempts.filter((item) => new Date(item.at).getTime() > since);
  return db.attempts.filter((item) => item.email === email).length >= LOGIN_LOCK.attempts;
}

export function mfaTicket(user) {
  return sign({ uid: user.id, exp: Date.now() + 10 * 60 * 1000 }, secret);
}

// Staff go through MFA first; everyone else gets a session straight away.
export function enterAccount(db, user, next) {
  if (STAFF_ROLES.includes(user.role)) {
    if (!user.mfaSecret) user.mfaSecret = randomBase32();
    return { mfa: mfaTicket(user) };
  }
  const home = homeFor(user.role);
  const target = localPath(next, home);
  return { cookie: sessionCookie(issueSession(db, user)), next: target.startsWith(home) ? target : home };
}

export function finishLogin(res, result) {
  if (result.mfa) {
    redirect(res, "/staff/mfa", [cookie(COOKIES.mfa, result.mfa, 600), clearCookie(COOKIES.pick)]);
    return;
  }
  redirect(res, result.next, [result.cookie, clearCookie(COOKIES.pick)]);
}

export function mfaUser(req, db) {
  const token = unsign(parseCookies(req.headers.cookie)[COOKIES.mfa], secret);
  if (!token?.uid || token.exp < Date.now()) return null;
  const user = db.users.find((item) => item.id === token.uid && STAFF_ROLES.includes(item.role) && item.status === "active");
  return user ? { user, enroll: !user.mfaEnrolled } : null;
}

export function pickTicket(users, next) {
  return sign({ ids: users.map((item) => item.id), next: next || "", exp: Date.now() + 5 * 60 * 1000 }, secret);
}

export function readPickTicket(req) {
  const token = unsign(parseCookies(req.headers.cookie)[COOKIES.pick], secret);
  return token?.ids && token.exp > Date.now() ? token : null;
}
