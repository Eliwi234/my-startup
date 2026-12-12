// Read-only lookups over the phase-1 state. Nothing here mutates.
export function courseTone(id) {
  if (String(id).includes("MATH")) return "math";
  if (String(id).includes("PHYS")) return "phys";
  return "prog";
}

export function hasAccess(db, studentId, courseId) {
  const now = Date.now();
  return db.entitlements.some((item) => item.studentId === studentId && item.courseId === courseId && (!item.expiresAt || new Date(item.expiresAt).getTime() > now));
}

export function personName(db, id) {
  return db.users.find((item) => item.id === id)?.name || "";
}

export function courseName(db, id, lang) {
  const course = db.courses.find((item) => item.id === id);
  if (!course) return id;
  return lang === "ar" ? course.titleAr : course.titleEn;
}

export function pickAccount(db, region) {
  const active = db.accounts.filter((item) => item.active);
  return active.find((item) => item.region === region) || active[0] || null;
}
