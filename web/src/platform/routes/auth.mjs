import { COOKIES } from "../../config.mjs";
import { clearCookie, cookie, redirect, send } from "../../http/respond.mjs";
import { currentTotp, totpMatches } from "../../shared/crypto.mjs";
import { acceptInvite, chooseAccount, completeMfa, findInvite, login, logout, verifyCode } from "../services/accounts.mjs";
import { currentUser, finishLogin, mfaUser, readPickTicket, sessionCookie } from "../session.mjs";
import { readDb } from "../store.mjs";
import { closedRegister, invitePage, mfaPage, renderLogin, renderPick } from "../views/auth.mjs";
import { messagePage } from "../views/common.mjs";

const LOCAL_ADMIN = "admin@nexora.local";

export function authRoutes(router) {
  router.get("/login", ({ res, url, lang }) => {
    send(res, 200, renderLogin(lang, { error: url.searchParams.get("error") || "", next: url.searchParams.get("next") || "" }));
  });

  router.post("/login", async ({ res, lang, form }) => {
    const input = await form();
    const result = await login(input.email, input.password, input.next);
    if (result.error) return send(res, input.email && input.password ? 401 : 400, renderLogin(lang, { error: result.error, next: input.next || "" }));
    if (result.pick) return redirect(res, "/login/choose", [cookie(COOKIES.pick, result.pick, 300)]);
    finishLogin(res, result);
  });

  // One door, several accounts with the same credentials: the person picks which one (DEC-IAM-004).
  router.get("/login/choose", ({ req, res, lang }) => {
    const ticket = readPickTicket(req);
    const users = ticket ? readDb().users.filter((item) => ticket.ids.includes(item.id) && item.status === "active") : [];
    if (!users.length) return redirect(res, "/login");
    send(res, 200, renderPick(lang, users));
  });

  router.post("/login/choose", async ({ req, res, lang, form }) => {
    const input = await form();
    const result = await chooseAccount(readPickTicket(req), input.userId);
    if (result.error) return send(res, 401, renderLogin(lang, { error: "invalid" }));
    finishLogin(res, result);
  });

  router.post("/logout", async ({ req, res }) => {
    const found = currentUser(req, readDb());
    if (found) await logout(found);
    redirect(res, "/", [clearCookie(COOKIES.session), clearCookie(COOKIES.mfa)]);
  });

  // DEC-PROV-001: no public sign-up; accounts are created by an administrator.
  for (const path of ["/register", "/register/student", "/register/parent"]) {
    router.any(path, ({ res, lang }) => send(res, 403, closedRegister(lang)));
  }

  router.get("/forgot", ({ res, lang, s }) => {
    send(res, 200, messagePage(lang, { title: s.forgot, text: s.forgotLead, iconName: "shield", action: { href: "/login", label: s.backLogin, secondary: true }, currentPath: "/forgot" }));
  });

  router.post("/verify", async ({ res, lang, s, form }) => {
    const input = await form();
    const role = input.role === "PAR" ? "PAR" : "STU";
    const ok = await verifyCode(input.email, role, input.code);
    send(res, ok ? 200 : 400, messagePage(lang, { title: ok ? s.activated : s.badCode, action: { href: `/login?portal=${role === "PAR" ? "parent" : "student"}`, label: s.enter }, currentPath: "/verify" }));
  });

  router.get("/staff/mfa", ({ req, res, lang }) => {
    const pending = mfaUser(req, readDb());
    if (!pending) return redirect(res, "/login?portal=staff");
    const localCode = pending.user.email === LOCAL_ADMIN ? currentTotp(pending.user.mfaSecret) : "";
    send(res, 200, mfaPage(lang, { enroll: pending.enroll, secretText: pending.user.mfaSecret, localCode }));
  });

  router.post("/staff/mfa", async ({ req, res, lang, form }) => {
    const pending = mfaUser(req, readDb());
    if (!pending) return redirect(res, "/login?portal=staff");
    const input = await form();
    if (!totpMatches(pending.user.mfaSecret, input.code)) return send(res, 401, mfaPage(lang, { failed: true }));
    const session = await completeMfa(pending.user.id);
    redirect(res, "/staff", [sessionCookie(session), clearCookie(COOKIES.mfa)]);
  });

  router.get("/invite/:token", ({ res, url, lang, s, params }) => {
    const invite = findInvite(readDb(), params.token);
    if (!invite) return send(res, 410, messagePage(lang, { title: s.expiredInvite, action: { href: "/login?portal=staff", label: s.enter }, currentPath: url.pathname }));
    send(res, 200, invitePage(lang, invite, url.pathname));
  });

  router.post("/invite/:token", async ({ res, url, lang, s, params, form }) => {
    const result = await acceptInvite(params.token, await form());
    if (result.error) return send(res, 410, messagePage(lang, { title: s[result.error] || s.expiredInvite, currentPath: url.pathname }));
    if (result.mfa) return redirect(res, "/staff/mfa", [cookie(COOKIES.mfa, result.mfa, 600)]);
    redirect(res, result.next, [result.cookie]);
  });
}
