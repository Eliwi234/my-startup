import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";
import { DATA_DIR as root } from "../config.mjs";
import { hashPassword, randomToken } from "../shared/crypto.mjs";
import { defaultCourses, mergeCatalog } from "./catalog.mjs";

const dbPath = path.join(root, "db.json");
const secretPath = path.join(root, "secret");
const adminPath = path.join(root, "local-admin.txt");

let queue = Promise.resolve();

function emptyDb() {
  return {
    users: [],
    sessions: [],
    links: [],
    invites: [],
    courses: [],
    enrollments: [],
    entitlements: [],
    accounts: [],
    payments: [],
    rates: [],
    attempts: [],
    audit: [],
    codes: [],
    lessons: [],
  };
}

function seed(db) {
  const now = new Date().toISOString();
  db.courses = defaultCourses();
  db.accounts = [
    {
      id: crypto.randomUUID(),
      holder: "حساب قبض تجريبي",
      region: "SY",
      currency: "SYP",
      instructions: "حوّل مبلغ الليرة إلى هذا الحساب التجريبي. يستبدله المسؤول المالي ببيانات الحساب الحقيقي.",
      active: true,
      sample: true,
    },
  ];
  const password = randomToken(12);
  const email = "admin@nexora.local";
  db.users.push({
    id: crypto.randomUUID(),
    role: "ADM",
    email,
    name: "مدير النظام",
    passwordHash: hashPassword(password),
    dob: "1990-01-01",
    minor: false,
    under13: false,
    status: "active",
    region: "SY",
        mfaSecret: "",
        mfaEnrolled: false,
        createdAt: now,
  });
  db.lessons = sampleLessons();
  fs.mkdirSync(root, { recursive: true });
  fs.writeFileSync(
    adminPath,
    `البوابة: إدارة\nالبريد: ${email}\nكلمة المرور: ${password}\nفعّل MFA عند أول دخول.\n`,
    "utf8",
  );
}

function read() {
  fs.mkdirSync(root, { recursive: true });
  if (!fs.existsSync(dbPath)) {
    const db = emptyDb();
    seed(db);
    fs.writeFileSync(dbPath, JSON.stringify(db, null, 2));
    return db;
  }
  const db = JSON.parse(fs.readFileSync(dbPath, "utf8"));
  let changed = false;
  if (mergeCatalog(db)) changed = true;
  const stale = !Array.isArray(db.lessons) || (db.lessons.every((item) => item.sample) && db.lessons.some((item) => item.gen !== 2));
  if (stale) {
    db.lessons = sampleLessons();
    changed = true;
  }
  if (changed) write(db);
  return db;
}

function sampleLessons() {
  const times = ["16:00", "17:00", "18:00", "19:00"];
  const start = Date.UTC(2026, 11, 1);
  const out = [];
  defaultCourses().forEach((course, index) => {
    course.syllabus.forEach((lesson, k) => {
      const offset = (index % 7) + 7 * Math.floor(k / 2) + 3 * (k % 2);
      const date = new Date(start + offset * 86400000).toISOString().slice(0, 10);
      out.push({
        id: `SES-${course.id}-${k + 1}`,
        courseId: course.id,
        date,
        time: times[index % times.length],
        titleAr: lesson.ar,
        titleEn: lesson.en,
        sample: true,
        gen: 2,
      });
    });
  });
  return out;
}

function write(db) {
  fs.mkdirSync(root, { recursive: true });
  fs.writeFileSync(dbPath, JSON.stringify(db, null, 2));
}

export function getSecret() {
  fs.mkdirSync(root, { recursive: true });
  if (!fs.existsSync(secretPath)) fs.writeFileSync(secretPath, crypto.randomBytes(32).toString("hex"));
  return fs.readFileSync(secretPath, "utf8");
}

export function withDb(mutator) {
  const run = queue.then(async () => {
    const db = read();
    const result = await mutator(db);
    write(db);
    return result;
  });
  queue = run.then(
    () => undefined,
    () => undefined,
  );
  return run;
}

export function readDb() {
  return read();
}

export function addAudit(db, event) {
  db.audit.unshift({ id: crypto.randomUUID(), at: new Date().toISOString(), ...event });
  db.audit = db.audit.slice(0, 300);
}
