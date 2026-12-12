// End-to-end workflows of the phase-1 platform over real HTTP.
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { after, before, test } from "node:test";
import { currentTotp } from "../src/shared/crypto.mjs";
import { boot } from "./helpers.mjs";

const PASSWORD = "Learn-2026-safe";
const COURSE = "CRS-WEB";
let app;
let admin;

async function signInStaff(client, email, password) {
  const login = await client.post("/login", { email, password });
  assert.equal(login.location, "/staff/mfa");
  const page = await client.get("/staff/mfa");
  const local = /code-chip ltr-field">(\d{6})</.exec(page.text)?.[1];
  const secret = /path-box">([A-Z2-7]+)</.exec(page.text)?.[1];
  const code = local || currentTotp(secret);
  const done = await client.post("/staff/mfa", { code });
  assert.equal(done.location, "/staff");
}

async function signIn(email, password = PASSWORD) {
  const client = app.client();
  const res = await client.post("/login", { email, password });
  return { client, res };
}

before(async () => {
  app = await boot();
  app.store.readDb();
  const local = fs.readFileSync(path.join(app.dir, "local-admin.txt"), "utf8");
  const password = /كلمة المرور: (\S+)/.exec(local)[1];
  admin = app.client();
  await signInStaff(admin, "admin@nexora.local", password);
});

after(() => app.close());

test("public pages render and closed doors stay closed", async () => {
  const visitor = app.client();
  assert.equal((await visitor.get("/")).status, 200);
  assert.equal((await visitor.get("/courses")).status, 200);
  assert.equal((await visitor.get(`/courses/${COURSE}`)).status, 200);
  assert.equal((await visitor.get("/courses/NOPE")).status, 404);
  assert.equal((await visitor.get("/register")).status, 403);
  const staff = await visitor.get("/staff");
  assert.equal(staff.status, 303);
  assert.equal(staff.location, "/login?next=%2Fstaff");
  assert.equal((await visitor.get("/lang?set=en&next=//evil.example")).location, "/");
  assert.equal((await visitor.get("/lang?set=en&next=/%5Cevil.example")).location, "/");
});

test("cross-origin form posts are refused", async () => {
  const res = await app.client().post("/login", { email: "a@b.c", password: "x" }, { origin: "http://evil.example" });
  assert.equal(res.status, 403);
});

test("admin provisions accounts and links a family (DEC-PROV-001)", async () => {
  const make = (role, email, name, dob = "") => admin.post("/staff/people", { role, email, name, dob, region: "SY", password: PASSWORD });
  assert.equal((await make("STU", "adult@test.local", "Adult Learner", "2000-01-01")).status, 200);
  assert.equal((await make("STU", "kid@test.local", "Young Learner", "2014-05-05")).status, 200);
  assert.equal((await make("PAR", "parent@test.local", "Parent One")).status, 200);
  assert.equal((await make("STU", "baby@test.local", "Too Young", "2024-01-01")).status, 422);
  assert.equal((await make("STU", "adult@test.local", "Duplicate", "2000-01-01")).status, 409);
  assert.equal((await admin.post("/staff/links", { parentEmail: "parent@test.local", studentEmail: "kid@test.local" })).status, 200);
  const audit = app.store.readDb().audit.map((item) => item.action);
  assert.ok(audit.includes("provision"));
  assert.ok(audit.includes("family.link"));
});

test("one account, one fixed role: other portals are forbidden (DEC-IAM-001)", async () => {
  const { client, res } = await signIn("adult@test.local");
  assert.equal(res.location, "/student");
  assert.equal((await client.get("/student")).status, 200);
  assert.equal((await client.get("/parent")).status, 403);
  assert.equal((await client.get("/staff")).status, 403);
  assert.equal((await client.post("/staff/payments/x/confirm")).status, 403);
});

test("wrong passwords lock the address after five attempts", async () => {
  for (let i = 0; i < 5; i += 1) assert.equal((await signIn("adult@test.local", "Wrong-pass-1")).res.status, 401);
  const locked = await signIn("adult@test.local");
  assert.equal(locked.res.status, 401);
  assert.match(locked.res.text, /alert error/);
  await app.store.withDb((db) => {
    db.attempts = [];
  });
});

test("transfer → finance confirms → course opens (DEC-PAY-001)", async () => {
  const { client } = await signIn("adult@test.local");
  const sent = await client.post(`/courses/${COURSE}`, { reference: "TRX-1001" });
  assert.equal(sent.location, "/student/payments");
  await client.post(`/courses/${COURSE}`, { reference: "TRX-1002" });
  const pending = app.store.readDb().payments.filter((item) => item.status === "submitted");
  assert.equal(pending.length, 1, "a second transfer for the same course is ignored while one is pending");
  assert.equal(pending[0].syp > 0, true);

  const short = await admin.post(`/staff/payments/${pending[0].id}/reject`, { reason: "no" });
  assert.equal(short.status, 422);
  const confirmed = await admin.post(`/staff/payments/${pending[0].id}/confirm`);
  assert.equal(confirmed.location, "/staff/finance?notice=confirmedOk");
  const db = app.store.readDb();
  assert.ok(db.entitlements.some((item) => item.courseId === COURSE && item.source === "course_payment"));
  assert.ok(db.enrollments.some((item) => item.courseId === COURSE));
  assert.match((await client.get(`/courses/${COURSE}`)).text, /alert ok/);
});

test("finance can reject with a reason and the payer sees it", async () => {
  const { client } = await signIn("adult@test.local");
  await client.post("/courses/CRS-PROG", { reference: "TRX-2001" });
  const payment = app.store.readDb().payments.find((item) => item.reference === "TRX-2001");
  const res = await admin.post(`/staff/payments/${payment.id}/reject`, { reason: "Amount does not match" });
  assert.equal(res.location, "/staff/finance?notice=rejectedOk");
  assert.match((await client.get("/student/payments")).text, /Amount does not match/);
});

test("minors cannot pay; only a linked parent can pay for them", async () => {
  const kid = await signIn("kid@test.local");
  assert.equal((await kid.client.post(`/courses/${COURSE}`, { reference: "TRX-3001" })).status, 403);
  const kidId = app.store.readDb().users.find((item) => item.email === "kid@test.local").id;
  const adultId = app.store.readDb().users.find((item) => item.email === "adult@test.local").id;
  const parent = await signIn("parent@test.local");
  assert.equal(parent.res.location, "/parent");
  assert.equal((await parent.client.post("/courses/CRS-AI", { reference: "TRX-3002", studentId: adultId })).status, 403);
  assert.equal((await parent.client.post("/courses/CRS-AI", { reference: "TRX-3003", studentId: kidId })).location, "/parent/payments");
});

test("admin grant opens a course without payment and is audited", async () => {
  const res = await admin.post("/staff/grants", { studentEmail: "kid@test.local", courseId: "CRS-SCRATCH", reason: "Scholarship" });
  assert.equal(res.location, "/staff/finance?notice=accessGranted");
  const again = await admin.post("/staff/grants", { studentEmail: "kid@test.local", courseId: "CRS-SCRATCH", reason: "Scholarship" });
  assert.equal(again.status, 422);
  assert.ok(app.store.readDb().audit.some((item) => item.action === "entitlement.grant"));
});

test("suspending an account ends its sessions; admins cannot suspend themselves", async () => {
  const { client } = await signIn("adult@test.local");
  assert.equal((await client.get("/student")).status, 200);
  const db = app.store.readDb();
  const learner = db.users.find((item) => item.email === "adult@test.local");
  const self = db.users.find((item) => item.email === "admin@nexora.local");
  assert.equal((await admin.post(`/staff/users/${self.id}/status`, { status: "suspended", reason: "testing" })).status, 422);
  assert.equal((await admin.post(`/staff/users/${learner.id}/status`, { status: "suspended", reason: "Policy check" })).location, "/staff/people?notice=statusSaved");
  assert.equal((await client.get("/student")).status, 303);
  assert.equal((await signIn("adult@test.local")).res.status, 401);
  await admin.post(`/staff/users/${learner.id}/status`, { status: "active", reason: "Cleared" });
  assert.equal((await signIn("adult@test.local")).res.location, "/student");
});

test("staff invites: finance gets money desks but not people", async () => {
  const invite = await admin.post("/staff/invites", { email: "fin@test.local", role: "FIN" });
  const link = /path-box">(\/invite\/[A-Za-z0-9_-]+)</.exec(invite.text)[1];
  const fin = app.client();
  assert.equal((await fin.get(link)).status, 200);
  assert.equal((await fin.post(link, { name: "Finance", password: PASSWORD })).location, "/staff/mfa");
  const page = await fin.get("/staff/mfa");
  const secret = /path-box">([A-Z2-7]+)</.exec(page.text)[1];
  assert.equal((await fin.post("/staff/mfa", { code: currentTotp(secret) })).location, "/staff");
  assert.equal((await fin.get("/staff/finance")).status, 200);
  assert.equal((await fin.get("/staff/people")).status, 403);
  assert.equal((await fin.get("/staff/audit")).status, 403);
  assert.equal((await fin.post("/staff/grants", { studentEmail: "kid@test.local", courseId: "CRS-AI", reason: "nope" })).status, 403);
  assert.equal((await app.client().get(link)).status, 410, "an invite works once");
});
