import test from "node:test";
import assert from "node:assert/strict";
import { adminEmailForIdentifier } from "../src/lib/admin-identity.js";
import { isValidEmail } from "../src/lib/admin-auth.js";

test("adminEmailForIdentifier selalu mengembalikan null — tidak ada token hardcoded", () => {
  assert.equal(adminEmailForIdentifier("sembarang-token"), null);
  assert.equal(adminEmailForIdentifier("mahasiswa@example.com"), null);
  assert.equal(adminEmailForIdentifier(null), null);
  assert.equal(adminEmailForIdentifier(""), null);
});

test("isValidEmail menerima email yang valid dan menolak yang tidak valid", () => {
  assert.equal(isValidEmail("admin@navika.id"), true);
  assert.equal(isValidEmail("mahasiswa@kampus.ac.id"), true);
  assert.equal(isValidEmail("pengguna@gmail.com"), true);
  assert.equal(isValidEmail("bukan-email"), false);
  assert.equal(isValidEmail(""), false);
  assert.equal(isValidEmail(null), false);
});
