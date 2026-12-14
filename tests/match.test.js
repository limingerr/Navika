import test from "node:test";
import assert from "node:assert/strict";
import { evaluateMatch, extractEligibility } from "../src/lib/match.js";

const sampleOpp = {
  id: "test-opp",
  title: "Magang Software Engineer",
  field: "Informatika",
  targetMajors: ["Informatika", "Sistem Informasi", "Ilmu Komputer"],
  requirements: [
    "Mahasiswa aktif minimal semester 5 sampai semester 8.",
    "Memiliki IPK minimal 3.00 skala 4.00.",
  ],
};

test("Match Engine: profil cocok sempurna menghasilkan sesuai_profil dan skor 100", () => {
  const profile = {
    major: "Informatika",
    semester: 6,
    gpa: "3.50",
    interest: "Informatika, Web Development",
  };

  const res = evaluateMatch(sampleOpp, profile);
  assert.equal(res.overallStatus, "sesuai_profil");
  assert.equal(res.score, 100);
  assert.equal(res.dimensions.major.status, "sesuai");
  assert.equal(res.dimensions.semester.status, "sesuai");
  assert.equal(res.dimensions.gpa.status, "sesuai");
  assert.equal(res.interestRelevant, true);
});

test("Match Engine: IPK di bawah syarat menghasilkan tidak_sesuai", () => {
  const profile = {
    major: "Informatika",
    semester: 6,
    gpa: "2.80",
  };

  const res = evaluateMatch(sampleOpp, profile);
  assert.equal(res.overallStatus, "tidak_sesuai");
  assert.equal(res.dimensions.gpa.status, "tidak_sesuai");
});

test("Match Engine: jurusan tidak cocok menghasilkan tidak_sesuai", () => {
  const profile = {
    major: "Hukum",
    semester: 6,
    gpa: "3.80",
  };

  const res = evaluateMatch(sampleOpp, profile);
  assert.equal(res.overallStatus, "tidak_sesuai");
  assert.equal(res.dimensions.major.status, "tidak_sesuai");
});

test("Match Engine: profil belum diisi menghasilkan belum_dapat_dinilai", () => {
  const emptyProfile = {
    major: "",
    semester: null,
    gpa: "",
  };

  const res = evaluateMatch(sampleOpp, emptyProfile);
  assert.equal(res.overallStatus, "belum_dapat_dinilai");
  assert.equal(res.dimensions.major.status, "belum_diketahui");
  assert.equal(res.dimensions.semester.status, "belum_diketahui");
  assert.equal(res.dimensions.gpa.status, "belum_diketahui");
});

test("Match Engine: peluang umum menghasilkan tanpa_syarat_terstruktur bila tanpa syarat", () => {
  const generalOpp = {
    id: "general-webinar",
    title: "Webinar Nasional",
    field: "Umum",
    targetMajors: ["Semua Jurusan"],
    requirements: ["Terbuka untuk seluruh mahasiswa."],
  };

  const res = evaluateMatch(generalOpp, { major: "Kedokteran", semester: 2 });
  assert.equal(res.overallStatus, "tanpa_syarat_terstruktur");
  assert.equal(res.score, null);
});
