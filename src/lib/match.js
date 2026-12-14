/**
 * NAVIKA - Match Engine Deterministik
 * Mengacu pada PRD-NAVIKA.md §2.4 US-05 & schema.sql public.match_opportunity.
 * Evaluasi murni berbasis aturan tanpa AI / machine learning.
 */

/**
 * Ekstraksi aturan kelayakan dari objek peluang (struktur bawaan atau dari teks syarat).
 */
export function extractEligibility(opportunity) {
  const reqText = Array.isArray(opportunity?.requirements)
    ? opportunity.requirements.join(" ")
    : "";

  // 1. Jurusan yang diizinkan
  let allowedMajors = Array.isArray(opportunity?.targetMajors)
    ? opportunity.targetMajors
    : [];

  if (allowedMajors.length === 0) {
    if (opportunity?.field === "Umum" || opportunity?.field === "Beragam bidang") {
      allowedMajors = ["Semua Jurusan"];
    } else if (opportunity?.field) {
      allowedMajors = [opportunity.field];
    }
  }

  // 2. Semester Min / Max
  let semesterMin = opportunity?.semesterMin ?? null;
  let semesterMax = opportunity?.semesterMax ?? null;

  if (semesterMin === null && semesterMax === null && reqText) {
    // Deteksi pola semester umum dari persyaratan
    const semRangeMatch = reqText.match(/semester\s*([1-8])\s*[-–sampai/]\s*([1-8])/i);
    if (semRangeMatch) {
      semesterMin = parseInt(semRangeMatch[1], 10);
      semesterMax = parseInt(semRangeMatch[2], 10);
    } else {
      const minSemMatch = reqText.match(/(?:minimal|sekurang-kurangnya|paling\s*rendah|minimal\s*berada\s*di)\s*semester\s*([1-8])/i);
      if (minSemMatch) {
        semesterMin = parseInt(minSemMatch[1], 10);
      }
      const maxSemMatch = reqText.match(/(?:maksimal|paling\s*tinggi)\s*semester\s*([1-8])/i);
      if (maxSemMatch) {
        semesterMax = parseInt(maxSemMatch[1], 10);
      }
      const exactSemMatch = reqText.match(/(?:di|pada)\s*semester\s*([1-8])\b/i);
      if (exactSemMatch && !semesterMin && !semesterMax) {
        const s = parseInt(exactSemMatch[1], 10);
        semesterMin = s;
        semesterMax = s;
      }
    }
  }

  // 3. IPK Min
  let gpaMin = opportunity?.gpaMin ?? null;
  if (gpaMin === null && reqText) {
    const ipkMatch = reqText.match(/IPK\s*(?:minimal|minimum|sekurang-kurangnya)?\s*([0-4][.,]\d{1,2})/i);
    if (ipkMatch) {
      gpaMin = parseFloat(ipkMatch[1].replace(",", "."));
    }
  }

  return {
    allowedMajors,
    semesterMin,
    semesterMax,
    gpaMin,
    field: opportunity?.field || "Umum",
  };
}

/**
 * Evaluasi kecocokan antara peluang dan profil pengguna.
 * Menghasilkan status per dimensi dan status keseluruhan yang dapat dijelaskan.
 */
export function evaluateMatch(opportunity, profile, locale = "id") {
  const isEn = locale === "en";
  const rules = extractEligibility(opportunity);

  let assessableDims = 0;
  let matchingDims = 0;
  let totalDims = 0;

  // Inisialisasi dimensi
  let majorStatus = "tidak_dipersyaratkan";
  let majorReason = isEn ? "Open for all majors" : "Semua jurusan diperbolehkan";

  let semesterStatus = "tidak_dipersyaratkan";
  let semesterReason = isEn ? "No semester restriction" : "Tidak ada batasan semester";

  let gpaStatus = "tidak_dipersyaratkan";
  let gpaReason = isEn ? "No minimum GPA required" : "Tidak ada syarat IPK minimum";

  // --- 1. Evaluasi Jurusan ---
  const isAllMajors =
    rules.allowedMajors.length === 0 ||
    rules.allowedMajors.some(
      (m) =>
        m.toLowerCase() === "semua jurusan" ||
        m.toLowerCase() === "semua" ||
        m.toLowerCase() === "all"
    );

  if (!isAllMajors) {
    assessableDims++;
    totalDims++;

    const userMajor = (profile?.major || "").trim().toLowerCase();
    if (!userMajor) {
      majorStatus = "belum_diketahui";
      majorReason = isEn
        ? "Fill your major in profile to evaluate eligibility."
        : "Isi jurusan di profilmu untuk menilai kelayakan.";
    } else {
      const isMatch = rules.allowedMajors.some((target) => {
        const t = target.toLowerCase().trim();
        return userMajor.includes(t) || t.includes(userMajor);
      });

      if (isMatch) {
        majorStatus = "sesuai";
        majorReason = isEn
          ? `Major ${profile.major} meets program requirements.`
          : `Jurusan ${profile.major} memenuhi syarat program.`;
        matchingDims++;
      } else {
        majorStatus = "tidak_sesuai";
        majorReason = isEn
          ? `This opportunity is intended for specific majors (${rules.allowedMajors.slice(0, 3).join(", ")}).`
          : `Program ini diperuntukkan bagi jurusan tertentu (${rules.allowedMajors.slice(0, 3).join(", ")}).`;
      }
    }
  }

  // --- 2. Evaluasi Semester ---
  if (rules.semesterMin !== null || rules.semesterMax !== null) {
    assessableDims++;
    totalDims++;

    const userSem = profile?.semester ? parseInt(profile.semester, 10) : null;
    if (!userSem || isNaN(userSem)) {
      semesterStatus = "belum_diketahui";
      semesterReason = isEn
        ? "Fill your semester in profile to evaluate eligibility."
        : "Isi semester di profilmu untuk menilai kelayakan.";
    } else {
      const minOk = rules.semesterMin === null || userSem >= rules.semesterMin;
      const maxOk = rules.semesterMax === null || userSem <= rules.semesterMax;

      if (minOk && maxOk) {
        semesterStatus = "sesuai";
        semesterReason = isEn
          ? `Semester ${userSem} is within required range.`
          : `Semester ${userSem} berada dalam rentang yang disyaratkan.`;
        matchingDims++;
      } else {
        semesterStatus = "tidak_sesuai";
        const rangeText =
          rules.semesterMin && rules.semesterMax
            ? `${rules.semesterMin}-${rules.semesterMax}`
            : rules.semesterMin
            ? `≥ ${rules.semesterMin}`
            : `≤ ${rules.semesterMax}`;
        semesterReason = isEn
          ? `Semester ${userSem} is outside the requirement (Semester ${rangeText}).`
          : `Semester ${userSem} berada di luar batas program (Semester ${rangeText}).`;
      }
    }
  }

  // --- 3. Evaluasi IPK ---
  if (rules.gpaMin !== null) {
    assessableDims++;
    totalDims++;

    const userGpa = profile?.gpa ? parseFloat(String(profile.gpa).replace(",", ".")) : null;
    if (userGpa === null || isNaN(userGpa)) {
      gpaStatus = "belum_diketahui";
      gpaReason = isEn
        ? "Fill your GPA in profile to evaluate eligibility."
        : "Isi IPK di profilmu untuk memeriksa syarat IPK minimum.";
    } else if (userGpa >= rules.gpaMin) {
      gpaStatus = "sesuai";
      gpaReason = isEn
        ? `GPA ${userGpa.toFixed(2)} meets minimum requirement of ${rules.gpaMin.toFixed(2)}.`
        : `IPK ${userGpa.toFixed(2)} memenuhi syarat minimum ${rules.gpaMin.toFixed(2)}.`;
      matchingDims++;
    } else {
      gpaStatus = "tidak_sesuai";
      gpaReason = isEn
        ? `GPA ${userGpa.toFixed(2)} is below minimum required (${rules.gpaMin.toFixed(2)}).`
        : `IPK ${userGpa.toFixed(2)} di bawah syarat minimum (${rules.gpaMin.toFixed(2)}).`;
    }
  }

  // --- 4. Relevansi Minat ---
  let interestRelevant = false;
  if (profile?.interest || (Array.isArray(profile?.interests) && profile.interests.length > 0)) {
    const userInterests = Array.isArray(profile.interests)
      ? profile.interests.join(" ").toLowerCase()
      : String(profile.interest || "").toLowerCase();

    const oppField = (opportunity?.field || "").toLowerCase();
    const oppCat = (opportunity?.category || "").toLowerCase();
    const oppTitle = (opportunity?.title || "").toLowerCase();

    if (
      userInterests.includes(oppField) ||
      oppField.includes(userInterests) ||
      userInterests.includes(oppCat) ||
      oppTitle.split(" ").some((w) => w.length > 3 && userInterests.includes(w))
    ) {
      interestRelevant = true;
    }
  }

  // --- 5. Status Keseluruhan ---
  let overallStatus = "sesuai_profil";
  if (majorStatus === "tidak_sesuai" || semesterStatus === "tidak_sesuai" || gpaStatus === "tidak_sesuai") {
    overallStatus = "tidak_sesuai";
  } else if (majorStatus === "belum_diketahui" || semesterStatus === "belum_diketahui" || gpaStatus === "belum_diketahui") {
    overallStatus = "belum_dapat_dinilai";
  } else if (assessableDims === 0) {
    overallStatus = "tanpa_syarat_terstruktur";
  } else {
    overallStatus = "sesuai_profil";
  }

  const score = assessableDims > 0 ? Math.round((matchingDims / assessableDims) * 100) : null;

  return {
    overallStatus,
    score,
    matchingDimensions: matchingDims,
    assessableDimensions: assessableDims,
    interestRelevant,
    dimensions: {
      major: {
        status: majorStatus,
        label: isEn ? "Major" : "Jurusan",
        reason: majorReason,
      },
      semester: {
        status: semesterStatus,
        label: "Semester",
        reason: semesterReason,
      },
      gpa: {
        status: gpaStatus,
        label: "IPK",
        reason: gpaReason,
      },
    },
  };
}
