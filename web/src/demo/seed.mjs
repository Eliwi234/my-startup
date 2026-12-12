export const DEMO_TODAY = "2026-12-07";

const people = [
  ["u-admin", "ADM", "مدير نيكسورا", "Nexora Admin", "admin.demo@nexora.test", "0991000001"],
  ["u-t1", "TEA", "ليلى حسن", "Layla Hasan", "layla.hasan@nexora.test", "0991000011"],
  ["u-t2", "TEA", "خالد علي", "Khaled Ali", "khaled.ali@nexora.test", "0991000012"],
  ["u-t3", "TEA", "سارة أحمد", "Sara Ahmad", "sara.ahmad@nexora.test", "0991000013"],
  ["u-p1", "PAR", "سارة محمد", "Sara Mohammad", "sara.parent@nexora.test", "0992000001"],
  ["u-p2", "PAR", "مريم حسن", "Mariam Hasan", "mariam.parent@nexora.test", "0992000002"],
  ["u-p3", "PAR", "خالد يوسف", "Khaled Yousef", "khaled.parent@nexora.test", "0992000003"],
  ["u-p4", "PAR", "هدى نور", "Huda Nour", "huda.parent@nexora.test", "0992000004"],
  ["u-p5", "PAR", "رامي سلمى", "Rami Salma", "rami.parent@nexora.test", "0992000005"],
  ["u-s1", "STU", "أحمد محمد", "Ahmad Mohammad", "ahmad.student@nexora.test", "0993000001"],
  ["u-s2", "STU", "ليلى محمد", "Layla Mohammad", "layla.student@nexora.test", "0993000002"],
  ["u-s3", "STU", "عمر حسن", "Omar Hasan", "omar.student@nexora.test", "0993000003"],
  ["u-s4", "STU", "ميريم حسن", "Mireem Hasan", "mireem.student@nexora.test", "0993000004"],
  ["u-s5", "STU", "يوسف خالد", "Yousef Khaled", "yousef.student@nexora.test", "0993000005"],
  ["u-s6", "STU", "نور الهدى", "Nour Alhuda", "nour.student@nexora.test", "0993000006"],
  ["u-s7", "STU", "آدم نور", "Adam Nour", "adam.student@nexora.test", "0993000007"],
  ["u-s8", "STU", "سلمى رامي", "Salma Rami", "salma.student@nexora.test", "0993000008"],
];

export function createSeed() {
  const users = people.map(([id, role, nameAr, nameEn, email, phone]) => ({
    id, role, nameAr, nameEn, email, phone, status: "active", lang: "ar", createdAt: "2026-09-01",
  }));
  const subjects = [
    { id: "SUB-CS", nameAr: "علوم الحاسوب", nameEn: "Computer Science", descriptionAr: "البرمجة وتصميم المواقع.", descriptionEn: "Programming and web design." },
    { id: "SUB-MATH", nameAr: "الرياضيات", nameEn: "Mathematics", descriptionAr: "الجبر والتفكير العددي.", descriptionEn: "Algebra and numerical thinking." },
    { id: "SUB-PHY", nameAr: "الفيزياء", nameEn: "Physics", descriptionAr: "الحركة والقياس.", descriptionEn: "Motion and measurement." },
  ];
  const courses = [
    ["CRS-PY", "SUB-CS", "t-1", "أساسيات البرمجة باستخدام Python", "Introduction to Programming with Python", "مبتدئ", "Beginner", "من المتغيرات حتى برنامج صغير.", "From variables to a small program."],
    ["CRS-WEB", "SUB-CS", "t-1", "تصميم المواقع", "Web Design", "مبتدئ", "Beginner", "صفحة شخصية تعمل على الهاتف.", "A personal page that works on a phone."],
    ["CRS-SCR", "SUB-CS", "t-1", "سكراتش للصغار", "Scratch for Kids", "مبتدئ", "Beginner", "ألعاب وقصص بالسحب والإفلات.", "Games and stories with drag and drop."],
    ["CRS-MATH", "SUB-MATH", "t-2", "الرياضيات المتقدمة", "Advanced Mathematics", "متوسط", "Intermediate", "المعادلات والدوال.", "Equations and functions."],
    ["CRS-ALG", "SUB-MATH", "t-2", "الجبر", "Algebra", "متوسط", "Intermediate", "من المتغير حتى المعادلة.", "From variables to equations."],
    ["CRS-PHY", "SUB-PHY", "t-3", "الفيزياء العامة", "Physics Fundamentals", "متوسط", "Intermediate", "السرعة والقوة.", "Speed and force."],
  ].map(([id, subjectId, teacherId, titleAr, titleEn, levelAr, levelEn, descriptionAr, descriptionEn]) => ({
    id, subjectId, teacherId, titleAr, titleEn, levelAr, levelEn, descriptionAr, descriptionEn, status: "active",
  }));
  const teachers = [
    { id: "t-1", userId: "u-t1", specializationAr: "البرمجة", specializationEn: "Programming", status: "active" },
    { id: "t-2", userId: "u-t2", specializationAr: "الرياضيات", specializationEn: "Mathematics", status: "active" },
    { id: "t-3", userId: "u-t3", specializationAr: "الفيزياء", specializationEn: "Physics", status: "active" },
  ];
  const students = [
    ["st-1", "u-s1", "2012-04-02", "ثامن", "Grade 8", ["p-1"]],
    ["st-2", "u-s2", "2016-08-11", "خامس", "Grade 5", ["p-1"]],
    ["st-3", "u-s3", "2011-01-19", "تاسع", "Grade 9", ["p-2"]],
    ["st-4", "u-s4", "2014-06-07", "سادس", "Grade 6", ["p-2"]],
    ["st-5", "u-s5", "2013-03-22", "سابع", "Grade 7", ["p-3"]],
    ["st-6", "u-s6", "2012-11-30", "ثامن", "Grade 8", ["p-4"]],
    ["st-7", "u-s7", "2015-02-14", "خامس", "Grade 5", ["p-4"]],
    ["st-8", "u-s8", "2013-09-09", "سابع", "Grade 7", ["p-5"]],
  ].map(([id, userId, dob, levelAr, levelEn, parentIds]) => ({ id, userId, dob, levelAr, levelEn, parentIds }));
  const parents = [
    ["p-1", "u-p1", ["st-1", "st-2"]],
    ["p-2", "u-p2", ["st-3", "st-4"]],
    ["p-3", "u-p3", ["st-5"]],
    ["p-4", "u-p4", ["st-6", "st-7"]],
    ["p-5", "u-p5", ["st-8"]],
  ].map(([id, userId, studentIds]) => ({ id, userId, studentIds }));
  const enrollments = [
    ["st-1", "CRS-PY"], ["st-1", "CRS-MATH"], ["st-2", "CRS-SCR"], ["st-3", "CRS-PHY"], ["st-3", "CRS-MATH"],
    ["st-4", "CRS-WEB"], ["st-5", "CRS-PY"], ["st-6", "CRS-PHY"], ["st-7", "CRS-ALG"], ["st-8", "CRS-PY"], ["st-8", "CRS-WEB"],
  ].map(([studentId, courseId], index) => ({ id: `en-${index + 1}`, studentId, courseId, date: "2026-10-01", status: "active" }));
  const lessonTitles = [
    ["البداية", "Getting started"], ["المفاهيم", "Core ideas"], ["التطبيق", "Practice"], ["المشروع", "Project"],
  ];
  const lessons = courses.flatMap((course) => lessonTitles.map((pair, index) => ({
    id: `${course.id}-L${index + 1}`,
    courseId: course.id,
    titleAr: `${pair[0]} — ${course.titleAr}`,
    titleEn: `${pair[1]} — ${course.titleEn}`,
    type: index === 2 ? "live" : "recorded",
    duration: 45,
    order: index + 1,
  })));
  const completions = [
    ["CRS-PY-L1", "st-1"], ["CRS-PY-L2", "st-1"], ["CRS-MATH-L1", "st-1"],
    ["CRS-PY-L1", "st-5"], ["CRS-PHY-L1", "st-3"], ["CRS-WEB-L1", "st-8"],
  ].map(([lessonId, studentId]) => ({ lessonId, studentId, at: "2026-12-02" }));
  const sessions = [
    ["ses-1", "CRS-PY", "2026-12-01", "16:00", "16:45", "live", "completed"],
    ["ses-2", "CRS-MATH", "2026-12-02", "17:00", "17:45", "live", "completed"],
    ["ses-3", "CRS-PHY", "2026-12-03", "18:00", "18:45", "live", "completed"],
    ["ses-4", "CRS-WEB", "2026-12-04", "16:00", "16:45", "live", "completed"],
    ["ses-5", "CRS-PY", "2026-12-07", "16:00", "16:45", "live", "scheduled"],
    ["ses-6", "CRS-MATH", "2026-12-07", "17:00", "17:45", "exam", "scheduled"],
    ["ses-7", "CRS-PHY", "2026-12-08", "18:00", "18:45", "live", "scheduled"],
    ["ses-8", "CRS-SCR", "2026-12-09", "15:00", "15:45", "live", "scheduled"],
    ["ses-9", "CRS-ALG", "2026-12-10", "17:00", "17:45", "live", "scheduled"],
    ["ses-10", "CRS-WEB", "2026-12-11", "16:00", "16:45", "live", "scheduled"],
    ["ses-11", "CRS-PY", "2026-12-14", "16:00", "16:45", "live", "rescheduled"],
    ["ses-12", "CRS-MATH", "2026-12-15", "17:00", "17:45", "live", "cancelled"],
    ["ses-13", "CRS-PHY", "2026-12-16", "18:00", "18:45", "live", "scheduled"],
    ["ses-14", "CRS-SCR", "2026-12-17", "15:00", "15:45", "live", "scheduled"],
    ["ses-15", "CRS-ALG", "2026-12-18", "17:00", "17:45", "review", "scheduled"],
  ].map(([id, courseId, date, start, end, type, status]) => ({
    id, courseId, teacherId: courses.find((item) => item.id === courseId).teacherId, date, start, end, type, status, notesAr: "حصة تجريبية.", notesEn: "Demo session.",
  }));
  const attendance = [];
  for (const session of sessions.filter((item) => item.date < DEMO_TODAY)) {
    for (const enrollment of enrollments.filter((item) => item.courseId === session.courseId)) {
      const absent = enrollment.studentId === "st-5" && session.id === "ses-1";
      attendance.push({ id: `att-${session.id}-${enrollment.studentId}`, sessionId: session.id, studentId: enrollment.studentId, status: absent ? "absent" : "present", at: session.date });
    }
  }
  const assignments = courses.flatMap((course, index) => [1, 2].map((number) => ({
    id: `${course.id}-A${number}`,
    courseId: course.id,
    teacherId: course.teacherId,
    titleAr: number === 1 ? `تمرين ${course.titleAr}` : `مشروع ${course.titleAr}`,
    titleEn: number === 1 ? `${course.titleEn} exercise` : `${course.titleEn} project`,
    descriptionAr: "أجب عن السؤال في مربع النص.",
    descriptionEn: "Answer the question in the text box.",
    due: number === 1 ? "2026-12-12" : "2026-12-20",
    max: 100,
    status: "open",
  }))).slice(0, 12);
  const submissions = [
    ["sub-1", "CRS-PY-A1", "st-1", "graded", 88, "حل واضح. راجع الدوال."],
    ["sub-2", "CRS-MATH-A1", "st-1", "submitted", null, ""],
    ["sub-3", "CRS-PY-A1", "st-5", "graded", 74, "جيد، أكمل التمارين."],
    ["sub-4", "CRS-PHY-A1", "st-3", "submitted", null, ""],
    ["sub-5", "CRS-WEB-A1", "st-4", "graded", 91, "صفحة مرتبة."],
    ["sub-6", "CRS-WEB-A1", "st-8", "submitted", null, ""],
    ["sub-7", "CRS-ALG-A1", "st-7", "graded", 80, "المعادلة صحيحة."],
    ["sub-8", "CRS-SCR-A1", "st-2", "submitted", null, ""],
    ["sub-9", "CRS-MATH-A1", "st-3", "graded", 69, "راجع الكسور."],
    ["sub-10", "CRS-PHY-A1", "st-6", "submitted", null, ""],
  ].map(([id, assignmentId, studentId, status, grade, feedbackAr]) => ({
    id, assignmentId, studentId, status, grade, feedbackAr, feedbackEn: feedbackAr ? "See the Arabic feedback in the demo record." : "", submittedAt: "2026-12-05", answer: "إجابة تجريبية من الطالب.",
  }));
  const subscriptions = students.map((student, index) => ({
    id: `subn-${student.id}`, studentId: student.id, planAr: "كورس كامل", planEn: "Full course", status: index === 6 ? "expiring" : "active", start: "2026-10-01", end: index === 6 ? "2026-12-15" : "2027-06-01",
  }));
  const payments = enrollments.slice(0, 8).map((item, index) => ({
    id: `pay-${index + 1}`, studentId: item.studentId, courseId: item.courseId, amount: 120000, currency: "SYP", status: index === 7 ? "pending" : "paid", date: "2026-10-02", reference: `NX-10${index}`,
  }));
  const notifications = [
    { id: "nt-1", userId: "u-p3", titleAr: "غياب يوسف", titleEn: "Yousef was absent", messageAr: "غاب يوسف عن حصة بايثون في 1 كانون الأول.", messageEn: "Yousef missed the Python session on 1 December.", type: "attendance", at: "2026-12-01", read: false },
    { id: "nt-2", userId: "u-s1", titleAr: "درجة التمرين", titleEn: "Exercise grade", messageAr: "نُشرت درجة تمرين بايثون: 88.", messageEn: "The Python exercise grade was published: 88.", type: "grade", at: "2026-12-05", read: false },
  ];
  const announcements = [
    { id: "an-1", courseId: "CRS-PY", teacherId: "t-1", titleAr: "مراجعة قبل الحصة", titleEn: "Review before class", bodyAr: "راجعوا الدرس الأول قبل حصة اليوم.", bodyEn: "Review lesson 1 before today's session.", at: "2026-12-06" },
  ];
  return { users, subjects, courses, teachers, students, parents, enrollments, lessons, completions, sessions, attendance, assignments, submissions, subscriptions, payments, notifications, announcements };
}
