import { courseTone, hasAccess, pickAccount } from "../queries.mjs";
import { ageText, catName, metaItem } from "./common.mjs";
import { amountDueSyp, escapeHtml, formatSyp } from "../../shared/domain.mjs";
import { t } from "../../shared/i18n.mjs";
import { field, icon, page, selectField } from "../../shared/ui.mjs";

export const CATEGORIES = ["prog", "math", "phys"];

export function homePage(db, lang) {
  const s = t(lang);
  const pillars = [
    ["spark", s.pillar1, s.pillar1b],
    ["book", s.pillar2, s.pillar2b],
    ["globe", s.pillar3, s.pillar3b],
    ["path", s.pillar4, s.pillar4b],
  ].map(([name, title, text]) => `<article class="feature"><div class="icon">${icon(name)}</div><h2>${escapeHtml(title)}</h2><p>${escapeHtml(text)}</p></article>`).join("");
  const tiles = CATEGORIES.map((tone) => {
    const course = db.courses.find((item) => item.published && (item.category === tone || courseTone(item.id) === tone));
    const title = course ? (lang === "ar" ? course.titleAr : course.titleEn) : catName(s, tone);
    const text = course ? (lang === "ar" ? course.summaryAr : course.summaryEn) : "";
    return `<a class="subject-tile ${tone}" href="/courses?cat=${tone}"><span class="chip">${escapeHtml(catName(s, tone))}</span><h2>${escapeHtml(title)}</h2><p>${escapeHtml(text)}</p><span class="more">${escapeHtml(s.courses)}</span></a>`;
  }).join("");
  const orbit = `<div class="orbit" aria-hidden="true"><span class="orb code">&lt;/&gt;</span><span class="orb atom">π</span><span class="orb chart">∑</span></div>`;
  const steps = [s.how1, s.how2, s.how3, s.how4].map((text, index) => `<li><span class="num ltr-field">${index + 1}</span><span>${escapeHtml(text)}</span></li>`).join("");
  const body = `<main><section class="hero"><div class="wrap"><div class="hero-panel hero-home"><div class="hero-copy"><p class="eyebrow">NEXORA</p><h1>${escapeHtml(s.tagline)}</h1><p class="en-line">Think. Learn. Create.</p><p class="lead">${escapeHtml(s.heroText)}</p><p class="row"><a class="btn on-dark" href="/courses">${escapeHtml(lang === "ar" ? "ابدأ التعلم" : "Start learning")}</a><a class="btn ghost-light" href="/demo">${lang === "ar" ? "النموذج التفاعلي" : "Interactive demo"}</a></p></div><aside class="hero-mark">${orbit}</aside></div><div class="feature-strip">${pillars}</div></div></section><section class="section"><div class="wrap"><div class="section-head"><div><h2>${escapeHtml(s.featured)}</h2><p class="muted">${escapeHtml(s.catalogLead)}</p></div><a class="btn secondary" href="/courses">${escapeHtml(s.allCourses)}</a></div><div class="subject-grid">${tiles}</div></div></section><section class="section"><div class="wrap"><div class="section-head"><h2>${escapeHtml(s.howTitle)}</h2></div><ol class="how">${steps}</ol></div></section></main>`;
  return page({ lang, title: s.brand, body, user: null, currentPath: "/" });
}

// filter = { cat, age } already validated by the handler.
export function catalogPage(db, lang, user, { cat, age }) {
  const s = t(lang);
  const list = db.courses.filter((item) => item.published && (!cat || courseTone(item.id) === cat) && (!age || (age >= (item.ageMin || 5) && age <= (item.ageMax || 40))));
  const query = (nextCat) => {
    const params = new URLSearchParams();
    if (nextCat) params.set("cat", nextCat);
    if (age) params.set("age", String(age));
    const text = params.toString();
    return text ? `/courses?${text}` : "/courses";
  };
  const chips = [["", s.allCats], ["prog", s.catProg], ["math", s.catMath], ["phys", s.catPhys]].map(([id, label]) => `<a class="filter-chip" href="${query(id)}"${id === cat ? ' aria-current="true"' : ""}>${escapeHtml(label)}</a>`).join("");
  const ageForm = `<form class="age-form" method="get" action="/courses">${cat ? `<input type="hidden" name="cat" value="${cat}">` : ""}<label for="age">${escapeHtml(s.ageFilter)}</label><input id="age" name="age" type="number" min="5" max="40" inputmode="numeric" value="${age || ""}" class="ltr-field"><button class="btn small" type="submit">${escapeHtml(s.filter)}</button>${age ? `<a class="more" href="${cat ? `/courses?cat=${cat}` : "/courses"}">${escapeHtml(s.anyAge)}</a>` : ""}</form>`;
  const grid = list.length ? `<div class="course-grid">${courseCards(db, lang, list)}</div>` : `<section class="empty"><div class="empty-icon">${icon("book")}</div><h2>${escapeHtml(s.noMatch)}</h2><p><a class="btn secondary" href="/courses">${escapeHtml(s.allCats)}</a></p></section>`;
  const body = `<main class="wrap page"><header class="page-head"><p class="eyebrow">${escapeHtml(s.brand)}</p><h1>${escapeHtml(s.courses)}</h1><p class="lead">${escapeHtml(s.catalogLead)}</p></header><div class="filter-bar"><nav class="chips" aria-label="${escapeHtml(s.courses)}">${chips}</nav>${ageForm}</div>${grid}</main>`;
  return page({ lang, title: s.courses, body, user, currentPath: "/courses" });
}

export function courseMissingPage(lang, currentPath) {
  const s = t(lang);
  return page({ lang, title: "404", body: `<main class="center-page"><section class="panel form-card"><h1>404</h1><a class="btn" href="/courses">${escapeHtml(s.courses)}</a></section></main>`, user: null, currentPath });
}

export function coursePage(db, course, user, lang) {
  const s = t(lang);
  const ar = lang === "ar";
  const due = amountDueSyp(course, db.rates);
  const price = due.syp ? formatSyp(due.syp) : s.rateMissing;
  const rateLine = due.rate ? `<p class="muted">1 ${escapeHtml(due.currency)} = ${escapeHtml(String(due.rate))} SYP</p>` : "";
  const tone = courseTone(course.id);
  const open = user?.role === "STU" && hasAccess(db, user.id, course.id);
  const syllabus = (course.syllabus || []).map((lesson, index) => `<li class="${open ? "open" : ""}"><span class="num ltr-field">${index + 1}</span><span class="lesson-title">${escapeHtml(ar ? lesson.ar : lesson.en)}</span><small>${escapeHtml(open ? s.openLesson : s.lockedLesson)}</small></li>`).join("");
  const meta = `<div class="meta-grid">${metaItem(s.ageLabel, ageText(course, lang))}${metaItem(s.levelLabel, ar ? course.levelAr : course.levelEn)}${metaItem(s.lessonsLabel, String((course.syllabus || []).length))}${metaItem(s.weeksLabel, String(course.weeks || ""))}</div>`;
  const body = `<main class="wrap page"><div class="split"><article class="panel course-detail ${tone}"><p class="row"><span class="chip">${escapeHtml(catName(s, tone))}</span><span class="chip soft">${escapeHtml(s.fullCourse)}</span></p><h1>${escapeHtml(ar ? course.titleAr : course.titleEn)}</h1><p class="lead">${escapeHtml(ar ? course.summaryAr : course.summaryEn)}</p>${meta}<h2>${escapeHtml(s.syllabus)}</h2><ol class="syllabus">${syllabus}</ol>${open ? `<p class="help">${escapeHtml(s.contentSoon)}</p>` : ""}</article><aside class="panel pay-card"><p class="eyebrow">${escapeHtml(s.dueLabel)}</p><p class="price">${escapeHtml(price)}</p>${rateLine}${course.sample ? `<p class="help">${escapeHtml(s.samplePrice)}</p>` : ""}<ol class="steps"><li>${escapeHtml(s.step1)}</li><li>${escapeHtml(s.step2)}</li><li>${escapeHtml(s.step3)}</li></ol>${payBlock(db, user, course, lang, due)}</aside></div></main>`;
  return page({ lang, title: ar ? course.titleAr : course.titleEn, body, user, currentPath: `/courses/${course.id}` });
}

export function courseCards(db, lang, list = db.courses.filter((item) => item.published), night = false) {
  const s = t(lang);
  const ar = lang === "ar";
  return list.map((course) => {
    const due = amountDueSyp(course, db.rates);
    const price = due.syp ? formatSyp(due.syp) : s.rateMissing;
    const tone = courseTone(course.id);
    const count = (course.syllabus || []).length;
    return `<a class="course ${tone}${night ? " night" : ""}" href="/courses/${course.id}"><span class="row"><span class="chip">${escapeHtml(catName(s, tone))}</span><span class="chip soft">${escapeHtml(ageText(course, lang))}</span></span><h2>${escapeHtml(ar ? course.titleAr : course.titleEn)}</h2><p>${escapeHtml(ar ? course.summaryAr : course.summaryEn)}</p><span class="meta">${escapeHtml(s.lessonsLabel)}: ${count} · ${escapeHtml(ar ? course.levelAr || "" : course.levelEn || "")}</span><span class="card-foot"><span class="price">${escapeHtml(price)}</span><span class="more">${escapeHtml(s.viewCourse)}</span></span></a>`;
  }).join("");
}

export function payBlock(db, user, course, lang, due) {
  const s = t(lang);
  if (!due.syp) return `<div class="alert warn">${escapeHtml(s.rateMissing)}</div>`;
  if (!user) return `<a class="btn" href="/login?next=${encodeURIComponent(`/courses/${course.id}`)}">${escapeHtml(s.enter)}</a>`;
  if (user.role === "STU" && user.minor) return `<div class="alert info">${escapeHtml(s.minorPay)}</div>`;
  if (user.role !== "STU" && user.role !== "PAR") return "";
  const openFor = (studentId) => hasAccess(db, studentId, course.id);
  if (user.role === "STU" && openFor(user.id)) return `<div class="alert ok">${escapeHtml(s.opened)}</div>`;
  const waitingFor = (studentId) => db.payments.some((item) => item.courseId === course.id && item.studentId === studentId && item.status === "submitted");
  if (user.role === "STU" && waitingFor(user.id)) return `<div class="alert warn">${escapeHtml(s.waiting)}</div>`;
  const linked = user.role === "PAR" ? db.links.filter((item) => item.parentId === user.id && item.status === "active").map((item) => db.users.find((row) => row.id === item.studentId)).filter(Boolean) : [];
  if (user.role === "PAR" && !linked.length) return `<div class="alert info">${escapeHtml(s.noKids)}</div>`;
  const kids = linked.filter((kid) => !openFor(kid.id) && !waitingFor(kid.id));
  const kidStatus = linked.filter((kid) => !kids.includes(kid)).map((kid) => `<div class="alert ${openFor(kid.id) ? "ok" : "warn"}">${escapeHtml(kid.name)} · ${escapeHtml(openFor(kid.id) ? s.opened : s.waiting)}</div>`).join("");
  if (user.role === "PAR" && !kids.length) return kidStatus;
  const account = pickAccount(db, user.region);
  if (!account) return `<div class="alert warn">${escapeHtml(s.noAccount)}</div>`;
  const target = user.role === "STU"
    ? `<input type="hidden" name="studentId" value="${user.id}">`
    : selectField(s.forChild, "studentId", kids.map((kid) => `<option value="${kid.id}">${escapeHtml(kid.name)}</option>`).join(""), "required");
  return `${kidStatus}<form class="pay-form" method="post" action="/courses/${course.id}"><section class="transfer-card"><p class="eyebrow">${escapeHtml(s.transferTo)}</p><p><strong>${escapeHtml(account.holder)}</strong> · ${escapeHtml(account.region)}</p><p>${escapeHtml(account.instructions)}</p>${account.sample ? `<p class="help">${escapeHtml(s.sampleAccount)}</p>` : ""}</section>${target}${field(s.reference, "reference", "text", 'class="ltr-field" required')}<p class="help">${escapeHtml(s.step2)}</p><p class="actions"><button class="btn" type="submit">${escapeHtml(s.submitPay)}</button></p></form>`;
}
