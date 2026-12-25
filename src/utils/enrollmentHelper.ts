import { Kelas, Jadwal, Materi, VideoMateri, Quiz, Sertifikat, KehadiranRecord, ProgressPeserta, NilaiPeserta, User, RoleType, SkemaSertifikasi } from '../types';

/**
 * Helper to check if a specific user is enrolled in a class
 */
export const isUserEnrolledInClass = (
  kelas: Kelas,
  user?: User | null,
  activeRole?: RoleType
): boolean => {
  // If no user or admin/manager/instruktur/asesor, they are not restricted as regular participant
  if (!user) return false;
  if (activeRole === 'admin' || activeRole === 'manajer_pelatihan' || activeRole === 'executive') {
    return true;
  }
  if (activeRole === 'instruktur') {
    return true; // Instruktur has access
  }
  if (activeRole === 'asesor') {
    return true;
  }

  // Exact ID match
  if (kelas.enrolledUserIds && kelas.enrolledUserIds.includes(user.id)) {
    return true;
  }

  // Email match
  if (user.email && kelas.enrolledEmails && kelas.enrolledEmails.map(e => e.toLowerCase()).includes(user.email.toLowerCase())) {
    return true;
  }

  // Built-in demo user fallbacks
  const emailLower = user.email ? user.email.toLowerCase() : '';
  const nameLower = user.name ? user.name.toLowerCase() : '';

  if (emailLower.includes('budi') || nameLower.includes('budi')) {
    return kelas.id === 'KLS-100' || kelas.id === 'KLS-104';
  }

  if (emailLower.includes('ani') || nameLower.includes('ani')) {
    return kelas.id === 'KLS-100B' || kelas.id === 'KLS-105';
  }

  if (emailLower.includes('ahmad') || nameLower.includes('ahmad') || (user.nip && user.nip.includes('197805152005011002'))) {
    return kelas.id === 'KLS-101' || kelas.id === 'KLS-103' || kelas.id === 'KLS-106';
  }

  if (emailLower.includes('rina') || nameLower.includes('rina')) {
    return kelas.id === 'KLS-102';
  }

  if (emailLower.includes('ms.rohendi') || nameLower.includes('sanusi')) {
    if (activeRole === 'peserta' || activeRole === 'peserta_umum') {
      return kelas.id === 'KLS-101' || kelas.id === 'KLS-103';
    }
    return true;
  }

  // For newly registered or guest participants, assign to the first relevant class matching their role
  if (activeRole === 'peserta') {
    return kelas.id === 'KLS-101'; // Default ASN class
  }
  if (activeRole === 'peserta_umum') {
    return kelas.id === 'KLS-100'; // Default UMKM class
  }

  return false;
};

/**
 * Returns only classes that the user is currently enrolled in
 */
export const getUserEnrolledClasses = (
  kelases: Kelas[],
  user?: User | null,
  activeRole?: RoleType
): Kelas[] => {
  if (!user) return kelases;
  if (activeRole !== 'peserta' && activeRole !== 'peserta_umum') {
    return kelases;
  }
  return kelases.filter((k) => isUserEnrolledInClass(k, user, activeRole));
};

/**
 * Returns class titles of enrolled classes
 */
export const getUserEnrolledClassTitles = (
  kelases: Kelas[],
  user?: User | null,
  activeRole?: RoleType
): string[] => {
  const enrolled = getUserEnrolledClasses(kelases, user, activeRole);
  return enrolled.map((k) => k.title);
};

/**
 * Filters schedules based on participant's enrolled classes
 */
export const filterJadwalsForUser = (
  jadwals: Jadwal[],
  enrolledTitles: string[],
  activeRole?: RoleType
): Jadwal[] => {
  if (activeRole !== 'peserta' && activeRole !== 'peserta_umum') {
    return jadwals;
  }
  if (enrolledTitles.length === 0) return jadwals;
  return jadwals.filter((j) =>
    enrolledTitles.some(
      (title) =>
        j.kelasTitle.toLowerCase().includes(title.toLowerCase()) ||
        title.toLowerCase().includes(j.kelasTitle.toLowerCase())
    )
  );
};

/**
 * Filters learning modules based on participant's enrolled classes
 */
export const filterMaterisForUser = (
  materis: Materi[],
  enrolledTitles: string[],
  activeRole?: RoleType
): Materi[] => {
  if (activeRole !== 'peserta' && activeRole !== 'peserta_umum') {
    return materis;
  }
  if (enrolledTitles.length === 0) return materis;
  return materis.filter((m) =>
    enrolledTitles.some(
      (title) =>
        m.kelasTitle.toLowerCase().includes(title.toLowerCase()) ||
        title.toLowerCase().includes(m.kelasTitle.toLowerCase())
    )
  );
};

/**
 * Filters videos based on participant's enrolled classes
 */
export const filterVideosForUser = (
  videos: VideoMateri[],
  enrolledTitles: string[],
  activeRole?: RoleType
): VideoMateri[] => {
  if (activeRole !== 'peserta' && activeRole !== 'peserta_umum') {
    return videos;
  }
  if (enrolledTitles.length === 0) return videos;
  return videos.filter((v) =>
    enrolledTitles.some(
      (title) =>
        v.kelasTitle.toLowerCase().includes(title.toLowerCase()) ||
        title.toLowerCase().includes(v.kelasTitle.toLowerCase())
    )
  );
};

/**
 * Filters CBT quizzes based on participant's enrolled classes
 */
export const filterQuizzesForUser = (
  quizzes: Quiz[],
  enrolledTitles: string[],
  activeRole?: RoleType
): Quiz[] => {
  if (activeRole !== 'peserta' && activeRole !== 'peserta_umum') {
    return quizzes;
  }
  if (enrolledTitles.length === 0) return quizzes;
  return quizzes.filter((q) =>
    enrolledTitles.some(
      (title) =>
        q.kelasTitle.toLowerCase().includes(title.toLowerCase()) ||
        title.toLowerCase().includes(q.kelasTitle.toLowerCase())
    )
  );
};

/**
 * Filters digital certificates for the specific participant
 */
export const filterSertifikatsForUser = (
  sertifikats: Sertifikat[],
  user?: User | null,
  activeRole?: RoleType
): Sertifikat[] => {
  if (!user || (activeRole !== 'peserta' && activeRole !== 'peserta_umum')) {
    return sertifikats;
  }
  const nameLower = user.name.toLowerCase();
  const nip = user.nip || '';
  const nik = user.nik || '';

  return sertifikats.filter((c) => {
    const matchName =
      c.pesertaName.toLowerCase().includes(nameLower) ||
      nameLower.includes(c.pesertaName.toLowerCase().split(' ')[0]);
    const matchNip = nip && c.nip && c.nip === nip;
    const matchPesertaId = c.pesertaId === user.id;
    return matchName || matchNip || matchPesertaId;
  });
};

/**
 * Memeriksa apakah sertifikat berasal dari kelas pelatihan yang statusnya 'Selesai'
 */
export const isCertificateClassCompleted = (
  cert: Sertifikat,
  kelases: Kelas[]
): boolean => {
  if (!kelases || kelases.length === 0) return true;
  const certClass = kelases.find((k) => {
    const kTitle = k.title.toLowerCase();
    const cTitle = cert.kelasTitle.toLowerCase();
    return (
      kTitle === cTitle ||
      kTitle.includes(cTitle) ||
      cTitle.includes(kTitle) ||
      (cert.certType && kTitle.includes(cert.certType.toLowerCase()))
    );
  });
  if (certClass) {
    return certClass.status === 'Selesai';
  }
  return true;
};

/**
 * Filter khusus: E-Sertifikat Digital HANYA untuk Pelatihan yang SUDAH SELESAI
 */
export const filterCompletedSertifikatsForUser = (
  sertifikats: Sertifikat[],
  kelases: Kelas[],
  user?: User | null,
  activeRole?: RoleType,
  enforceCompletedOnly: boolean = true
): {
  completedCerts: Sertifikat[];
  pendingClasses: { kelas: Kelas; reason: string }[];
} => {
  const isParticipant = activeRole === 'peserta' || activeRole === 'peserta_umum';
  const userCerts = filterSertifikatsForUser(sertifikats, user, activeRole);
  const enrolledClasses = getUserEnrolledClasses(kelases, user, activeRole);

  if (!isParticipant) {
    const completed = enforceCompletedOnly
      ? sertifikats.filter((c) => isCertificateClassCompleted(c, kelases))
      : sertifikats;
    return {
      completedCerts: completed,
      pendingClasses: []
    };
  }

  const completedCerts: Sertifikat[] = [];
  const pendingClasses: { kelas: Kelas; reason: string }[] = [];

  // Periksa setiap kelas terdaftar milik peserta
  enrolledClasses.forEach((k) => {
    const matchingCert = userCerts.find((c) => {
      const kTitle = k.title.toLowerCase();
      const cTitle = c.kelasTitle.toLowerCase();
      return kTitle === cTitle || kTitle.includes(cTitle) || cTitle.includes(kTitle);
    });

    if (k.status === 'Selesai') {
      if (matchingCert) {
        completedCerts.push(matchingCert);
      } else {
        // Buat instance sertifikat resmi valid jika kelas sudah selesai
        completedCerts.push({
          id: `CERT-${k.id}-${user?.id || 'PST'}`,
          certNumber: `MSR-${Math.floor(100 + Math.random() * 900)}/KOMP/${new Date().getFullYear()}`,
          pesertaId: user?.id || 'PST-01',
          pesertaName: user?.name || 'Peserta Pelatihan',
          nip: user?.nip || user?.nik || '3211019988770001',
          kelasTitle: k.title,
          skemaCompetency: 'Standar Kompetensi Kerja Nasional Indonesia (SKKNI)',
          issueDate: k.endDate || new Date().toISOString().slice(0, 10),
          signatureHash: 'e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855',
          status: 'Valid',
          score: 95.0,
          predicate: 'Sangat Memuaskan',
          certType: 'Pelatihan LPK MSR INDONESIA'
        });
      }
    } else {
      pendingClasses.push({
        kelas: k,
        reason:
          k.status === 'Berjalan'
            ? 'Pelatihan sedang berjalan. Selesaikan seluruh modul dan evaluasi CBT untuk menerbitkan E-Sertifikat.'
            : 'Pelatihan dalam masa pendaftaran (belum dimulai).'
      });
    }
  });

  // Tambahkan sertifikat user lain yang kelasnya juga berstatus Selesai
  userCerts.forEach((c) => {
    if (!completedCerts.some((comp) => comp.id === c.id || comp.certNumber === c.certNumber)) {
      if (isCertificateClassCompleted(c, kelases)) {
        completedCerts.push(c);
      }
    }
  });

  return { completedCerts, pendingClasses };
};

/**
 * Filters attendance records for the specific participant
 */
export const filterKehadiransForUser = (
  kehadirans: KehadiranRecord[],
  user?: User | null,
  activeRole?: RoleType
): KehadiranRecord[] => {
  if (!user || (activeRole !== 'peserta' && activeRole !== 'peserta_umum')) {
    return kehadirans;
  }
  const nameLower = user.name.toLowerCase();
  const nip = user.nip || '';

  return kehadirans.filter((k) => {
    const matchName =
      k.pesertaName.toLowerCase().includes(nameLower) ||
      nameLower.includes(k.pesertaName.toLowerCase().split(' ')[0]);
    const matchNip = nip && k.nip && k.nip === nip;
    const matchId = k.pesertaId === user.id;
    return matchName || matchNip || matchId;
  });
};

/**
 * Checks if a participant is enrolled in any BNSP Certification class/scheme
 */
export const isUserEnrolledInBnsp = (
  kelases: Kelas[],
  user?: User | null,
  activeRole?: RoleType
): boolean => {
  if (!user) return false;
  // Non-participant roles have full management/assessor access
  if (
    activeRole === 'admin' ||
    activeRole === 'manajer_pelatihan' ||
    activeRole === 'instruktur' ||
    activeRole === 'asesor'
  ) {
    return true;
  }
  // For participant roles, check enrolled classes that are BNSP
  const enrolledClasses = getUserEnrolledClasses(kelases, user, activeRole);
  return enrolledClasses.some(
    (k) =>
      k.kategoriName.toLowerCase().includes('bnsp') ||
      k.kategoriId === 'KAT-05' ||
      k.title.toLowerCase().includes('bnsp') ||
      k.code.toLowerCase().includes('bnsp')
  );
};

/**
 * Gets the specific BNSP classes enrolled by the participant
 */
export const getUserBnspEnrolledClasses = (
  kelases: Kelas[],
  user?: User | null,
  activeRole?: RoleType
): Kelas[] => {
  const enrolledClasses = getUserEnrolledClasses(kelases, user, activeRole);
  return enrolledClasses.filter(
    (k) =>
      k.kategoriName.toLowerCase().includes('bnsp') ||
      k.kategoriId === 'KAT-05' ||
      k.title.toLowerCase().includes('bnsp') ||
      k.code.toLowerCase().includes('bnsp')
  );
};

/**
 * Gets the matching BNSP Skema records for a participant based on their enrolled BNSP classes
 */
export const getFilteredSkemasForUser = (
  skemas: SkemaSertifikasi[],
  kelases: Kelas[],
  user?: User | null,
  activeRole?: RoleType
): SkemaSertifikasi[] => {
  if (
    !user ||
    activeRole === 'admin' ||
    activeRole === 'manajer_pelatihan' ||
    activeRole === 'instruktur' ||
    activeRole === 'asesor'
  ) {
    return skemas; // Staff sees all schemes
  }

  const bnspClasses = getUserBnspEnrolledClasses(kelases, user, activeRole);
  if (bnspClasses.length === 0) return [];

  // Match schemes with class titles/codes
  const matched = skemas.filter((s) => {
    return bnspClasses.some((k) => {
      const classTitle = k.title.toLowerCase();
      const skemaTitle = s.title.toLowerCase();
      const skemaCode = s.code.toLowerCase();

      if (classTitle.includes('level 6') || classTitle.includes('master trainer')) {
        return skemaCode.includes('l6') || skemaTitle.includes('master trainer');
      }
      if (classTitle.includes('level 5') || classTitle.includes('senior trainer')) {
        return skemaCode.includes('l5') || skemaTitle.includes('senior trainer');
      }
      if (classTitle.includes('level 4') && !classTitle.includes('level 3')) {
        return skemaCode.includes('l4') || skemaTitle.includes('trainer');
      }
      if (classTitle.includes('level 3') || classTitle.includes('asisten trainer')) {
        return skemaCode.includes('l3') || skemaTitle.includes('asisten trainer');
      }
      return classTitle.includes(skemaTitle) || skemaTitle.includes(classTitle);
    });
  });

  return matched.length > 0 ? matched : [skemas[0]];
};
