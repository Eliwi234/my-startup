// State transitions for the demo. Each returns { to } on success or { error, back }.
import { courseOf, courseTitle, noteTarget, parentsOfStudent, studentName, studentOfUser, teacherOfUser, userOf } from "./queries.mjs";
import { DEMO_TODAY } from "./seed.mjs";

function notify(db, userId, titleAr, titleEn, messageAr, messageEn, type) {
  db.notifications.unshift({ id: `nt-${Date.now()}-${Math.floor(Math.random() * 1000)}`, userId, titleAr, titleEn, messageAr, messageEn, type, at: DEMO_TODAY, read: false });
}

export function createSession(db, user, form) {
  const teacher = user.role === "ADM" ? db.teachers.find((item) => item.id === form.teacherId) : teacherOfUser(db, user.id);
  const course = courseOf(db, form.courseId);
  if (!course || !teacher || !form.date || !form.start) return { error: "Course, date, and time are required.", back: "/demo/calendar" };
  const id = `ses-${Date.now()}`;
  db.sessions.push({ id, courseId: course.id, teacherId: teacher.id, date: form.date, start: form.start, end: form.end || form.start, type: form.type || "live", status: "scheduled", notesAr: "أُنشئت من النموذج.", notesEn: "Created in the demo." });
  tellSession(db, db.sessions.at(-1), "جلسة جديدة", "New session", `أُضيفت حصة ${course.titleAr} في ${form.date} ${form.start}.`, `A ${course.titleEn} session was added on ${form.date} ${form.start}.`);
  return { to: `/demo/sessions/${id}` };
}

export function updateSession(db, id, form) {
  const session = db.sessions.find((item) => item.id === id);
  if (!session) return { error: "Session not found.", back: "/demo/calendar" };
  if (form.action === "cancel") { session.status = "cancelled"; tellSession(db, session, "أُلغيت الحصة", "Session cancelled", "أُلغيت الحصة.", "The session was cancelled."); return { to: `/demo/sessions/${id}` }; }
  if (!form.date || !form.start) return { error: "Date and time are required.", back: `/demo/sessions/${id}` };
  session.date = form.date; session.start = form.start; session.end = form.end || form.start; session.status = "rescheduled";
  tellSession(db, session, "تغيّر موعد الحصة", "Session rescheduled", `الموعد الجديد ${form.date} ${form.start}.`, `New time ${form.date} ${form.start}.`);
  return { to: `/demo/sessions/${id}` };
}

function tellSession(db, session, titleAr, titleEn, messageAr, messageEn) {
  const course = courseOf(db, session.courseId);
  const teacher = db.teachers.find((item) => item.id === session.teacherId);
  if (teacher) notify(db, teacher.userId, titleAr, titleEn, messageAr, messageEn, "session");
  for (const enrollment of db.enrollments.filter((item) => item.courseId === course.id)) {
    const student = db.students.find((item) => item.id === enrollment.studentId);
    notify(db, student.userId, titleAr, titleEn, messageAr, messageEn, "session");
    for (const parent of parentsOfStudent(db, student.id)) notify(db, parent.userId, titleAr, titleEn, messageAr, messageEn, "session");
  }
  notify(db, "u-admin", titleAr, titleEn, messageAr, messageEn, "session");
}

export function saveAttendance(db, sessionId, form) {
  const session = db.sessions.find((item) => item.id === sessionId);
  if (!session) return { error: "Session not found.", back: "/demo/calendar" };
  const students = db.enrollments.filter((item) => item.courseId === session.courseId);
  db.attendance = db.attendance.filter((item) => item.sessionId !== sessionId);
  for (const enrollment of students) {
    const status = ["present", "absent", "late"].includes(form[`att-${enrollment.studentId}`]) ? form[`att-${enrollment.studentId}`] : "present";
    db.attendance.push({ id: `att-${sessionId}-${enrollment.studentId}`, sessionId, studentId: enrollment.studentId, status, at: DEMO_TODAY });
    if (status === "absent") {
      const student = db.students.find((item) => item.id === enrollment.studentId);
      const name = userOf(db, student.userId);
      for (const parent of parentsOfStudent(db, student.id)) notify(db, parent.userId, "غياب", "Absence", `غاب ${name.nameAr} عن ${courseTitle(db, session.courseId, "ar")}.`, `${name.nameEn} was absent from ${courseTitle(db, session.courseId, "en")}.`, "attendance");
      notify(db, "u-admin", "غياب", "Absence", `غاب ${name.nameAr}.`, `${name.nameEn} was absent.`, "attendance");
    }
  }
  return { to: `/demo/sessions/${sessionId}` };
}

export function createAssignment(db, user, form) {
  const teacher = teacherOfUser(db, user.id);
  const course = courseOf(db, form.courseId);
  if (!course || course.teacherId !== teacher.id || !form.title) return { error: "Choose your course and write a title.", back: "/demo/assignments" };
  const id = `${course.id}-A${Date.now()}`;
  db.assignments.push({ id, courseId: course.id, teacherId: teacher.id, titleAr: form.title, titleEn: form.title, descriptionAr: form.description || "", descriptionEn: form.description || "", due: form.due || DEMO_TODAY, max: 100, status: "open" });
  for (const enrollment of db.enrollments.filter((item) => item.courseId === course.id)) {
    const student = db.students.find((item) => item.id === enrollment.studentId);
    notify(db, student.userId, "واجب جديد", "New assignment", form.title, form.title, "assignment");
  }
  return { to: `/demo/assignments/${id}` };
}

export function submitAssignment(db, user, assignmentId, form) {
  const student = studentOfUser(db, user.id);
  const task = db.assignments.find((item) => item.id === assignmentId);
  const allowed = task && db.enrollments.some((item) => item.studentId === student.id && item.courseId === task.courseId);
  if (!allowed || !form.answer) return { error: "Write an answer first.", back: `/demo/assignments/${assignmentId}` };
  const existing = db.submissions.find((item) => item.assignmentId === assignmentId && item.studentId === student.id);
  if (existing && existing.status === "graded") return { error: "This submission is already graded.", back: `/demo/assignments/${assignmentId}` };
  if (existing) { existing.answer = form.answer; existing.status = "submitted"; existing.submittedAt = DEMO_TODAY; }
  else db.submissions.push({ id: `sub-${Date.now()}`, assignmentId, studentId: student.id, status: "submitted", grade: null, feedbackAr: "", feedbackEn: "", submittedAt: DEMO_TODAY, answer: form.answer });
  return { to: `/demo/assignments/${assignmentId}` };
}

export function gradeSubmission(db, user, submissionId, form) {
  const teacher = teacherOfUser(db, user.id);
  const submission = db.submissions.find((item) => item.id === submissionId);
  const task = submission && db.assignments.find((item) => item.id === submission.assignmentId);
  if (!task || task.teacherId !== teacher.id) return { error: "This submission is not in your course.", back: "/demo/assignments" };
  const grade = Number(form.grade);
  if (!Number.isFinite(grade) || grade < 0 || grade > task.max) return { error: "Grade must be between 0 and 100.", back: `/demo/assignments/${task.id}` };
  submission.grade = grade; submission.feedbackAr = form.feedback || ""; submission.feedbackEn = form.feedback || ""; submission.status = "graded";
  const student = db.students.find((item) => item.id === submission.studentId);
  const messageAr = `درجتك في ${task.titleAr}: ${grade}. ${submission.feedbackAr}`;
  const messageEn = `Your grade in ${task.titleEn}: ${grade}. ${submission.feedbackEn}`;
  notify(db, student.userId, "نُشرت الدرجة", "Grade published", messageAr, messageEn, "grade");
  for (const parent of parentsOfStudent(db, student.id)) notify(db, parent.userId, "نُشرت درجة", "Grade published", messageAr, messageEn, "grade");
  return { to: `/demo/assignments/${task.id}` };
}

export function completeLesson(db, user, lessonId) {
  const student = studentOfUser(db, user.id);
  const lesson = db.lessons.find((item) => item.id === lessonId);
  const allowed = lesson && db.enrollments.some((item) => item.studentId === student.id && item.courseId === lesson.courseId);
  if (!allowed) return { error: "This lesson is not in your courses.", back: "/demo/courses" };
  if (!db.completions.some((item) => item.lessonId === lessonId && item.studentId === student.id)) db.completions.push({ lessonId, studentId: student.id, at: DEMO_TODAY });
  return { to: `/demo/lessons/${lessonId}` };
}

export function publishAnnouncement(db, user, form) {
  const teacher = teacherOfUser(db, user.id);
  const course = courseOf(db, form.courseId);
  if (!course || course.teacherId !== teacher.id || !form.title) return { error: "Choose your course and write a title.", back: "/demo/announcements" };
  db.announcements.unshift({ id: `an-${Date.now()}`, courseId: course.id, teacherId: teacher.id, titleAr: form.title, titleEn: form.title, bodyAr: form.body || "", bodyEn: form.body || "", at: DEMO_TODAY });
  for (const enrollment of db.enrollments.filter((item) => item.courseId === course.id)) {
    const student = db.students.find((item) => item.id === enrollment.studentId);
    notify(db, student.userId, form.title, form.title, form.body || course.titleAr, form.body || course.titleEn, "announcement");
    for (const parent of parentsOfStudent(db, student.id)) notify(db, parent.userId, form.title, form.title, form.body || course.titleAr, form.body || course.titleEn, "announcement");
  }
  return { to: "/demo/announcements" };
}

export function enrollStudent(db, form) {
  const student = db.students.find((item) => item.id === form.studentId);
  const course = courseOf(db, form.courseId);
  if (!student || !course) return { error: "Choose a student and a course.", back: "/demo/admin/enroll" };
  if (db.enrollments.some((item) => item.studentId === student.id && item.courseId === course.id && item.status === "active")) return { to: `/demo/courses/${course.id}` };
  db.enrollments.push({ id: `en-${Date.now()}`, studentId: student.id, courseId: course.id, date: DEMO_TODAY, status: "active" });
  notify(db, student.userId, "تسجيل جديد", "New enrollment", course.titleAr, course.titleEn, "enrollment");
  for (const parent of parentsOfStudent(db, student.id)) notify(db, parent.userId, "تسجيل جديد", "New enrollment", course.titleAr, course.titleEn, "enrollment");
  const teacher = db.teachers.find((item) => item.id === course.teacherId);
  notify(db, teacher.userId, "طالب جديد", "New student", `${studentName(db, student.id, "ar")} → ${course.titleAr}`, `${studentName(db, student.id, "en")} → ${course.titleEn}`, "enrollment");
  return { to: `/demo/courses/${course.id}` };
}

export function setSubscription(db, id, status) {
  const row = db.subscriptions.find((item) => item.id === id);
  if (!row || !["active", "expiring", "expired"].includes(status)) return { error: "Choose a valid status.", back: "/demo/plans" };
  row.status = status;
  const student = db.students.find((item) => item.id === row.studentId);
  const messageAr = `حالة الاشتراك: ${status}`;
  notify(db, student.userId, "الاشتراك", "Subscription", messageAr, `Subscription status: ${status}`, "subscription");
  for (const parent of parentsOfStudent(db, student.id)) notify(db, parent.userId, "الاشتراك", "Subscription", messageAr, `Subscription status: ${status}`, "subscription");
  return { to: "/demo/plans" };
}

export function setUserStatus(db, id, status) {
  const person = userOf(db, id);
  if (!person || !["active", "suspended"].includes(status)) return { error: "Choose a valid status.", back: "/demo/admin/users" };
  person.status = status;
  return { to: "/demo/admin/users" };
}

export function saveProfile(db, user, form) {
  const person = db.users.find((item) => item.id === user.id);
  const phone = String(form.phone || "").trim();
  if (!person || phone.length < 6) return { error: "Enter a phone number.", back: "/demo/profile" };
  person.phone = phone;
  return { to: "/demo/profile" };
}

export function openNotification(db, user, noteId) {
  const note = db.notifications.find((item) => item.id === noteId && item.userId === user.id);
  if (!note) return { error: "This notification is not available.", back: "/demo/notifications" };
  note.read = true;
  return { to: noteTarget(note) };
}

export function readAllNotifications(db, user) {
  db.notifications.filter((item) => item.userId === user.id && !item.read).forEach((item) => { item.read = true; });
  return { to: "/demo/notifications" };
}
