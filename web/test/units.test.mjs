// Pure rules: no server, no files.
import assert from "node:assert/strict";
import { test } from "node:test";
import { localPath } from "../src/http/respond.mjs";
import { createRouter } from "../src/http/router.mjs";
import { currentTotp, passwordError, sign, totpMatches, unsign } from "../src/shared/crypto.mjs";
import { ageFlags, ageOn, amountDueSyp, escapeHtml, formatSyp } from "../src/shared/domain.mjs";

test("age is computed on the birthday boundary (DEC-AGE-001)", () => {
  const today = new Date("2026-12-12T00:00:00Z");
  assert.equal(ageOn("2021-12-12", today), 5);
  assert.equal(ageOn("2021-12-13", today), 4);
  assert.equal(ageOn("not a date", today), null);
  assert.deepEqual(ageFlags(12), { minor: true, under13: true });
  assert.deepEqual(ageFlags(18), { minor: false, under13: false });
});

test("amounts are always due in SYP (DEC-CUR-001)", () => {
  assert.deepEqual(amountDueSyp({ listCurrency: "SYP", listAmount: 50000 }, []), { syp: 50000, rate: null, currency: "SYP" });
  assert.deepEqual(amountDueSyp({ listCurrency: "USD", listAmount: 10 }, []), { error: "rate" });
  assert.equal(amountDueSyp({ listCurrency: "USD", listAmount: 10 }, [{ currency: "USD", sypPerUnit: 13000.4, active: true }]).syp, 130004);
  assert.equal(formatSyp(1250000), "1,250,000 SYP");
});

test("html is escaped", () => {
  assert.equal(escapeHtml(`<a href="x">'&'</a>`), "&lt;a href=&quot;x&quot;&gt;&#39;&amp;&#39;&lt;/a&gt;");
});

test("signed tokens reject tampering", () => {
  const token = sign({ uid: "u-1" }, "secret");
  assert.deepEqual(unsign(token, "secret"), { uid: "u-1" });
  assert.equal(unsign(token, "other"), null);
  assert.equal(unsign(`${token}x`, "secret"), null);
});

test("passwords and one-time codes", () => {
  assert.equal(passwordError("short1", "a@b.c"), "short");
  assert.equal(passwordError("onlyletters", "a@b.c"), "weak");
  assert.equal(passwordError("Learn-2026-safe", "a@b.c"), "");
  const secret = "JBSWY3DPEHPK3PXPJBSW";
  assert.ok(totpMatches(secret, currentTotp(secret)));
  assert.equal(totpMatches(secret, "not-a-code"), false);
});

test("redirect targets stay on this site", () => {
  assert.equal(localPath("/student/payments"), "/student/payments");
  assert.equal(localPath("//evil.example"), "/");
  assert.equal(localPath("/\\evil.example"), "/");
  assert.equal(localPath("https://evil.example"), "/");
  assert.equal(localPath(undefined, "/home"), "/home");
});

test("router matches methods and params", () => {
  const router = createRouter();
  router.get("/courses/:id", "detail");
  router.post("/staff/payments/:id/confirm", "confirm");
  assert.deepEqual(router.match("GET", "/courses/CRS-WEB"), { handler: "detail", params: { id: "CRS-WEB" } });
  assert.equal(router.match("POST", "/courses/CRS-WEB"), null);
  assert.equal(router.match("GET", "/courses/a/b"), null);
  assert.equal(router.match("POST", "/staff/payments/p-1/confirm").params.id, "p-1");
  assert.equal(router.match("GET", "/courses/%E0%A4%A"), null);
});
