import { redirect, send } from "../../http/respond.mjs";
import { homeFor } from "../../shared/ui.mjs";
import { submitPayment } from "../services/payments.mjs";
import { currentUser, guard } from "../session.mjs";
import { readDb } from "../store.mjs";
import { CATEGORIES, catalogPage, courseMissingPage, coursePage, homePage } from "../views/catalog.mjs";
import { forbiddenPage } from "../views/common.mjs";

export function publicRoutes(router) {
  router.get("/", ({ req, res, lang }) => {
    const db = readDb();
    const me = currentUser(req, db)?.user;
    if (me) return redirect(res, homeFor(me.role));
    send(res, 200, homePage(db, lang));
  });

  router.get("/courses", ({ req, res, url, lang }) => {
    const db = readDb();
    const cat = CATEGORIES.includes(url.searchParams.get("cat")) ? url.searchParams.get("cat") : "";
    const ageRaw = Number(url.searchParams.get("age"));
    const age = Number.isInteger(ageRaw) && ageRaw >= 5 && ageRaw <= 40 ? ageRaw : 0;
    send(res, 200, catalogPage(db, lang, currentUser(req, db)?.user || null, { cat, age }));
  });

  router.get("/courses/:id", ({ req, res, url, lang, params }) => {
    const db = readDb();
    const course = db.courses.find((item) => item.id === params.id && item.published);
    if (!course) return send(res, 404, courseMissingPage(lang, url.pathname));
    send(res, 200, coursePage(db, course, currentUser(req, db)?.user || null, lang));
  });

  // Learner or parent reports a bank transfer for this course.
  router.post("/courses/:id", async ({ req, res, url, lang, params, form }) => {
    const input = await form();
    const found = guard(req, res, readDb(), ["STU", "PAR"], url.pathname, lang);
    if (!found) return;
    const result = await submitPayment(found.user, params.id, input);
    if (result.error === "forbidden") return send(res, 403, forbiddenPage(lang, found.user, url.pathname));
    if (result.error) return redirect(res, url.pathname);
    redirect(res, found.user.role === "PAR" ? "/parent/payments" : "/student/payments");
  });
}
