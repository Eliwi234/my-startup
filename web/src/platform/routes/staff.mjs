import { redirect, send } from "../../http/respond.mjs";
import { page } from "../../shared/ui.mjs";
import { CAN, STAFF_NOTICES, STAFF_PAGES } from "../permissions.mjs";
import { createInvite, linkFamily, provisionAccount, revokeLink, setAccountStatus } from "../services/accounts.mjs";
import { addReceivingAccount, confirmPayment, grantAccess, rejectPayment, saveRate } from "../services/payments.mjs";
import { guard } from "../session.mjs";
import { readDb } from "../store.mjs";
import { staffHome } from "../views/staff.mjs";

function renderDesk(ctx, user, view, { notice = "", status = 200, extra = null } = {}) {
  const { res, url, lang, s } = ctx;
  const desk = STAFF_PAGES[view];
  send(res, status, page({ lang, title: s[desk.title], body: staffHome(readDb(), user, lang, notice, view, extra, url), user, currentPath: desk.path }));
}

// Runs the guard, reads the form, then hands the signed-in staff member to the action.
function action(roles, run) {
  return async (ctx) => {
    const found = guard(ctx.req, ctx.res, readDb(), roles, ctx.url.pathname, ctx.lang);
    if (!found) return;
    await run(ctx, found.user, await ctx.form());
  };
}

export function staffRoutes(router) {
  for (const [view, desk] of Object.entries(STAFF_PAGES)) {
    router.get(desk.path, (ctx) => {
      const found = guard(ctx.req, ctx.res, readDb(), desk.roles, ctx.url.pathname, ctx.lang);
      if (!found) return;
      const notice = STAFF_NOTICES.includes(ctx.url.searchParams.get("notice")) ? ctx.url.searchParams.get("notice") : "";
      renderDesk(ctx, found.user, view, { notice });
    });
  }

  router.post("/staff/people", action(CAN.managePeople, async (ctx, user, form) => {
    const result = await provisionAccount(user, form);
    if (result.error) return renderDesk(ctx, user, "home", { notice: result.error, status: result.error === "conflict" ? 409 : 422 });
    renderDesk(ctx, user, "home", { notice: "createdOk", extra: result });
  }));

  router.post("/staff/links", action(CAN.managePeople, async (ctx, user, form) => {
    const result = await linkFamily(user, form.parentEmail, form.studentEmail);
    renderDesk(ctx, user, "home", { notice: result.error || "linkSaved", status: result.error ? 422 : 200 });
  }));

  router.post("/staff/links/:id/revoke", action(CAN.managePeople, async (ctx, user, form) => {
    const result = await revokeLink(user, ctx.params.id, form.reason);
    if (result.error === "reasonShort") return renderDesk(ctx, user, "people", { notice: "reasonShort", status: 422 });
    redirect(ctx.res, result.ok ? "/staff/people?notice=linkRevoked" : "/staff/people");
  }));

  router.post("/staff/users/:id/status", action(CAN.managePeople, async (ctx, user, form) => {
    const result = await setAccountStatus(user, ctx.params.id, form.status, form.reason);
    if (result.error === "selfStatus" || result.error === "reasonShort") return renderDesk(ctx, user, "people", { notice: result.error, status: 422 });
    redirect(ctx.res, result.ok ? "/staff/people?notice=statusSaved" : "/staff/people");
  }));

  router.post("/staff/invites", action(CAN.inviteStaff, async (ctx, user, form) => {
    const result = await createInvite(user, form.email, form.role);
    if (result.error) return redirect(ctx.res, "/staff/invites");
    renderDesk(ctx, user, "invites", { extra: result });
  }));

  router.post("/staff/rates", action(CAN.handleMoney, async (ctx, user, form) => {
    await saveRate(user, form);
    redirect(ctx.res, "/staff/finance");
  }));

  router.post("/staff/accounts", action(CAN.handleMoney, async (ctx, user, form) => {
    await addReceivingAccount(user, form);
    redirect(ctx.res, "/staff/finance");
  }));

  router.post("/staff/payments/:id/confirm", action(CAN.handleMoney, async (ctx, user) => {
    await confirmPayment(user, ctx.params.id);
    redirect(ctx.res, "/staff/finance?notice=confirmedOk");
  }));

  router.post("/staff/payments/:id/reject", action(CAN.handleMoney, async (ctx, user, form) => {
    const result = await rejectPayment(user, ctx.params.id, form.reason);
    if (result.error === "reasonShort") return renderDesk(ctx, user, "finance", { notice: "reasonShort", status: 422 });
    redirect(ctx.res, result.ok ? "/staff/finance?notice=rejectedOk" : "/staff/finance");
  }));

  router.post("/staff/grants", action(CAN.grantAccess, async (ctx, user, form) => {
    const result = await grantAccess(user, form);
    if (result.error) return renderDesk(ctx, user, "finance", { notice: result.error, status: 422 });
    redirect(ctx.res, "/staff/finance?notice=accessGranted");
  }));
}
