// Cross-role workflows of the /demo prototype: one action must reach every dependent workspace.
import assert from "node:assert/strict";
import { after, before, test } from "node:test";
import { boot } from "./helpers.mjs";

let app;
let demo;

async function as(userId) {
  const client = app.client();
  const res = await client.post("/demo/switch", { userId });
  assert.equal(res.location, "/demo/home");
  return client;
}

before(async () => {
  app = await boot();
  demo = await import("../src/demo/store.mjs");
  await app.client().post("/demo/reset");
});

after(() => app.close());

test("every role reaches its home and main pages", async () => {
  const pages = {
    "u-s1": ["/demo/home", "/demo/courses", "/demo/calendar", "/demo/assignments", "/demo/grades", "/demo/notifications", "/demo/profile"],
    "u-p1": ["/demo/home", "/demo/children", "/demo/grades", "/demo/calendar", "/demo/plans"],
    "u-t1": ["/demo/home", "/demo/courses", "/demo/calendar?view=week", "/demo/assignments", "/demo/announcements"],
    "u-admin": ["/demo/home", "/demo/admin/users", "/demo/admin/sessions", "/demo/admin/enroll", "/demo/reports"],
  };
  for (const [userId, list] of Object.entries(pages)) {
    const client = await as(userId);
    for (const url of list) assert.equal((await client.get(url)).status, 200, `${userId} ${url}`);
  }
  assert.equal((await app.client().get("/demo/home")).status, 200, "without a persona the picker is shown");
});

test("assignment flow: teacher assigns → student submits → teacher grades → student and parent are told", async () => {
  const teacher = await as("u-t1");
  const created = await teacher.post("/demo/assignments", { courseId: "CRS-PY", title: "Loops practice", due: "2026-12-20" });
  const taskId = created.location.split("/").pop();
  assert.match(created.location, /^\/demo\/assignments\/CRS-PY-A\d+$/);

  const student = await as("u-s1");
  assert.equal((await student.post(`/demo/assignments/${taskId}/submit`, { answer: "for i in range(3): print(i)" })).location, `/demo/assignments/${taskId}`);
  const submission = demo.readDemo().submissions.find((item) => item.assignmentId === taskId);
  assert.equal(submission.status, "submitted");

  assert.equal((await student.post(`/demo/submissions/${submission.id}/grade`, { grade: "100" })).status, 422, "students cannot grade");
  assert.equal((await teacher.post(`/demo/submissions/${submission.id}/grade`, { grade: "150" })).status, 422);
  assert.equal((await teacher.post(`/demo/submissions/${submission.id}/grade`, { grade: "88", feedback: "Nice" })).location, `/demo/assignments/${taskId}`);

  const db = demo.readDemo();
  assert.equal(db.submissions.find((item) => item.id === submission.id).grade, 88);
  const told = db.notifications.filter((item) => item.type === "grade" && item.messageEn.includes("Loops practice")).map((item) => item.userId);
  assert.ok(told.includes("u-s1"));
  assert.ok(told.includes("u-p1"));
  assert.equal((await student.post(`/demo/assignments/${taskId}/submit`, { answer: "again" })).status, 422, "graded work is locked");
});

test("attendance: marking a student absent alerts their parent", async () => {
  const db = demo.readDemo();
  const session = db.sessions.find((item) => item.courseId === "CRS-PY");
  const teacher = await as("u-t1");
  const res = await teacher.post(`/demo/attendance/${session.id}`, { "att-st-1": "absent" });
  assert.equal(res.location, `/demo/sessions/${session.id}`);
  const after = demo.readDemo();
  assert.equal(after.attendance.find((item) => item.sessionId === session.id && item.studentId === "st-1").status, "absent");
  assert.ok(after.notifications.some((item) => item.userId === "u-p1" && item.type === "attendance"));
});

test("notifications open their target and can be marked read", async () => {
  const parent = await as("u-p1");
  const note = demo.readDemo().notifications.find((item) => item.userId === "u-p1" && !item.read);
  const opened = await parent.post(`/demo/notifications/${note.id}/open`);
  assert.ok(opened.location.startsWith("/demo/"));
  assert.equal(demo.readDemo().notifications.find((item) => item.id === note.id).read, true);
  await parent.post("/demo/notifications/read");
  assert.equal(demo.readDemo().notifications.filter((item) => item.userId === "u-p1" && !item.read).length, 0);
  const other = demo.readDemo().notifications.find((item) => item.userId !== "u-p1");
  assert.equal((await parent.post(`/demo/notifications/${other.id}/open`)).status, 422, "someone else's notification stays closed");
});

test("visibility: a parent only sees their own children", async () => {
  const parent = await as("u-p1");
  assert.equal((await parent.get("/demo/children/st-1")).status, 200);
  assert.equal((await parent.get("/demo/children/st-3")).status, 404);
  const student = await as("u-s1");
  assert.equal((await student.get("/demo/children/st-2")).status, 404);
});

test("role boundaries on actions", async () => {
  const parent = await as("u-p1");
  assert.equal((await parent.post("/demo/assignments", { courseId: "CRS-PY", title: "x" })).status, 422);
  assert.equal((await parent.post("/demo/admin/enroll", { studentId: "st-1", courseId: "CRS-WEB" })).status, 422);
  const admin = await as("u-admin");
  assert.equal((await admin.post("/demo/admin/users/u-admin", { status: "suspended" })).status, 422, "admin cannot lock themselves out");
  assert.equal((await admin.post("/demo/admin/enroll", { studentId: "st-1", courseId: "CRS-WEB" })).location, "/demo/courses/CRS-WEB");
  assert.ok(demo.readDemo().enrollments.some((item) => item.studentId === "st-1" && item.courseId === "CRS-WEB"));
});
