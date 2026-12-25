import { GoogleGenAI } from '@google/genai';

// Initialize Gemini client with available environment keys
const getGeminiClient = () => {
  const apiKey =
    (typeof process !== 'undefined' && process.env?.API_KEY) ||
    (typeof process !== 'undefined' && process.env?.GEMINI_API_KEY) ||
    (typeof import.meta !== 'undefined' && (import.meta as any).env?.VITE_GEMINI_API_KEY) ||
    '';

  if (!apiKey) return null;
  return new GoogleGenAI({ apiKey });
};

export interface MentoringContext {
  trainingType: string;
  moduleTitle: string;
  unitCode?: string;
  currentChapterTitle?: string;
  competenceIndicator?: string;
  chapterContent?: string;
}

export interface MentoringMessage {
  id: string;
  sender: 'user' | 'ai';
  text: string;
  timestamp: string;
  topic?: string;
}

/**
 * Generate domain-specific fallback responses if API key is not present or offline
 */
export const getFallbackMentoringResponse = (
  prompt: string,
  context: MentoringContext
): string => {
  const lowerPrompt = prompt.toLowerCase();
  const training = context.trainingType || 'Metodologi Pelatihan Kerja BNSP';
  const unit = context.currentChapterTitle || context.moduleTitle;

  if (lowerPrompt.includes('roti') || lowerPrompt.includes('biaya') || lowerPrompt.includes('jack phillips')) {
    return `### 📊 Analisis Evaluasi Biaya & ROTI Level 6 (Jack Phillips)
**Program:** ${training} (Metodologi (Training of Trainer) BNSP)
**Unit Fokus:** ${unit} (${context.unitCode || 'N.78SPS02.086.2'})

**1. Rumus Standar ROTI (%):**
$$\\text{ROTI (\\%)} = \\frac{\\text{Manfaat Finansial Bersih (Net Benefit)}}{\\text{Total Biaya Pelatihan (Cost)}} \\times 100\\%$$

**2. Langkah Isolasi Dampak Pelatihan (Isolation Factor):**
* Menggunakan metode estimasi peserta dan atasan langsung yang disesuaikan tingkat keyakinan (Confidence Level, misalnya 80%).
* Memisahkan faktor eksternal (kebijakan baru, modernisasi sistem, iklim ekonomi).

**3. Portofolio Bukti Asesmen BNSP:**
* Lembar kalkulasi biaya langsung (honor instruktur, konsumsi, TUK) & tidak langsung (waktu kerja produktif yang dikonversi).
* Laporan evaluasi moneter pasca pelatihan 3-6 bulan di tempat kerja asesi.`;
  }

  if (lowerPrompt.includes('inovatif') || lowerPrompt.includes('distance learning') || lowerPrompt.includes('jarak jauh') || lowerPrompt.includes('e-learning')) {
    return `### 🚀 Strategi Pembelajaran Inovatif & Distance Learning
**Program:** ${training} (Skema Certified Senior Trainer BNSP Level 5)
**Unit Fokus:** ${unit} (${context.unitCode || 'Level 5 SKKNI'})

**1. Desain Skenario Pembelajaran Inovatif:**
* **Bite-sized microlearning:** Modul ringkas 5-10 menit dengan penugasan terapan langsung.
* **Gamifikasi & Simulasi:** Menggunakan studi kasus riil industri dan rubrik capaian objektif.
* **Model Flipped Classroom:** Asesi mempelajari konsep teori secara mandiri di LMS sebelum sesi sinkronus.

**2. Fasilitasi Distance Learning Efektif:**
* Pembagian proporsi sesi sinkronus (Webinar/Live Zoom interaktif) dan asinkronus (Forum diskusi LMS, tugas portofolio).
* Pengendalian atensi peserta melalui kuis langsung, breakout room diskusi kelompok, dan polling interaktif.`;
  }

  if (lowerPrompt.includes('pbk') || lowerPrompt.includes('k3') || lowerPrompt.includes('bahan') || lowerPrompt.includes('peralatan')) {
    return `### 🛡️ Pelaksanaan PBK, K3, & Pengelolaan Fasilitas Pelatihan
**Program:** ${training} (Skema Certified Trainer BNSP Level 4)
**Unit Fokus:** ${unit} (${context.unitCode || 'Level 4 SKKNI'})

**1. Kaidah Pelatihan Berbasis Kompetensi (PBK):**
* Fokus utama pada capaian unjuk kerja asesi (Performance-based), bukan sekadar durasi jam belajar.
* Pembelajaran berpusat pada peserta (Learner-centered) dengan materi ajar modular terstruktur.

**2. Standar K3 di Lingkungan Pelatihan:**
* Identifikasi potensi bahaya ergonomi, listrik, dan keselamatan fisik di ruang kelas/lab.
* Penerapan Safety Briefing sebelum memulai sesi dan ketersediaan APD serta kotak P3K standar.

**3. Tata Graha 5R/5S Pengelolaan Bahan & Alat:**
* **Ringkas, Rapi, Resik, Rawat, Rajin:** Kartu kendali peminjaman alat dan kartu stok bahan habis pakai diperbarui akurat.`;
  }

  if (lowerPrompt.includes('4 langkah') || lowerPrompt.includes('demonstrasi') || lowerPrompt.includes('komunikasi') || lowerPrompt.includes('asisten')) {
    return `### 🗣️ Teknik 4 Langkah Instruksional & Komunikasi Kerja
**Program:** ${training} (Skema Certified Asisten Trainer BNSP Level 3)
**Unit Fokus:** ${unit} (${context.unitCode || 'Level 3 SKKNI'})

**1. Tahapan 4 Langkah Instruksional (4-Step Method):**
* **Langkah 1 (Persiapan / Motivation):** Bangkitkan minat asesi, kaitkan dengan pekerjaan nyata, dan sampaikan tujuan unjuk kerja.
* **Langkah 2 (Penyajian / Demonstration):** Peragakan keterampilan tahap demi tahap; sebutkan poin kunci dan tindakan pencegahan bahaya.
* **Langkah 3 (Penerapan / Application):** Asesi mempraktikkan sendiri di bawah pengawasan langsung asisten trainer; berikan asistensi korektif.
* **Langkah 4 (Evaluasi / Check):** Verifikasi hasil kerja asesi terhadap standar toleransi ukuran/prosedur kerja.

**2. Komunikasi Tempat Kerja & Pendampingan Asesi:**
* Berkomunikasi jelas, ramah, dan asertif tanpa mendiskriminasi latar belakang peserta.
* Segera laporkan kendala teknis peralatan atau bahan ke Lead Trainer / Penanggung Jawab TUK.`;
  }

  if (lowerPrompt.includes('tiktok') || lowerPrompt.includes('shopee') || lowerPrompt.includes('qris') || lowerPrompt.includes('nib') || lowerPrompt.includes('copywriting')) {
    return `### 📱 Akselerasi Penjualan & Digitalisasi UMKM
**Program:** ${training} (Kewirausahaan & Digital Marketing UMKM)
**Fokus Materi:** ${unit}

**1. Formula Copywriting Video Pendek (Hook 3 Detik):**
* *0-3 detik:* Masalah genting atau fakta mencengangkan (Hook).
* *4-12 detik:* Cerita solusi praktis menggunakan produk lokal Anda (Story).
* *13-15 detik:* Ajakan klik keranjang kuning atau promo terbatas hari ini (Call to Action).

**2. Ekosistem Transaksi Terpercaya:**
* Pemasangan QRIS Dinamis LPK MSR untuk rekapitulasi penjualan otomatis bebas pencatatan manual.
* Legalitas NIB OSS untuk meningkatkan kepercayaan konsumen dan fasilitas pembiayaan perbankan.`;
  }

  if (lowerPrompt.includes('rpp') || lowerPrompt.includes('lesson plan')) {
    return `### 📋 Rancangan Sesi Pembelajaran (Lesson Plan / RPP)
**Program:** ${training}
**Unit Sasaran:** ${unit}
**Indikator Capaian:** ${context.competenceIndicator || 'Penguasaan KUK berbasis SKKNI'}

**1. Pendahuluan (15% Alokasi Waktu):**
* Apersepsi & Pengkondisian Iklim Belajar (Ice Breaking).
* Penyampaian Tujuan Instruksional Khusus & Manfaat di Dunia Kerja.
* Safety Induction (K3) sesuai spesifikasi ruangan/praktikum.

**2. Penyajian Materi (35% Alokasi Waktu - 4 Langkah Instruksional):**
* Instruktur memperagakan konsep kunci secara bertahap.
* Menguraikan SOP teknis dan batasan kriteria unjuk kerja.
* Memberi kesempatan asesi mengklarifikasi poin kritis.

**3. Aplikasi & Latihan Terbimbing (40% Alokasi Waktu):**
* Asesi mempraktikkan lembar kerja dengan pengawasan langsung instruktur.
* Umpan balik korektif seketika terhadap deviasi prosedur kerja.

**4. Evaluasi & Rangkuman (10% Alokasi Waktu):**
* Asesmen formatif singkat (pertanyaan lisan / ceklis observasi unjuk kerja).
* Penguatan poin esensial dan tugas portofolio mandiri.`;
  }

  if (lowerPrompt.includes('kuk') || lowerPrompt.includes('unjuk kerja') || lowerPrompt.includes('kriteria')) {
    return `### 🔍 Analisis Kriteria Unjuk Kerja (KUK) & Penerapan
**Modul:** ${context.moduleTitle}
**Fokus Unit:** ${unit}

**Kunci Penerapan di Lingkungan Pelatihan (${training}):**
1. **Dimensi Kompetensi Terpadu:**
   * *Task Skills:* Melaksanakan tugas operasional sesuai SOP baku.
   * *Task Management Skills:* Mengelola beberapa aktivitas paralel secara teratur.
   * *Contingency Management Skills:* Menangani kendala tak terduga (misal deviasi sinyal, gangguan alat praktikum).
   * *Job/Role Environment Skills:* Mematuhi etika kerja, budaya K3, dan komunikasi profesional.

2. **Bukti Portofolio yang Disyaratkan (Prinsip V-A-T-M):**
   * **Valid:** Bukti merefleksikan seluruh elemen unit ${context.unitCode || 'SKKNI'}.
   * **Asli:** Dikerjakan langsung oleh asesi dengan tanda tangan pengesahan.
   * **Terkini:** Dihasilkan dalam periode aktif (maksimal 2–3 tahun terakhir).
   * **Memadai:** Memenuhi seluruh indikator unjuk kerja tanpa ada gap kompetensi.`;
  }

  if (lowerPrompt.includes('wawancara') || lowerPrompt.includes('asesor') || lowerPrompt.includes('studi kasus')) {
    return `### 🎯 Simulasi Pertanyaan Wawancara Asesor & Studi Kasus
**Skema:** ${training}
**Unit:** ${unit}

**Pertanyaan Asesor BNSP (FR.IA.02 / Wawancara Portofolio):**
1. *Pertanyaan 1:* "Bagaimana cara Anda memastikan bahwa instrumen atau materi yang Anda susun pada unit ini benar-benar memenuhi kebutuhan asesi dan standar industri?"
   * *Poin Kunci Jawaban Asesi:* Jelaskan penggunaan TNA (Training Needs Analysis), pemetaan SKKNI, dan validasi kurikulum oleh komite pelatihan.

2. *Pertanyaan 2:* "Jika di tengah pelaksanaan pelatihan terjadi kendala keterbatasan sarana atau peserta mengalami kesulitan literasi, tindakan korektif apa yang Anda ambil?"
   * *Poin Kunci Jawaban Asesi:* Rujuk pada unit Tindakan Korektif (78SPS02.082.2) dan pengelolaan literasi (78SPS02.038.1), seperti asistensi remedial dan adaptasi modul ajar.

**Studi Kasus Singkat:**
Seorang peserta pelatihan memiliki pengalaman kerja 5 tahun tetapi belum pernah menyusun Lesson Plan formal. Rancanglah pendekatan andragogi 3 langkah untuk membimbingnya menyusun RPP berbasis kompetensi!`;
  }

  // Default smart guidance
  return `### 💡 Rekomendasi Mentoring Ahli (${training})
**Materi:** ${context.moduleTitle}
**Unit / Bab:** ${unit}

**Catatan Mentor LPK MSR INDONESIA:**
1. **Fokus Inti Capaian:** Pastikan Anda memahami indikator: *" ${context.competenceIndicator || 'Kesesuaian dengan SKKNI No. 333/2020'} "*.
2. **Penyusunan Portofolio Asesmen:** Dokumentasikan setiap lembar kerja dan bukti observasi (foto/video micro-teaching) untuk melengkapi berkas FR.APL-02.
3. **Penyelarasan Industri:** Kaitkan selalu substansi materi ini dengan skenario riil di lembaga pelatihan kerja atau tempat kerja Anda.

Silakan ajukan pertanyaan lebih spesifik, seperti pembuatan RPP, bedah KUK, simulasi uji wawancara, atau studi kasus praktis!`;
};

/**
 * Request real AI response using gemini-3.8-flash, falling back to rich expert knowledge
 */
export const askAiMentor = async (
  prompt: string,
  context: MentoringContext
): Promise<string> => {
  try {
    const ai = getGeminiClient();

    if (!ai) {
      // Fallback response with expert domain knowledge
      return getFallbackMentoringResponse(prompt, context);
    }

    const systemInstruction = `Anda adalah "AI Mentor Pelatihan & Master Trainer Ahli" di LPK MSR INDONESIA (Lembaga Pelatihan Kerja & Asesmen Kompetensi Resmi BNSP).
Identitas & Peran:
- Anda mendampingi instruktur, trainer, dan peserta pelatihan dalam memahami materi pelatihan dan modul digital interaktif.
- Pelatihan saat ini adalah: "${context.trainingType}".
- Modul yang sedang dibuka: "${context.moduleTitle}" (Kode Unit: ${context.unitCode || 'SKKNI'}).
- Bab / Unit aktif: "${context.currentChapterTitle || 'Umum'}".
- Indikator Kompetensi: "${context.competenceIndicator || 'Standar SKKNI Kemenaker'}".

Aturan Respons:
1. Bersikaplah suportif, profesional, terstruktur, dan berbasis standar SKKNI No. 333 Tahun 2020 serta standar vokasi relevan.
2. Selaraskan jawaban dengan JENIS PELATIHAN yang aktif (misal Master Trainer Level 6 menekankan makro/mikro, ROTI, bisnis plan; Senior Trainer Level 5 menekankan strategi inovatif, modul ajar, jarak jauh; Level 4 menekankan PBK, K3, asesmen; Level 3 menekankan persiapan RPP, 4 langkah instruksional, fasilitas; SPBE ASN menekankan digital gov; UMKM menekankan digital marketing praktis).
3. Gunakan Bahasa Indonesia yang baku, lugas, menginspirasi, dan berikan contoh konkret / format aplikatif.
4. Jangan pernah keluar dari konteks pembelajaran vokasi & sertifikasi profesi.`;

    const response = await ai.models.generateContent({
      model: 'gemini-3.8-flash',
      contents: prompt,
      config: {
        systemInstruction,
        temperature: 0.7
      }
    });

    const reply = response.text;
    if (reply && reply.trim()) {
      return reply;
    }

    return getFallbackMentoringResponse(prompt, context);
  } catch (err) {
    console.warn('Gemini API query error, using intelligent fallback:', err);
    return getFallbackMentoringResponse(prompt, context);
  }
};
