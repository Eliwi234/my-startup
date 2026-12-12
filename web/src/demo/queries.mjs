// Read-only lookups over the demo state. Nothing here mutates.
import { DEMO_TODAY } from "./seed.mjs";

export function nm(row, lang, a = "nameAr", b = "nameEn") { return lang === "ar" ? row[a] : row[b]; }

export function userOf(db, id) { return db.users.find((item) => item.id === id); }

export function studentOfUser(db, userId) { return db.students.find((item) => item.userId === userId); }

export function teacherOfUser(db, userId) { return db.teachers.find((item) => item.userId === userId); }

function parentOfUser(db, userId) { return db.parents.find((item) => item.userId === userId); }

export function studentName(db, studentId, lang) { const st = db.students.find((item) => item.id === studentId); return st ? nm(userOf(db, st.userId), lang) : studentId; }

export function courseOf(db, id) { return db.courses.find((item) => item.id === id); }

export function courseTitle(db, id, lang) { const course = courseOf(db, id); return course ? nm(course, lang, "titleAr", "titleEn") : id; }

export function enrolled(db, studentId) { return db.enrollments.filter((item) => item.studentId === studentId && item.status === "active"); }

export function kidsOf(db, user) { const parent = parentOfUser(db, user.id); return parent ? parent.studentIds.map((id) => db.students.find((item) => item.id === id)).filter(Boolean) : []; }

export function visibleStudents(db, user) {
  if (user.role === "STU") return [studentOfUser(db, user.id)].filter(Boolean);
  if (user.role === "PAR") return kidsOf(db, user);
  if (user.role === "TEA") {
    const teacher = teacherOfUser(db, user.id);
    const ids = new Set(db.courses.filter((item) => item.teacherId === teacher?.id).flatMap((course) => db.enrollments.filter((item) => item.courseId === course.id).map((item) => item.studentId)));
    return db.students.filter((item) => ids.has(item.id));
  }
  return db.students;
}

export function visibleSessions(db, user) {
  if (user.role === "ADM") return db.sessions;
  if (user.role === "TEA") { const teacher = teacherOfUser(db, user.id); return db.sessions.filter((item) => item.teacherId === teacher?.id); }
  const ids = new Set(visibleStudents(db, user).flatMap((student) => enrolled(db, student.id).map((item) => item.courseId)));
  return db.sessions.filter((item) => ids.has(item.courseId));
}

export function visibleTasks(db, user) {
  if (user.role === "ADM") return db.assignments;
  if (user.role === "TEA") { const teacher = teacherOfUser(db, user.id); return db.assignments.filter((item) => item.teacherId === teacher?.id); }
  const ids = new Set(visibleStudents(db, user).flatMap((student) => enrolled(db, student.id).map((item) => item.courseId)));
  return db.assignments.filter((item) => ids.has(item.courseId));
}

export function shiftDate(day, months) {
  const [year, month] = day.slice(0, 7).split("-").map(Number);
  return new Date(Date.UTC(year, month - 1 + months, 1)).toISOString().slice(0, 10);
}

export function progress(db, studentId, courseId) {
  const total = db.lessons.filter((item) => item.courseId === courseId);
  const done = total.filter((lesson) => db.completions.some((item) => item.lessonId === lesson.id && item.studentId === studentId));
  return { done: done.length, total: total.length, pct: total.length ? Math.round((done.length / total.length) * 100) : 0 };
}

export function attendanceRate(db, studentId) {
  const rows = db.attendance.filter((item) => item.studentId === studentId);
  if (!rows.length) return 0;
  return Math.round((rows.filter((item) => item.status !== "absent").length / rows.length) * 100);
}

export function parentsOfStudent(db, studentId) {
  return db.parents.filter((item) => item.studentIds.includes(studentId));
}

export function courseToneOf(course) {
  if (course?.subjectId === "SUB-MATH") return "math";
  if (course?.subjectId === "SUB-PHY") return "phys";
  return "prog";
}

export function nextSession(db, courseId) {
  return db.sessions.filter((item) => item.courseId === courseId && item.date >= DEMO_TODAY && item.status !== "cancelled").sort((a, b) => a.date.localeCompare(b.date) || a.start.localeCompare(b.start))[0];
}

export function assignmentState(db, task, user) {
  if (user.role === "TEA" || user.role === "ADM") {
    const waiting = db.submissions.some((item) => item.assignmentId === task.id && item.status === "submitted");
    return waiting ? "submitted" : "published";
  }
  const students = visibleStudents(db, user);
  const mine = db.submissions.find((item) => item.assignmentId === task.id && students.some((student) => student.id === item.studentId));
  if (mine?.status === "graded") return "graded";
  if (mine?.status === "submitted") return "submitted";
  if (task.due < DEMO_TODAY) return "overdue";
  return "open";
}

export function noteTarget(note) {
  const targets = { grade: "/demo/grades", attendance: "/demo/calendar", assignment: "/demo/assignments", session: "/demo/calendar", announcement: "/demo/announcements", enrollment: "/demo/courses", subscription: "/demo/plans" };
  return note.href || targets[note.type] || "/demo/notifications";
}
