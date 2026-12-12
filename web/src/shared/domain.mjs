export const STAFF_ROLES = ["SUP", "CNT", "SUPP", "FIN", "ADM"];

export const PORTALS = {
  student: { roles: ["STU"], home: "/student" },
  parent: { roles: ["PAR"], home: "/parent" },
  teacher: { roles: ["TEA"], home: "/teacher" },
  staff: { roles: STAFF_ROLES, home: "/staff" },
};

export function portalForRole(role) {
  return Object.entries(PORTALS).find(([, portal]) => portal.roles.includes(role))?.[0] || "";
}

export function ageOn(dob, today = new Date()) {
  const born = new Date(`${dob}T00:00:00Z`);
  if (Number.isNaN(born.getTime())) return null;
  let age = today.getUTCFullYear() - born.getUTCFullYear();
  const month = today.getUTCMonth() - born.getUTCMonth();
  if (month < 0 || (month === 0 && today.getUTCDate() < born.getUTCDate())) age -= 1;
  return age;
}

export function ageFlags(age) {
  return { minor: age < 18, under13: age < 13 };
}

export function amountDueSyp(course, rates) {
  if (!course) return { error: "missing" };
  if (course.listCurrency === "SYP") return { syp: course.listAmount, rate: null, currency: "SYP" };
  const rate = rates.find((item) => item.currency === course.listCurrency && item.active);
  if (!rate) return { error: "rate" };
  return {
    syp: Math.round(course.listAmount * rate.sypPerUnit),
    rate: rate.sypPerUnit,
    currency: course.listCurrency,
  };
}

export function formatSyp(value) {
  const number = new Intl.NumberFormat("en-GB").format(value);
  return `${number} SYP`;
}

export function escapeHtml(value) {
  return String(value ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

export function parseCookies(header) {
  const out = {};
  for (const part of String(header || "").split(";")) {
    const index = part.indexOf("=");
    if (index === -1) continue;
    out[part.slice(0, index).trim()] = decodeURIComponent(part.slice(index + 1).trim());
  }
  return out;
}

export function readForm(body) {
  return Object.fromEntries(new URLSearchParams(body));
}
