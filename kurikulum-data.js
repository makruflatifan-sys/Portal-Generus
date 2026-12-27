/**
 * DATA SILABUS KURIKULUM 12 BULAN — PORTAL GENERUS (WONTIM ONE)
 * Sumber: 4 File Excel Silabus 12 Bulan (Caberawit PAUD-SD, Praremaja SMP, Remaja SMA, Pranikah)
 * Catatan: Tanpa 29 Karakter | Kalender efektif sudah memperhitungkan Ramadan (Feb, 75%) & Idul Fitri (Mar, 55%).
 * Siap dipakai langsung di GitHub Pages (tag <script src="silabus_12_bulan.js"></script>)
 * maupun di-import sebagai module ES (jika diperlukan).
 */

const SILABUS_12_BULAN = {
  "version": "2026.12.1",
  "meta_umum": {
    "tahun_ajaran": "2026/2027",
    "semester_1": "Juli - Desember",
    "semester_2": "Januari - Juni",
    "tanpa_29_karakter": true,
    "rata_rata_bobot_tahunan_persen": 90.42,
    "rata_rata_bobot_s1_persen": 96.67,
    "rata_rata_bobot_s2_persen": 84.17,
    "daftar_ekstra_default": [
      "Persinas ASAD",
      "Sepakbola/Futsal",
      "Menggambar-Mewarnai",
      "Azan-Iqomah",
      "Masak-memasak",
      "Jalan-jalan"
    ]
  },
  "kalender_silabus_12_bulan": {
    "caberawit": {
      "key": "caberawit",
      "label": "Caberawit (PAUD–SD)",
      "meta": {
        "Jenjang": "Caberawit (PAUD–SD)",
        "Frekuensi Kelompok 1": "BTA: Maks. 5×/minggu | Hafalan Al-Qur'an: min. 1x/pekan | Hafalan Doa & Dalil: min. 1x/pekan",
        "Frekuensi Kelompok 2": "Tajwid, Menulis Pegon, Makna Al-Qur'an, Makna Al-Hadits, Keilmuan & Kefahaman, Praktik Ibadah, Tatakrama & Kemandirian (min. 1x/pekan)",
        "Kelompok Ekstra": "Persinas ASAD, Sepakbola/Futsal, Menggambar-Mewarnai, Azan-Iqomah, Masak-memasak, Jalan-jalan (Ditiadakan/Ringan saat Februari & Maret)",
        "Sumber Data": "Jadi PAUD.xlsx + SD Kls 1.2, 2.2, 3.2, 4.2, 5.1, 6.2 V.2.xlsx (tanpa 29 Karakter)"
      },
      "rata_rata_bobot": 0.9042,
      "silabus_12_bulan": [
        {
          "bulan_no": 1,
          "bulan": "Juli",
          "semester": "Semester 1",
          "mode_kbm": "Normal",
          "bobot_efektif": 1.0,
          "status_ekstra": "Aktif (Normal)",
          "catatan_penyesuaian": "Awal tahun ajaran, pemetaan BTA & hafalan",
          "kelompok_1_bta": "Tilawati/Iqro sesuai jilid & huruf hijaiyah (PAUD: Alif–Zain; SD1: Fathah Hal. 1–10)",
          "kelompok_1_hafalan": "Al-Fatihah, Asmaul Husna, surat pendek awal & doa harian",
          "kelompok_2": "Tajwid dasar, menulis Pegon/Arab, dasar-dasar aqidah, adab & kemandirian awal",
          "ekstra_aktif": [
            "Persinas ASAD",
            "Sepakbola/Futsal",
            "Menggambar-Mewarnai",
            "Azan-Iqomah",
            "Masak-memasak",
            "Jalan-jalan"
          ],
          "ekstra_raw": "Persinas ASAD, Sepakbola/Futsal, Menggambar-Mewarnai, Azan-Iqomah, Masak-memasak, Jalan-jalan",
          "output_evaluasi": "Setoran, Praktik & Observasi"
        },
        {
          "bulan_no": 2,
          "bulan": "Agustus",
          "semester": "Semester 1",
          "mode_kbm": "Normal",
          "bobot_efektif": 1.0,
          "status_ekstra": "Aktif (Normal)",
          "catatan_penyesuaian": "Penguatan Kelompok 1, 2 & Ekstra",
          "kelompok_1_bta": "Lanjutan jilid Tilawati/Iqro & baca tulis huruf hijaiyah dasar",
          "kelompok_1_hafalan": "Lanjutan surat pendek Juz Amma & doa harian",
          "kelompok_2": "Tajwid, Pegon, pemahaman iman-Islam, praktik wudhu/sholat, adab orang tua",
          "ekstra_aktif": [
            "Persinas ASAD",
            "Sepakbola/Futsal",
            "Menggambar-Mewarnai",
            "Azan-Iqomah",
            "Masak-memasak",
            "Jalan-jalan"
          ],
          "ekstra_raw": "Persinas ASAD, Sepakbola/Futsal, Menggambar-Mewarnai, Azan-Iqomah, Masak-memasak, Jalan-jalan",
          "output_evaluasi": "Setoran, Praktik & Observasi"
        },
        {
          "bulan_no": 3,
          "bulan": "September",
          "semester": "Semester 1",
          "mode_kbm": "Normal",
          "bobot_efektif": 1.0,
          "status_ekstra": "Aktif (Normal)",
          "catatan_penyesuaian": "Pendalaman Kelompok 2",
          "kelompok_1_bta": "Pendalaman tanda baca & angka Arab",
          "kelompok_1_hafalan": "Menderes & tambah hafalan surat pendek",
          "kelompok_2": "Makna surat pendek/hadits pilihan, keilmuan dasar, praktik ibadah harian",
          "ekstra_aktif": [
            "Persinas ASAD",
            "Sepakbola/Futsal",
            "Menggambar-Mewarnai",
            "Azan-Iqomah",
            "Masak-memasak",
            "Jalan-jalan"
          ],
          "ekstra_raw": "Persinas ASAD, Sepakbola/Futsal, Menggambar-Mewarnai, Azan-Iqomah, Masak-memasak, Jalan-jalan",
          "output_evaluasi": "Setoran, Praktik & Observasi"
        },
        {
          "bulan_no": 4,
          "bulan": "Oktober",
          "semester": "Semester 1",
          "mode_kbm": "Evaluasi Tengah Sm 1",
          "bobot_efektif": 0.95,
          "status_ekstra": "Aktif (Normal)",
          "catatan_penyesuaian": "Review hafalan & praktik ibadah",
          "kelompok_1_bta": "Review kelancaran baca-tulis Al-Qur'an tengah Sm 1",
          "kelompok_1_hafalan": "Review setoran hafalan tengah Sm 1",
          "kelompok_2": "Review Tajwid, Pegon, kefahaman agama & tatakrama",
          "ekstra_aktif": [
            "Persinas ASAD",
            "Sepakbola/Futsal",
            "Menggambar-Mewarnai",
            "Azan-Iqomah",
            "Masak-memasak",
            "Jalan-jalan"
          ],
          "ekstra_raw": "Persinas ASAD, Sepakbola/Futsal, Menggambar-Mewarnai, Azan-Iqomah, Masak-memasak, Jalan-jalan",
          "output_evaluasi": "Setoran, Praktik & Observasi"
        },
        {
          "bulan_no": 5,
          "bulan": "November",
          "semester": "Semester 1",
          "mode_kbm": "Normal",
          "bobot_efektif": 1.0,
          "status_ekstra": "Aktif (Normal)",
          "catatan_penyesuaian": "Akselerasi penuntasan target Sm 1",
          "kelompok_1_bta": "Akselerasi target jilid Tilawati/Al-Qur'an Sm 1",
          "kelompok_1_hafalan": "Penuntasan target hafalan & dalil dasar Sm 1",
          "kelompok_2": "Pendalaman praktik ibadah, akhlaq & kemandirian rumah",
          "ekstra_aktif": [
            "Persinas ASAD",
            "Sepakbola/Futsal",
            "Menggambar-Mewarnai",
            "Azan-Iqomah",
            "Masak-memasak",
            "Jalan-jalan"
          ],
          "ekstra_raw": "Persinas ASAD, Sepakbola/Futsal, Menggambar-Mewarnai, Azan-Iqomah, Masak-memasak, Jalan-jalan",
          "output_evaluasi": "Setoran, Praktik & Observasi"
        },
        {
          "bulan_no": 6,
          "bulan": "Desember",
          "semester": "Semester 1",
          "mode_kbm": "Evaluasi Akhir Sm 1",
          "bobot_efektif": 0.85,
          "status_ekstra": "Aktif (Normal)",
          "catatan_penyesuaian": "Ujian/tasmi akhir semester + libur",
          "kelompok_1_bta": "Evaluasi BTA akhir Sm 1 & kenaikan jilid",
          "kelompok_1_hafalan": "Tasmi' / Ujian hafalan Sm 1",
          "kelompok_2": "Evaluasi praktik ibadah, adab & keilmuan Sm 1",
          "ekstra_aktif": [
            "Persinas ASAD",
            "Sepakbola/Futsal",
            "Menggambar-Mewarnai",
            "Azan-Iqomah",
            "Masak-memasak",
            "Jalan-jalan"
          ],
          "ekstra_raw": "Persinas ASAD, Sepakbola/Futsal, Menggambar-Mewarnai, Azan-Iqomah, Masak-memasak, Jalan-jalan",
          "output_evaluasi": "Ujian / Tasmi' & Rapor"
        },
        {
          "bulan_no": 7,
          "bulan": "Januari",
          "semester": "Semester 2",
          "mode_kbm": "Normal / Pra-Ramadan",
          "bobot_efektif": 0.95,
          "status_ekstra": "Aktif (Normal)",
          "catatan_penyesuaian": "Masuk Sm 2, pemanasan & murajaah",
          "kelompok_1_bta": "Masuk Sm 2: Tilawati/Al-Qur'an lanjutan",
          "kelompok_1_hafalan": "Target hafalan surat pendek & doa Sm 2",
          "kelompok_2": "Tajwid lanjutan, Pegon, makna QH dasar & keilmuan Sm 2",
          "ekstra_aktif": [
            "Persinas ASAD",
            "Sepakbola/Futsal",
            "Menggambar-Mewarnai",
            "Azan-Iqomah",
            "Masak-memasak",
            "Jalan-jalan"
          ],
          "ekstra_raw": "Persinas ASAD, Sepakbola/Futsal, Menggambar-Mewarnai, Azan-Iqomah, Masak-memasak, Jalan-jalan",
          "output_evaluasi": "Setoran, Praktik & Observasi"
        },
        {
          "bulan_no": 8,
          "bulan": "Februari",
          "semester": "Semester 2",
          "mode_kbm": "Ramadan (Perkiraan)",
          "bobot_efektif": 0.75,
          "status_ekstra": "Ditiadakan / Ringan",
          "catatan_penyesuaian": "Kurangi ekstra fisik; fokus tadarus & hafalan",
          "kelompok_1_bta": "Mode Ramadan: tadarus ringan & kelancaran bacaan",
          "kelompok_1_hafalan": "Mode Ramadan: muraja'ah hafalan & setoran ringan",
          "kelompok_2": "Mode Ramadan: kefahaman puasa, adab & praktik ringan",
          "ekstra_aktif": [],
          "ekstra_raw": "Ditiadakan / Kegiatan Ringan (Mode Ramadan & Syawal)",
          "output_evaluasi": "Muraja'ah & Kehadiran"
        },
        {
          "bulan_no": 9,
          "bulan": "Maret",
          "semester": "Semester 2",
          "mode_kbm": "Idul Fitri & Syawal",
          "bobot_efektif": 0.55,
          "status_ekstra": "Ditiadakan / Ringan",
          "catatan_penyesuaian": "Jeda libur Lebaran; murajaah & halalbihalal",
          "kelompok_1_bta": "Mode Syawal: muraja'ah bacaan & penguatan",
          "kelompok_1_hafalan": "Mode Syawal: pengulangan hafalan yang sudah masuk",
          "kelompok_2": "Mode Syawal: silaturahmi, pemaaf & pembiasaan baik",
          "ekstra_aktif": [],
          "ekstra_raw": "Ditiadakan / Kegiatan Ringan (Mode Ramadan & Syawal)",
          "output_evaluasi": "Muraja'ah & Kehadiran"
        },
        {
          "bulan_no": 10,
          "bulan": "April",
          "semester": "Semester 2",
          "mode_kbm": "Normal",
          "bobot_efektif": 1.0,
          "status_ekstra": "Aktif (Normal)",
          "catatan_penyesuaian": "Recovery target Kelompok 1 & 2",
          "kelompok_1_bta": "Recovery target BTA Sm 2 sesuai kelas",
          "kelompok_1_hafalan": "Akselerasi setoran surat & doa harian Sm 2",
          "kelompok_2": "Lanjutan makna QH, kefahaman, praktik ibadah & kemandirian",
          "ekstra_aktif": [
            "Persinas ASAD",
            "Sepakbola/Futsal",
            "Menggambar-Mewarnai",
            "Azan-Iqomah",
            "Masak-memasak",
            "Jalan-jalan"
          ],
          "ekstra_raw": "Persinas ASAD, Sepakbola/Futsal, Menggambar-Mewarnai, Azan-Iqomah, Masak-memasak, Jalan-jalan",
          "output_evaluasi": "Setoran, Praktik & Observasi"
        },
        {
          "bulan_no": 11,
          "bulan": "Mei",
          "semester": "Semester 2",
          "mode_kbm": "Normal",
          "bobot_efektif": 0.95,
          "status_ekstra": "Aktif (Normal)",
          "catatan_penyesuaian": "Pemantapan praktik & persiapan akhir",
          "kelompok_1_bta": "Pemantapan kelancaran & fashohah sebelum ujian",
          "kelompok_1_hafalan": "Pemantapan seluruh hafalan & dalil tahunan",
          "kelompok_2": "Pemantapan materi Kelompok 2 seluruh jenjang PAUD–SD",
          "ekstra_aktif": [
            "Persinas ASAD",
            "Sepakbola/Futsal",
            "Menggambar-Mewarnai",
            "Azan-Iqomah",
            "Masak-memasak",
            "Jalan-jalan"
          ],
          "ekstra_raw": "Persinas ASAD, Sepakbola/Futsal, Menggambar-Mewarnai, Azan-Iqomah, Masak-memasak, Jalan-jalan",
          "output_evaluasi": "Setoran, Praktik & Observasi"
        },
        {
          "bulan_no": 12,
          "bulan": "Juni",
          "semester": "Semester 2",
          "mode_kbm": "Evaluasi Akhir Tahun",
          "bobot_efektif": 0.85,
          "status_ekstra": "Aktif (Normal)",
          "catatan_penyesuaian": "Ujian kenaikan jenjang/portofolio & penutupan",
          "kelompok_1_bta": "Evaluasi BTA akhir tahun & kenaikan jenjang",
          "kelompok_1_hafalan": "Tasmi' / Ujian hafalan akhir tahun",
          "kelompok_2": "Evaluasi & portofolio praktik ibadah/adab akhir tahun",
          "ekstra_aktif": [
            "Persinas ASAD",
            "Sepakbola/Futsal",
            "Menggambar-Mewarnai",
            "Azan-Iqomah",
            "Masak-memasak",
            "Jalan-jalan"
          ],
          "ekstra_raw": "Persinas ASAD, Sepakbola/Futsal, Menggambar-Mewarnai, Azan-Iqomah, Masak-memasak, Jalan-jalan",
          "output_evaluasi": "Ujian / Tasmi' & Rapor"
        }
      ]
    },
    "praremaja": {
      "key": "praremaja",
      "label": "Praremaja (SMP Kelas 7–9)",
      "meta": {
        "Jenjang": "Praremaja (SMP Kelas 7–9)",
        "Frekuensi Kelompok 1": "BTA: 3×/minggu | Hafalan Al-Qur'an: min. 1x/pekan | Hafalan Doa & Dalil: min. 1x/pekan",
        "Frekuensi Kelompok 2": "Tajwid, Menulis Pegon, Makna Al-Qur'an, Makna Al-Hadits, Keilmuan & Kefahaman, Praktik Ibadah, Tatakrama & Kemandirian (min. 1x/pekan)",
        "Kelompok Ekstra": "Persinas ASAD, Sepakbola/Futsal, Menggambar-Mewarnai, Azan-Iqomah, Masak-memasak, Jalan-jalan (Ditiadakan/Ringan saat Februari & Maret)",
        "Sumber Data": "(CETAK) Silabus GGB Kurikulum - SMP Kls 7-9.xlsx (tanpa 29 Karakter)"
      },
      "rata_rata_bobot": 0.9042,
      "silabus_12_bulan": [
        {
          "bulan_no": 1,
          "bulan": "Juli",
          "semester": "Semester 1",
          "mode_kbm": "Normal",
          "bobot_efektif": 1.0,
          "status_ekstra": "Aktif (Normal)",
          "catatan_penyesuaian": "Awal tahun ajaran, pemetaan BTA & hafalan",
          "kelompok_1_bta": "Menderes Al-Qur'an sesuai target kelas (mis. Kls 7: Juz 12–13, ±21 ayat/pekan)",
          "kelompok_1_hafalan": "Hafalan surat pilihan & dalil wajib awal Sm 1",
          "kelompok_2": "Tajwid, Pegon, makna QH awal, aqidah dasar, adab & kemandirian",
          "ekstra_aktif": [
            "Persinas ASAD",
            "Sepakbola/Futsal",
            "Menggambar-Mewarnai",
            "Azan-Iqomah",
            "Masak-memasak",
            "Jalan-jalan"
          ],
          "ekstra_raw": "Persinas ASAD, Sepakbola/Futsal, Menggambar-Mewarnai, Azan-Iqomah, Masak-memasak, Jalan-jalan",
          "output_evaluasi": "Setoran, Praktik & Observasi"
        },
        {
          "bulan_no": 2,
          "bulan": "Agustus",
          "semester": "Semester 1",
          "mode_kbm": "Normal",
          "bobot_efektif": 1.0,
          "status_ekstra": "Aktif (Normal)",
          "catatan_penyesuaian": "Penguatan Kelompok 1, 2 & Ekstra",
          "kelompok_1_bta": "Lanjutan menderes Al-Qur'an harian & koreksi fashohah",
          "kelompok_1_hafalan": "Lanjutan setoran hafalan Al-Qur'an, doa & dalil",
          "kelompok_2": "Makna QH lanjutan, keilmuan, praktik ibadah & tatakrama",
          "ekstra_aktif": [
            "Persinas ASAD",
            "Sepakbola/Futsal",
            "Menggambar-Mewarnai",
            "Azan-Iqomah",
            "Masak-memasak",
            "Jalan-jalan"
          ],
          "ekstra_raw": "Persinas ASAD, Sepakbola/Futsal, Menggambar-Mewarnai, Azan-Iqomah, Masak-memasak, Jalan-jalan",
          "output_evaluasi": "Setoran, Praktik & Observasi"
        },
        {
          "bulan_no": 3,
          "bulan": "September",
          "semester": "Semester 1",
          "mode_kbm": "Normal",
          "bobot_efektif": 1.0,
          "status_ekstra": "Aktif (Normal)",
          "catatan_penyesuaian": "Pendalaman Kelompok 2",
          "kelompok_1_bta": "Menderes Al-Qur'an lanjutan sesuai target Juz",
          "kelompok_1_hafalan": "Penguatan hafalan & setoran berpasangan",
          "kelompok_2": "Kefahaman agama, kemurnian ibadah & pembiasaan akhlaq",
          "ekstra_aktif": [
            "Persinas ASAD",
            "Sepakbola/Futsal",
            "Menggambar-Mewarnai",
            "Azan-Iqomah",
            "Masak-memasak",
            "Jalan-jalan"
          ],
          "ekstra_raw": "Persinas ASAD, Sepakbola/Futsal, Menggambar-Mewarnai, Azan-Iqomah, Masak-memasak, Jalan-jalan",
          "output_evaluasi": "Setoran, Praktik & Observasi"
        },
        {
          "bulan_no": 4,
          "bulan": "Oktober",
          "semester": "Semester 1",
          "mode_kbm": "Evaluasi Tengah Sm 1",
          "bobot_efektif": 0.95,
          "status_ekstra": "Aktif (Normal)",
          "catatan_penyesuaian": "Review hafalan & praktik ibadah",
          "kelompok_1_bta": "Review kelancaran bacaan tengah Sm 1",
          "kelompok_1_hafalan": "Review setoran tengah Sm 1",
          "kelompok_2": "Review materi Kelompok 2 & praktik ibadah",
          "ekstra_aktif": [
            "Persinas ASAD",
            "Sepakbola/Futsal",
            "Menggambar-Mewarnai",
            "Azan-Iqomah",
            "Masak-memasak",
            "Jalan-jalan"
          ],
          "ekstra_raw": "Persinas ASAD, Sepakbola/Futsal, Menggambar-Mewarnai, Azan-Iqomah, Masak-memasak, Jalan-jalan",
          "output_evaluasi": "Setoran, Praktik & Observasi"
        },
        {
          "bulan_no": 5,
          "bulan": "November",
          "semester": "Semester 1",
          "mode_kbm": "Normal",
          "bobot_efektif": 1.0,
          "status_ekstra": "Aktif (Normal)",
          "catatan_penyesuaian": "Akselerasi penuntasan target Sm 1",
          "kelompok_1_bta": "Akselerasi penuntasan target Juz Sm 1",
          "kelompok_1_hafalan": "Penuntasan target hafalan Sm 1",
          "kelompok_2": "Pendalaman makna QH, keilmuan & kemandirian",
          "ekstra_aktif": [
            "Persinas ASAD",
            "Sepakbola/Futsal",
            "Menggambar-Mewarnai",
            "Azan-Iqomah",
            "Masak-memasak",
            "Jalan-jalan"
          ],
          "ekstra_raw": "Persinas ASAD, Sepakbola/Futsal, Menggambar-Mewarnai, Azan-Iqomah, Masak-memasak, Jalan-jalan",
          "output_evaluasi": "Setoran, Praktik & Observasi"
        },
        {
          "bulan_no": 6,
          "bulan": "Desember",
          "semester": "Semester 1",
          "mode_kbm": "Evaluasi Akhir Sm 1",
          "bobot_efektif": 0.85,
          "status_ekstra": "Aktif (Normal)",
          "catatan_penyesuaian": "Ujian/tasmi akhir semester + libur",
          "kelompok_1_bta": "Evaluasi BTA akhir Sm 1",
          "kelompok_1_hafalan": "Tasmi' / Ujian hafalan Sm 1",
          "kelompok_2": "Evaluasi tertulis/lisan & praktik Sm 1",
          "ekstra_aktif": [
            "Persinas ASAD",
            "Sepakbola/Futsal",
            "Menggambar-Mewarnai",
            "Azan-Iqomah",
            "Masak-memasak",
            "Jalan-jalan"
          ],
          "ekstra_raw": "Persinas ASAD, Sepakbola/Futsal, Menggambar-Mewarnai, Azan-Iqomah, Masak-memasak, Jalan-jalan",
          "output_evaluasi": "Ujian / Tasmi' & Rapor"
        },
        {
          "bulan_no": 7,
          "bulan": "Januari",
          "semester": "Semester 2",
          "mode_kbm": "Normal / Pra-Ramadan",
          "bobot_efektif": 0.95,
          "status_ekstra": "Aktif (Normal)",
          "catatan_penyesuaian": "Masuk Sm 2, pemanasan & murajaah",
          "kelompok_1_bta": "Masuk Sm 2: target Juz lanjutan",
          "kelompok_1_hafalan": "Target hafalan surat, doa & dalil Sm 2",
          "kelompok_2": "Makna QH Sm 2, Tajwid, Pegon & kefahaman",
          "ekstra_aktif": [
            "Persinas ASAD",
            "Sepakbola/Futsal",
            "Menggambar-Mewarnai",
            "Azan-Iqomah",
            "Masak-memasak",
            "Jalan-jalan"
          ],
          "ekstra_raw": "Persinas ASAD, Sepakbola/Futsal, Menggambar-Mewarnai, Azan-Iqomah, Masak-memasak, Jalan-jalan",
          "output_evaluasi": "Setoran, Praktik & Observasi"
        },
        {
          "bulan_no": 8,
          "bulan": "Februari",
          "semester": "Semester 2",
          "mode_kbm": "Ramadan (Perkiraan)",
          "bobot_efektif": 0.75,
          "status_ekstra": "Ditiadakan / Ringan",
          "catatan_penyesuaian": "Kurangi ekstra fisik; fokus tadarus & hafalan",
          "kelompok_1_bta": "Mode Ramadan: tadarus intensif & ringan",
          "kelompok_1_hafalan": "Mode Ramadan: muraja'ah hafalan",
          "kelompok_2": "Mode Ramadan: fiqih puasa, adab & ibadah ringan",
          "ekstra_aktif": [],
          "ekstra_raw": "Ditiadakan / Kegiatan Ringan (Mode Ramadan & Syawal)",
          "output_evaluasi": "Muraja'ah & Kehadiran"
        },
        {
          "bulan_no": 9,
          "bulan": "Maret",
          "semester": "Semester 2",
          "mode_kbm": "Idul Fitri & Syawal",
          "bobot_efektif": 0.55,
          "status_ekstra": "Ditiadakan / Ringan",
          "catatan_penyesuaian": "Jeda libur Lebaran; murajaah & halalbihalal",
          "kelompok_1_bta": "Mode Syawal: muraja'ah bacaan Al-Qur'an",
          "kelompok_1_hafalan": "Mode Syawal: pengulangan hafalan Sm 1–2",
          "kelompok_2": "Mode Syawal: akhlaq sosial & silaturahmi",
          "ekstra_aktif": [],
          "ekstra_raw": "Ditiadakan / Kegiatan Ringan (Mode Ramadan & Syawal)",
          "output_evaluasi": "Muraja'ah & Kehadiran"
        },
        {
          "bulan_no": 10,
          "bulan": "April",
          "semester": "Semester 2",
          "mode_kbm": "Normal",
          "bobot_efektif": 1.0,
          "status_ekstra": "Aktif (Normal)",
          "catatan_penyesuaian": "Recovery target Kelompok 1 & 2",
          "kelompok_1_bta": "Recovery target BTA Sm 2",
          "kelompok_1_hafalan": "Akselerasi setoran hafalan Sm 2",
          "kelompok_2": "Lanjutan makna QH, praktik ibadah & kemandirian",
          "ekstra_aktif": [
            "Persinas ASAD",
            "Sepakbola/Futsal",
            "Menggambar-Mewarnai",
            "Azan-Iqomah",
            "Masak-memasak",
            "Jalan-jalan"
          ],
          "ekstra_raw": "Persinas ASAD, Sepakbola/Futsal, Menggambar-Mewarnai, Azan-Iqomah, Masak-memasak, Jalan-jalan",
          "output_evaluasi": "Setoran, Praktik & Observasi"
        },
        {
          "bulan_no": 11,
          "bulan": "Mei",
          "semester": "Semester 2",
          "mode_kbm": "Normal",
          "bobot_efektif": 0.95,
          "status_ekstra": "Aktif (Normal)",
          "catatan_penyesuaian": "Pemantapan praktik & persiapan akhir",
          "kelompok_1_bta": "Pemantapan kelancaran & tajwid praktis",
          "kelompok_1_hafalan": "Pemantapan seluruh hafalan & dalil",
          "kelompok_2": "Pemantapan seluruh materi Kelompok 2",
          "ekstra_aktif": [
            "Persinas ASAD",
            "Sepakbola/Futsal",
            "Menggambar-Mewarnai",
            "Azan-Iqomah",
            "Masak-memasak",
            "Jalan-jalan"
          ],
          "ekstra_raw": "Persinas ASAD, Sepakbola/Futsal, Menggambar-Mewarnai, Azan-Iqomah, Masak-memasak, Jalan-jalan",
          "output_evaluasi": "Setoran, Praktik & Observasi"
        },
        {
          "bulan_no": 12,
          "bulan": "Juni",
          "semester": "Semester 2",
          "mode_kbm": "Evaluasi Akhir Tahun",
          "bobot_efektif": 0.85,
          "status_ekstra": "Aktif (Normal)",
          "catatan_penyesuaian": "Ujian kenaikan jenjang/portofolio & penutupan",
          "kelompok_1_bta": "Evaluasi BTA akhir tahun",
          "kelompok_1_hafalan": "Tasmi' / Ujian hafalan akhir tahun",
          "kelompok_2": "Evaluasi akhir tahun & portofolio",
          "ekstra_aktif": [
            "Persinas ASAD",
            "Sepakbola/Futsal",
            "Menggambar-Mewarnai",
            "Azan-Iqomah",
            "Masak-memasak",
            "Jalan-jalan"
          ],
          "ekstra_raw": "Persinas ASAD, Sepakbola/Futsal, Menggambar-Mewarnai, Azan-Iqomah, Masak-memasak, Jalan-jalan",
          "output_evaluasi": "Ujian / Tasmi' & Rapor"
        }
      ]
    },
    "remaja": {
      "key": "remaja",
      "label": "Remaja (SMA ke Atas)",
      "meta": {
        "Jenjang": "Remaja (SMA ke Atas)",
        "Frekuensi Kelompok 1": "BTA: 3×/minggu (8 JP/pekan) | Hafalan Al-Qur'an: min. 1x/pekan | Hafalan Doa & Dalil: min. 1x/pekan",
        "Frekuensi Kelompok 2": "Tajwid, Menulis Pegon, Makna Al-Qur'an, Makna Al-Hadits, Keilmuan & Kefahaman, Praktik Ibadah, Tatakrama & Kemandirian (min. 1x/pekan)",
        "Kelompok Ekstra": "Persinas ASAD, Sepakbola/Futsal, Menggambar-Mewarnai, Azan-Iqomah, Masak-memasak, Jalan-jalan (Ditiadakan/Ringan saat Februari & Maret)",
        "Sumber Data": "Silabus Remaja.docx (tanpa 29 Karakter)"
      },
      "rata_rata_bobot": 0.9042,
      "silabus_12_bulan": [
        {
          "bulan_no": 1,
          "bulan": "Juli",
          "semester": "Semester 1",
          "mode_kbm": "Normal",
          "bobot_efektif": 1.0,
          "status_ekstra": "Aktif (Normal)",
          "catatan_penyesuaian": "Awal tahun ajaran, pemetaan BTA & hafalan",
          "kelompok_1_bta": "Menderes harian (R1: Juz 7–8 | R2: Juz 10–11 | R3: Juz 13–14)",
          "kelompok_1_hafalan": "R1: Al-Mulk | R2: Al-Mu'minun 1–11 | R3: Menderes Qur'an + Dalil",
          "kelompok_2": "Makna QH awal (R1: Janaiz | R2: Ahkam | R3: Manasik), aqidah & 6 thobiat luhur",
          "ekstra_aktif": [
            "Persinas ASAD",
            "Sepakbola/Futsal",
            "Menggambar-Mewarnai",
            "Azan-Iqomah",
            "Masak-memasak",
            "Jalan-jalan"
          ],
          "ekstra_raw": "Persinas ASAD, Sepakbola/Futsal, Menggambar-Mewarnai, Azan-Iqomah, Masak-memasak, Jalan-jalan",
          "output_evaluasi": "Setoran, Praktik & Observasi"
        },
        {
          "bulan_no": 2,
          "bulan": "Agustus",
          "semester": "Semester 1",
          "mode_kbm": "Normal",
          "bobot_efektif": 1.0,
          "status_ekstra": "Aktif (Normal)",
          "catatan_penyesuaian": "Penguatan Kelompok 1, 2 & Ekstra",
          "kelompok_1_bta": "Menderes harian & koreksi bacaan",
          "kelompok_1_hafalan": "Lanjutan setoran surat & dalil 6 Thobiat Luhur / 5 bab",
          "kelompok_2": "Keilmuan: Qur'an-Hadits-Jamaah, manqul, musnad, muttashil & adab",
          "ekstra_aktif": [
            "Persinas ASAD",
            "Sepakbola/Futsal",
            "Menggambar-Mewarnai",
            "Azan-Iqomah",
            "Masak-memasak",
            "Jalan-jalan"
          ],
          "ekstra_raw": "Persinas ASAD, Sepakbola/Futsal, Menggambar-Mewarnai, Azan-Iqomah, Masak-memasak, Jalan-jalan",
          "output_evaluasi": "Setoran, Praktik & Observasi"
        },
        {
          "bulan_no": 3,
          "bulan": "September",
          "semester": "Semester 1",
          "mode_kbm": "Normal",
          "bobot_efektif": 1.0,
          "status_ekstra": "Aktif (Normal)",
          "catatan_penyesuaian": "Pendalaman Kelompok 2",
          "kelompok_1_bta": "Menderes lanjutan & tajwid praktis",
          "kelompok_1_hafalan": "Penguatan hafalan berpasangan & setoran dalil",
          "kelompok_2": "Thaharah, sholat sunnah, mandi junub, haid/mani/madzi/wadhi & praktik",
          "ekstra_aktif": [
            "Persinas ASAD",
            "Sepakbola/Futsal",
            "Menggambar-Mewarnai",
            "Azan-Iqomah",
            "Masak-memasak",
            "Jalan-jalan"
          ],
          "ekstra_raw": "Persinas ASAD, Sepakbola/Futsal, Menggambar-Mewarnai, Azan-Iqomah, Masak-memasak, Jalan-jalan",
          "output_evaluasi": "Setoran, Praktik & Observasi"
        },
        {
          "bulan_no": 4,
          "bulan": "Oktober",
          "semester": "Semester 1",
          "mode_kbm": "Evaluasi Tengah Sm 1",
          "bobot_efektif": 0.95,
          "status_ekstra": "Aktif (Normal)",
          "catatan_penyesuaian": "Review hafalan & praktik ibadah",
          "kelompok_1_bta": "Review kelancaran bacaan tengah Sm 1",
          "kelompok_1_hafalan": "Review hafalan tengah Sm 1",
          "kelompok_2": "Review makna QH, kefahaman agama & kemandirian rumah",
          "ekstra_aktif": [
            "Persinas ASAD",
            "Sepakbola/Futsal",
            "Menggambar-Mewarnai",
            "Azan-Iqomah",
            "Masak-memasak",
            "Jalan-jalan"
          ],
          "ekstra_raw": "Persinas ASAD, Sepakbola/Futsal, Menggambar-Mewarnai, Azan-Iqomah, Masak-memasak, Jalan-jalan",
          "output_evaluasi": "Setoran, Praktik & Observasi"
        },
        {
          "bulan_no": 5,
          "bulan": "November",
          "semester": "Semester 1",
          "mode_kbm": "Normal",
          "bobot_efektif": 1.0,
          "status_ekstra": "Aktif (Normal)",
          "catatan_penyesuaian": "Akselerasi penuntasan target Sm 1",
          "kelompok_1_bta": "Akselerasi penuntasan target Sm 1",
          "kelompok_1_hafalan": "Penuntasan target hafalan Sm 1",
          "kelompok_2": "Puasa, aurat, mahram, keterampilan rumah/kendaraan/bumbon & ORAS",
          "ekstra_aktif": [
            "Persinas ASAD",
            "Sepakbola/Futsal",
            "Menggambar-Mewarnai",
            "Azan-Iqomah",
            "Masak-memasak",
            "Jalan-jalan"
          ],
          "ekstra_raw": "Persinas ASAD, Sepakbola/Futsal, Menggambar-Mewarnai, Azan-Iqomah, Masak-memasak, Jalan-jalan",
          "output_evaluasi": "Setoran, Praktik & Observasi"
        },
        {
          "bulan_no": 6,
          "bulan": "Desember",
          "semester": "Semester 1",
          "mode_kbm": "Evaluasi Akhir Sm 1",
          "bobot_efektif": 0.85,
          "status_ekstra": "Aktif (Normal)",
          "catatan_penyesuaian": "Ujian/tasmi akhir semester + libur",
          "kelompok_1_bta": "Evaluasi BTA akhir Sm 1",
          "kelompok_1_hafalan": "Tasmi' / Asesmen hafalan Sm 1",
          "kelompok_2": "Asesmen akhir Sm 1 & refleksi",
          "ekstra_aktif": [
            "Persinas ASAD",
            "Sepakbola/Futsal",
            "Menggambar-Mewarnai",
            "Azan-Iqomah",
            "Masak-memasak",
            "Jalan-jalan"
          ],
          "ekstra_raw": "Persinas ASAD, Sepakbola/Futsal, Menggambar-Mewarnai, Azan-Iqomah, Masak-memasak, Jalan-jalan",
          "output_evaluasi": "Ujian / Tasmi' & Rapor"
        },
        {
          "bulan_no": 7,
          "bulan": "Januari",
          "semester": "Semester 2",
          "mode_kbm": "Normal / Pra-Ramadan",
          "bobot_efektif": 0.95,
          "status_ekstra": "Aktif (Normal)",
          "catatan_penyesuaian": "Masuk Sm 2, pemanasan & murajaah",
          "kelompok_1_bta": "Masuk Sm 2 (R1: Juz 8–9 | R2: Juz 11–12 | R3: Juz 14–15)",
          "kelompok_1_hafalan": "R1: Al-Baqarah 1–4 & 4 Tali | R2: Al-Kahfi 1–10 | R3: Dalil Jamaah",
          "kelompok_2": "Makna QH Sm 2 (R1: Imaroh | R2: Jihad | R3: Shoum), kefahaman Jamaah",
          "ekstra_aktif": [
            "Persinas ASAD",
            "Sepakbola/Futsal",
            "Menggambar-Mewarnai",
            "Azan-Iqomah",
            "Masak-memasak",
            "Jalan-jalan"
          ],
          "ekstra_raw": "Persinas ASAD, Sepakbola/Futsal, Menggambar-Mewarnai, Azan-Iqomah, Masak-memasak, Jalan-jalan",
          "output_evaluasi": "Setoran, Praktik & Observasi"
        },
        {
          "bulan_no": 8,
          "bulan": "Februari",
          "semester": "Semester 2",
          "mode_kbm": "Ramadan (Perkiraan)",
          "bobot_efektif": 0.75,
          "status_ekstra": "Ditiadakan / Ringan",
          "catatan_penyesuaian": "Kurangi ekstra fisik; fokus tadarus & hafalan",
          "kelompok_1_bta": "Mode Ramadan: tadarus Al-Qur'an & setoran ringan",
          "kelompok_1_hafalan": "Mode Ramadan: muraja'ah hafalan & doa",
          "kelompok_2": "Mode Ramadan: fiqih puasa, doa hafalan & ibadah ringan",
          "ekstra_aktif": [],
          "ekstra_raw": "Ditiadakan / Kegiatan Ringan (Mode Ramadan & Syawal)",
          "output_evaluasi": "Muraja'ah & Kehadiran"
        },
        {
          "bulan_no": 9,
          "bulan": "Maret",
          "semester": "Semester 2",
          "mode_kbm": "Idul Fitri & Syawal",
          "bobot_efektif": 0.55,
          "status_ekstra": "Ditiadakan / Ringan",
          "catatan_penyesuaian": "Jeda libur Lebaran; murajaah & halalbihalal",
          "kelompok_1_bta": "Mode Syawal: muraja'ah bacaan",
          "kelompok_1_hafalan": "Mode Syawal: pengulangan hafalan & dalil",
          "kelompok_2": "Mode Syawal: adab tamu, tetangga, kerabat & husnudzon",
          "ekstra_aktif": [],
          "ekstra_raw": "Ditiadakan / Kegiatan Ringan (Mode Ramadan & Syawal)",
          "output_evaluasi": "Muraja'ah & Kehadiran"
        },
        {
          "bulan_no": 10,
          "bulan": "April",
          "semester": "Semester 2",
          "mode_kbm": "Normal",
          "bobot_efektif": 1.0,
          "status_ekstra": "Aktif (Normal)",
          "catatan_penyesuaian": "Recovery target Kelompok 1 & 2",
          "kelompok_1_bta": "Recovery target BTA Sm 2",
          "kelompok_1_hafalan": "Akselerasi setoran Sm 2",
          "kelompok_2": "Kemandirian dokumen, gadget produktif & keterampilan usaha",
          "ekstra_aktif": [
            "Persinas ASAD",
            "Sepakbola/Futsal",
            "Menggambar-Mewarnai",
            "Azan-Iqomah",
            "Masak-memasak",
            "Jalan-jalan"
          ],
          "ekstra_raw": "Persinas ASAD, Sepakbola/Futsal, Menggambar-Mewarnai, Azan-Iqomah, Masak-memasak, Jalan-jalan",
          "output_evaluasi": "Setoran, Praktik & Observasi"
        },
        {
          "bulan_no": 11,
          "bulan": "Mei",
          "semester": "Semester 2",
          "mode_kbm": "Normal",
          "bobot_efektif": 0.95,
          "status_ekstra": "Aktif (Normal)",
          "catatan_penyesuaian": "Pemantapan praktik & persiapan akhir",
          "kelompok_1_bta": "Pemantapan kelancaran bacaan",
          "kelompok_1_hafalan": "Pemantapan seluruh hafalan & dalil",
          "kelompok_2": "Penguatan akhlaq sosial, program kerja Jamaah & praktik",
          "ekstra_aktif": [
            "Persinas ASAD",
            "Sepakbola/Futsal",
            "Menggambar-Mewarnai",
            "Azan-Iqomah",
            "Masak-memasak",
            "Jalan-jalan"
          ],
          "ekstra_raw": "Persinas ASAD, Sepakbola/Futsal, Menggambar-Mewarnai, Azan-Iqomah, Masak-memasak, Jalan-jalan",
          "output_evaluasi": "Setoran, Praktik & Observasi"
        },
        {
          "bulan_no": 12,
          "bulan": "Juni",
          "semester": "Semester 2",
          "mode_kbm": "Evaluasi Akhir Tahun",
          "bobot_efektif": 0.85,
          "status_ekstra": "Aktif (Normal)",
          "catatan_penyesuaian": "Ujian kenaikan jenjang/portofolio & penutupan",
          "kelompok_1_bta": "Evaluasi BTA akhir tahun",
          "kelompok_1_hafalan": "Tasmi' / Evaluasi akhir tahun",
          "kelompok_2": "Evaluasi akhir tahun & rekomendasi",
          "ekstra_aktif": [
            "Persinas ASAD",
            "Sepakbola/Futsal",
            "Menggambar-Mewarnai",
            "Azan-Iqomah",
            "Masak-memasak",
            "Jalan-jalan"
          ],
          "ekstra_raw": "Persinas ASAD, Sepakbola/Futsal, Menggambar-Mewarnai, Azan-Iqomah, Masak-memasak, Jalan-jalan",
          "output_evaluasi": "Ujian / Tasmi' & Rapor"
        }
      ]
    },
    "pranikah": {
      "key": "pranikah",
      "label": "Pranikah (Usia Kerja & Siap Nikah)",
      "meta": {
        "Jenjang": "Pranikah (Usia Kerja & Siap Nikah)",
        "Frekuensi Kelompok 1": "BTA: 3×/minggu (8 JP/pekan) | Hafalan Al-Qur'an: min. 1x/pekan | Hafalan Doa & Dalil: min. 1x/pekan",
        "Frekuensi Kelompok 2": "Tajwid, Menulis Pegon, Makna Al-Qur'an, Makna Al-Hadits, Keilmuan & Kefahaman, Praktik Ibadah, Tatakrama & Kemandirian (min. 1x/pekan)",
        "Kelompok Ekstra": "Persinas ASAD, Sepakbola/Futsal, Menggambar-Mewarnai, Azan-Iqomah, Masak-memasak, Jalan-jalan (Ditiadakan/Ringan saat Februari & Maret)",
        "Sumber Data": "(draft) Silabus GGB Kurikulum - Pra Nikah.docx (tanpa 29 Karakter)"
      },
      "rata_rata_bobot": 0.9042,
      "silabus_12_bulan": [
        {
          "bulan_no": 1,
          "bulan": "Juli",
          "semester": "Semester 1",
          "mode_kbm": "Normal",
          "bobot_efektif": 1.0,
          "status_ekstra": "Aktif (Normal)",
          "catatan_penyesuaian": "Awal tahun ajaran, pemetaan BTA & hafalan",
          "kelompok_1_bta": "Menderes (PN1: Juz 19–20 | PN2: Juz 23–24 | PN3: Juz 27–28 | PN4: Juz 1–2)",
          "kelompok_1_hafalan": "PN1: An-Nas–Quraisy | PN2: Al-Bayyinah–Al-Lail | PN3: Al-A'la–Al-Insyiqaq | PN4: At-Takwir–'Abasa",
          "kelompok_2": "Makna QH (PN1: Juz 1–2 & Manasikil Haji | PN2: Juz 4–5 & Kanzil Umal | PN3: Ibnu Majah 1 | PN4: Ibnu Majah 3)",
          "ekstra_aktif": [
            "Persinas ASAD",
            "Sepakbola/Futsal",
            "Menggambar-Mewarnai",
            "Azan-Iqomah",
            "Masak-memasak",
            "Jalan-jalan"
          ],
          "ekstra_raw": "Persinas ASAD, Sepakbola/Futsal, Menggambar-Mewarnai, Azan-Iqomah, Masak-memasak, Jalan-jalan",
          "output_evaluasi": "Setoran, Praktik & Observasi"
        },
        {
          "bulan_no": 2,
          "bulan": "Agustus",
          "semester": "Semester 1",
          "mode_kbm": "Normal",
          "bobot_efektif": 1.0,
          "status_ekstra": "Aktif (Normal)",
          "catatan_penyesuaian": "Penguatan Kelompok 1, 2 & Ekstra",
          "kelompok_1_bta": "Menderes Al-Qur'an lanjutan (1 JP/pekan)",
          "kelompok_1_hafalan": "Setoran hafalan & muraja'ah (2 JP/pekan)",
          "kelompok_2": "Keilmuan: aqidah, rukun iman-Islam-ihsan, QH-Jamaah, manqul-musnad-muttashil",
          "ekstra_aktif": [
            "Persinas ASAD",
            "Sepakbola/Futsal",
            "Menggambar-Mewarnai",
            "Azan-Iqomah",
            "Masak-memasak",
            "Jalan-jalan"
          ],
          "ekstra_raw": "Persinas ASAD, Sepakbola/Futsal, Menggambar-Mewarnai, Azan-Iqomah, Masak-memasak, Jalan-jalan",
          "output_evaluasi": "Setoran, Praktik & Observasi"
        },
        {
          "bulan_no": 3,
          "bulan": "September",
          "semester": "Semester 1",
          "mode_kbm": "Normal",
          "bobot_efektif": 1.0,
          "status_ekstra": "Aktif (Normal)",
          "catatan_penyesuaian": "Pendalaman Kelompok 2",
          "kelompok_1_bta": "Menderes Al-Qur'an lanjutan & perbaikan fashohah",
          "kelompok_1_hafalan": "Lanjutan hafalan & doa/dalil nikah",
          "kelompok_2": "Kefahaman: surga-neraka, 7 transaksi haram, hukum nikah-talaq-rujuk & praktik sholat hajat/istikhoroh",
          "ekstra_aktif": [
            "Persinas ASAD",
            "Sepakbola/Futsal",
            "Menggambar-Mewarnai",
            "Azan-Iqomah",
            "Masak-memasak",
            "Jalan-jalan"
          ],
          "ekstra_raw": "Persinas ASAD, Sepakbola/Futsal, Menggambar-Mewarnai, Azan-Iqomah, Masak-memasak, Jalan-jalan",
          "output_evaluasi": "Setoran, Praktik & Observasi"
        },
        {
          "bulan_no": 4,
          "bulan": "Oktober",
          "semester": "Semester 1",
          "mode_kbm": "Evaluasi Tengah Sm 1",
          "bobot_efektif": 0.95,
          "status_ekstra": "Aktif (Normal)",
          "catatan_penyesuaian": "Review hafalan & praktik ibadah",
          "kelompok_1_bta": "Review kelancaran bacaan tengah Sm 1",
          "kelompok_1_hafalan": "Review hafalan tengah Sm 1",
          "kelompok_2": "Akhlaq pribadi, keluarga, Ulil Amri, adab ortu/guru/muballigh & kemandirian",
          "ekstra_aktif": [
            "Persinas ASAD",
            "Sepakbola/Futsal",
            "Menggambar-Mewarnai",
            "Azan-Iqomah",
            "Masak-memasak",
            "Jalan-jalan"
          ],
          "ekstra_raw": "Persinas ASAD, Sepakbola/Futsal, Menggambar-Mewarnai, Azan-Iqomah, Masak-memasak, Jalan-jalan",
          "output_evaluasi": "Setoran, Praktik & Observasi"
        },
        {
          "bulan_no": 5,
          "bulan": "November",
          "semester": "Semester 1",
          "mode_kbm": "Normal",
          "bobot_efektif": 1.0,
          "status_ekstra": "Aktif (Normal)",
          "catatan_penyesuaian": "Akselerasi penuntasan target Sm 1",
          "kelompok_1_bta": "Akselerasi penuntasan target Juz Sm 1",
          "kelompok_1_hafalan": "Penuntasan target hafalan Sm 1",
          "kelompok_2": "Keterampilan generus putra-putri, Nasehat 5 unsur & praktik ibadah",
          "ekstra_aktif": [
            "Persinas ASAD",
            "Sepakbola/Futsal",
            "Menggambar-Mewarnai",
            "Azan-Iqomah",
            "Masak-memasak",
            "Jalan-jalan"
          ],
          "ekstra_raw": "Persinas ASAD, Sepakbola/Futsal, Menggambar-Mewarnai, Azan-Iqomah, Masak-memasak, Jalan-jalan",
          "output_evaluasi": "Setoran, Praktik & Observasi"
        },
        {
          "bulan_no": 6,
          "bulan": "Desember",
          "semester": "Semester 1",
          "mode_kbm": "Evaluasi Akhir Sm 1",
          "bobot_efektif": 0.85,
          "status_ekstra": "Aktif (Normal)",
          "catatan_penyesuaian": "Ujian/tasmi akhir semester + libur",
          "kelompok_1_bta": "Evaluasi BTA akhir Sm 1",
          "kelompok_1_hafalan": "Tasmi' / Evaluasi hafalan Sm 1",
          "kelompok_2": "Evaluasi akhir Sm 1",
          "ekstra_aktif": [
            "Persinas ASAD",
            "Sepakbola/Futsal",
            "Menggambar-Mewarnai",
            "Azan-Iqomah",
            "Masak-memasak",
            "Jalan-jalan"
          ],
          "ekstra_raw": "Persinas ASAD, Sepakbola/Futsal, Menggambar-Mewarnai, Azan-Iqomah, Masak-memasak, Jalan-jalan",
          "output_evaluasi": "Ujian / Tasmi' & Rapor"
        },
        {
          "bulan_no": 7,
          "bulan": "Januari",
          "semester": "Semester 2",
          "mode_kbm": "Normal / Pra-Ramadan",
          "bobot_efektif": 0.95,
          "status_ekstra": "Aktif (Normal)",
          "catatan_penyesuaian": "Masuk Sm 2, pemanasan & murajaah",
          "kelompok_1_bta": "Sm 2 (PN1: Juz 21–22 | PN2: Juz 25–26 | PN3: Juz 29–30 | PN4: Juz 3–4)",
          "kelompok_1_hafalan": "PN1: Al-Fil–Az-Zalzalah | PN2: Asy-Syams–Al-Gasyiyah | PN3: Al-Tatfif–Al-Infitar | PN4: An-Nazi'at–An-Naba'",
          "kelompok_2": "Makna QH Sm 2 (PN1: Juz 2–3 & K. Nikah | PN2: Juz 5–6 & Faroidh | PN3: Ibnu Majah 2 | PN4: Ibnu Majah 4)",
          "ekstra_aktif": [
            "Persinas ASAD",
            "Sepakbola/Futsal",
            "Menggambar-Mewarnai",
            "Azan-Iqomah",
            "Masak-memasak",
            "Jalan-jalan"
          ],
          "ekstra_raw": "Persinas ASAD, Sepakbola/Futsal, Menggambar-Mewarnai, Azan-Iqomah, Masak-memasak, Jalan-jalan",
          "output_evaluasi": "Setoran, Praktik & Observasi"
        },
        {
          "bulan_no": 8,
          "bulan": "Februari",
          "semester": "Semester 2",
          "mode_kbm": "Ramadan (Perkiraan)",
          "bobot_efektif": 0.75,
          "status_ekstra": "Ditiadakan / Ringan",
          "catatan_penyesuaian": "Kurangi ekstra fisik; fokus tadarus & hafalan",
          "kelompok_1_bta": "Mode Ramadan: tadarus Al-Qur'an ringan",
          "kelompok_1_hafalan": "Mode Ramadan: muraja'ah hafalan",
          "kelompok_2": "Mode Ramadan: mandi junub, haid, sholat sunnah, puasa Ramadan & sunnah",
          "ekstra_aktif": [],
          "ekstra_raw": "Ditiadakan / Kegiatan Ringan (Mode Ramadan & Syawal)",
          "output_evaluasi": "Muraja'ah & Kehadiran"
        },
        {
          "bulan_no": 9,
          "bulan": "Maret",
          "semester": "Semester 2",
          "mode_kbm": "Idul Fitri & Syawal",
          "bobot_efektif": 0.55,
          "status_ekstra": "Ditiadakan / Ringan",
          "catatan_penyesuaian": "Jeda libur Lebaran; murajaah & halalbihalal",
          "kelompok_1_bta": "Mode Syawal: muraja'ah bacaan",
          "kelompok_1_hafalan": "Mode Syawal: pengulangan hafalan",
          "kelompok_2": "Mode Syawal: hukum mahram, aurat, adab rumah tangga & bermasyarakat",
          "ekstra_aktif": [],
          "ekstra_raw": "Ditiadakan / Kegiatan Ringan (Mode Ramadan & Syawal)",
          "output_evaluasi": "Muraja'ah & Kehadiran"
        },
        {
          "bulan_no": 10,
          "bulan": "April",
          "semester": "Semester 2",
          "mode_kbm": "Normal",
          "bobot_efektif": 1.0,
          "status_ekstra": "Aktif (Normal)",
          "catatan_penyesuaian": "Recovery target Kelompok 1 & 2",
          "kelompok_1_bta": "Recovery target BTA Sm 2",
          "kelompok_1_hafalan": "Akselerasi setoran hafalan Sm 2",
          "kelompok_2": "Kewajiban suami-istri, mendidik anak & praktik memilih calon / menikah sesama Jamaah",
          "ekstra_aktif": [
            "Persinas ASAD",
            "Sepakbola/Futsal",
            "Menggambar-Mewarnai",
            "Azan-Iqomah",
            "Masak-memasak",
            "Jalan-jalan"
          ],
          "ekstra_raw": "Persinas ASAD, Sepakbola/Futsal, Menggambar-Mewarnai, Azan-Iqomah, Masak-memasak, Jalan-jalan",
          "output_evaluasi": "Setoran, Praktik & Observasi"
        },
        {
          "bulan_no": 11,
          "bulan": "Mei",
          "semester": "Semester 2",
          "mode_kbm": "Normal",
          "bobot_efektif": 0.95,
          "status_ekstra": "Aktif (Normal)",
          "catatan_penyesuaian": "Pemantapan praktik & persiapan akhir",
          "kelompok_1_bta": "Pemantapan bacaan Al-Qur'an",
          "kelompok_1_hafalan": "Pemantapan seluruh hafalan",
          "kelompok_2": "Pemantapan akhlaq lingkungan kerja, masyarakat & kemandirian",
          "ekstra_aktif": [
            "Persinas ASAD",
            "Sepakbola/Futsal",
            "Menggambar-Mewarnai",
            "Azan-Iqomah",
            "Masak-memasak",
            "Jalan-jalan"
          ],
          "ekstra_raw": "Persinas ASAD, Sepakbola/Futsal, Menggambar-Mewarnai, Azan-Iqomah, Masak-memasak, Jalan-jalan",
          "output_evaluasi": "Setoran, Praktik & Observasi"
        },
        {
          "bulan_no": 12,
          "bulan": "Juni",
          "semester": "Semester 2",
          "mode_kbm": "Evaluasi Akhir Tahun",
          "bobot_efektif": 0.85,
          "status_ekstra": "Aktif (Normal)",
          "catatan_penyesuaian": "Ujian kenaikan jenjang/portofolio & penutupan",
          "kelompok_1_bta": "Evaluasi BTA akhir tahun",
          "kelompok_1_hafalan": "Tasmi' / Evaluasi akhir tahun",
          "kelompok_2": "Evaluasi akhir tahun & kesiapan berumah tangga",
          "ekstra_aktif": [
            "Persinas ASAD",
            "Sepakbola/Futsal",
            "Menggambar-Mewarnai",
            "Azan-Iqomah",
            "Masak-memasak",
            "Jalan-jalan"
          ],
          "ekstra_raw": "Persinas ASAD, Sepakbola/Futsal, Menggambar-Mewarnai, Azan-Iqomah, Masak-memasak, Jalan-jalan",
          "output_evaluasi": "Ujian / Tasmi' & Rapor"
        }
      ]
    }
  },
  "pemetaan_kelas_ringkas": {
    "PAUD": [
      {
        "bulan": "Bulan 1",
        "pokok_materi": "A. ALIM-FAQIH ALIM Baca Al-Qur'an Huruf Alif s.d Tsa' Huruf Jim s.d Kho' Huruf Dal dan Dzal Huruf Ro' dan Zain Hafalan Al-Qur'an Al-Fatihah Keilmuan Dasar-dasar Aqidah"
      },
      {
        "bulan": "Bulan 2",
        "pokok_materi": "A. ALIM-FAQIH ALIM Baca Al-Qur'an Huruf Sin dan Syin Huruf Shod dan Dlot Huruf Tho' dan Dho' Huruf 'Ain dan Ghoin Hafalan Al-Qur'an Al-Fatihah Keilmuan Dasar-dasar Aqidah"
      },
      {
        "bulan": "Bulan 3",
        "pokok_materi": "A. ALIM-FAQIH ALIM Baca Al-Qur'an Huruf Fa' dan Qof Huruf Kaf dan Lam Huruf Mim Huruf Nun Hafalan Al-Qur'an Al-Fatihah Keilmuan Dasar-dasar Aqidah"
      },
      {
        "bulan": "Bulan 4",
        "pokok_materi": "A. ALIM-FAQIH ALIM Baca Al-Qur'an Huruf Wawu Huruf Lam-Alif Huruf Hamzah Hafalan Al-Qur'an Q.S. An-Naas Keilmuan Rukun iman, rukun Islam dan Ihsan B. FAQIH"
      },
      {
        "bulan": "Bulan 5",
        "pokok_materi": "A. ALIM-FAQIH ALIM Baca Al-Qur'an Huruf Ya' Huruf Alif s.d. Ya' Huruf Alif s.d. Ya' Hafalan Al-Qur'an Q.S. An-Naas Keilmuan Rukun iman, rukun Islam dan Ihsan B. FAQIH"
      },
      {
        "bulan": "Bulan 6",
        "pokok_materi": "A. ALIM-FAQIH ALIM Baca Al-Qur'an Remidi dan Pengayaan Hafalan Al-Qur'an Q.S. Al-Falaq Keilmuan Rukun iman, rukun Islam dan Ihsan B. FAQIH Faham Jama'ah Mengetahui Qur'an Hadits Jamaah"
      },
      {
        "bulan": "Bulan 7",
        "pokok_materi": "A. ALIM-FAQIH ALIM Baca Al-Qur'an Mulai dari kombinasi Alif Fathah dan Ba' Fathah selanjutnya dikombinasi sesuai kebijakan guru Hafalan Al-Qur'an Q.S. Al-Ikhlash Keilmuan Pengertian Qur'an Hadist Jamaah B. FAQIH Faham Jama'ah Mengetahui dan hafal Lima Bab"
      },
      {
        "bulan": "Bulan 8",
        "pokok_materi": "A. ALIM-FAQIH ALIM Baca Al-Qur'an Mulai dari kombinasi Alif Fathah dan Ba' Fathah selanjutnya dikombinasi sesuai kebijakan guru Hafalan Al-Qur'an Q.S. Al-Ikhlash Keilmuan Pengertian Qur'an Hadist Jamaah B. FAQIH Faham Jama'ah Mengetahui dan hafal Lima Bab"
      },
      {
        "bulan": "Bulan 9",
        "pokok_materi": "A. ALIM-FAQIH ALIM Baca Al-Qur'an Mulai dari kombinasi Alif Fathah dan Ba' Fathah selanjutnya dikombinasi sesuai kebijakan guru Hafalan Al-Qur'an Q.S. Al-Lahab Keilmuan Pengertian Qur'an Hadist Jamaah B. FAQIH Faham Jama'ah Mengetahui dan hafal Empat Tali Keimanan"
      },
      {
        "bulan": "Bulan 10",
        "pokok_materi": "A. ALIM-FAQIH ALIM Baca Al-Qur'an Mulai dari kombinasi Alif Fathah dan Ba' Fathah selanjutnya dikombinasi sesuai kebijakan guru Hafalan Al-Qur'an Q.S. An-Nashr Keilmuan Thoharoh dan Sholat B. FAQIH Faham Jama'ah Mengetahui dan hafal Tri Sukses Generasi Penerus"
      },
      {
        "bulan": "Bulan 11",
        "pokok_materi": "A. ALIM-FAQIH ALIM Baca Al-Qur'an Mulai dari kombinasi Alif Fathah dan Ba' Fathah selanjutnya dikombinasi sesuai kebijakan guru Hafalan Al-Qur'an Q.S. An-Nashr Keilmuan Thoharoh dan Sholat B. FAQIH Faham Jama'ah Mengetahui dan hafal Enam Thobiat Luhur Jamaah"
      },
      {
        "bulan": "Bulan 12",
        "pokok_materi": "A. ALIM-FAQIH ALIM Baca Al-Qur'an Mulai dari kombinasi Alif Fathah dan Ba' Fathah selanjutnya dikombinasi sesuai kebijakan guru Hafalan Al-Qur'an Q.S. Al-Kafirun Keilmuan Thoharoh dan Sholat B. FAQIH Faham Jama'ah Mengetahui dan hafal Enam Thobiat Luhur Jamaah"
      }
    ],
    "Remaja_R1_R3": [
      {
        "kelas_semester": "Remaja 1 — S1",
        "bacaan_makna_hafalan": "Menderes Juz 7–8; Kitabu Janaiz hal. 1–78; QS. Al-Mulk; dalil 5 bab",
        "keilmuan_kefahaman": "Aqidah, rukun iman-Islam-ihsan, QH-Jamaah, manqul-musnad-muttashil, thaharah, sholat, puasa, mahram, aurat",
        "praktik_akhlaq_kemandirian_oras": "Puasa sunnah, 6 thobiat, ta'dhim, keterampilan rumah, Persinas/ORAS"
      },
      {
        "kelas_semester": "Remaja 1 — S2",
        "bacaan_makna_hafalan": "Menderes Juz 8–9; Kitabu Imaroh hal. 1–152; Al-Baqarah 1–4; dalil 4 Tali & Tri Sukses",
        "keilmuan_kefahaman": "Surga-neraka, QH-Jamaah, 4 syarat keberhasilan perjuangan",
        "praktik_akhlaq_kemandirian_oras": "Memuliakan tamu, pejabat, adab makan, gadget produktif, ORAS"
      },
      {
        "kelas_semester": "Remaja 2 — S1",
        "bacaan_makna_hafalan": "Menderes Juz 10–11; Kitabul Ahkam hal. 1–124; Al-Mu'minun 1–11; dalil 6 Thobiat 1",
        "keilmuan_kefahaman": "Aqidah, thaharah, sholat sunnah, puasa, prinsip kerja Jamaah (benar, kurup, janji)",
        "praktik_akhlaq_kemandirian_oras": "Menjauhi amarah/dengki, manajemen waktu, listrik/sepeda/bumbon, ORAS"
      },
      {
        "kelas_semester": "Remaja 2 — S2",
        "bacaan_makna_hafalan": "Menderes Juz 11–12; Kitabu Jihad hal. 1–63; Al-Mu'minun 115–118; Al-Kahfi 1–10",
        "keilmuan_kefahaman": "10 peramutan dalam Jamaah; program kerja Jamaah",
        "praktik_akhlaq_kemandirian_oras": "Ridho perintah ortu, dokumen mandiri (KTP/KK/SIM), jualan online, ORAS"
      },
      {
        "kelas_semester": "Remaja 3 — S1",
        "bacaan_makna_hafalan": "Menderes Juz 13–14; Manasik wal Jihad hal. 1–51; menderes hafalan Qur'an",
        "keilmuan_kefahaman": "Fondasi keilmuan, 7 fakta sahnya Jamaah, sejarah perintisan di Indonesia",
        "praktik_akhlaq_kemandirian_oras": "6 thobiat, jujur-syukur-sabar, adab sosial, keterampilan & ORAS"
      },
      {
        "kelas_semester": "Remaja 3 — S2",
        "bacaan_makna_hafalan": "Menderes Juz 14–15; Kitabu Shoum hal. 1–98; dalil wajib berjamaah 4",
        "keilmuan_kefahaman": "Materi 30 poin membedakan Jamaah dan bukan Jamaah",
        "praktik_akhlaq_kemandirian_oras": "Husnudzon, pemaaf, bakti ortu, perbaikan/dokumen/usaha, ORAS"
      }
    ],
    "Pranikah_PN1_PN4": [
      {
        "kelas_semester": "Pra Nikah 1 — S1",
        "kelompok_1_makna_qh": "BTA: Juz 19–20 | Makna: Juz 1–2 & K. Manasikil Haji (113) | Hafalan: An-Nas s.d. Quraisy",
        "keilmuan_kefahaman": "Aqidah, QH-Jamaah, 7 transaksi haram, hukum nikah-talaq-rujuk",
        "praktik_akhlaq_kemandirian_oras": "Sholat hajat/istikhoroh, adab ortu/Ulil Amri, kemandirian, Persinas/ORAS"
      },
      {
        "kelas_semester": "Pra Nikah 1 — S2",
        "kelompok_1_makna_qh": "BTA: Juz 21–22 | Makna: Juz 2–3 & K. Nikah | Hafalan: Al-Fil s.d. Az-Zalzalah",
        "keilmuan_kefahaman": "Mandi junub, puasa Ramadan/sunnah, mahram, aurat, kewajiban suami-istri & didik anak",
        "praktik_akhlaq_kemandirian_oras": "Adab rumah tangga, kerja & masyarakat, kemandirian, ORAS"
      },
      {
        "kelas_semester": "Pra Nikah 2 — S1",
        "kelompok_1_makna_qh": "BTA: Juz 23–24 | Makna: Juz 4–5 & Kanzil Umal (1–90) | Hafalan: Al-Bayyinah s.d. Al-Lail",
        "keilmuan_kefahaman": "Dasar keagamaan, thaharah, sholat, kefahaman agama",
        "praktik_akhlaq_kemandirian_oras": "Sholat hajat/istikhoroh, adab, keterampilan putra-putri, ORAS"
      },
      {
        "kelas_semester": "Pra Nikah 2 — S2",
        "kelompok_1_makna_qh": "BTA: Juz 25–26 | Makna: Juz 5–6, Kanzil Umal (90–116) & K. Faroidh | Hafalan: Asy-Syams s.d. Al-Gasyiyah",
        "keilmuan_kefahaman": "Puasa, mahram, aurat, kefahaman agama",
        "praktik_akhlaq_kemandirian_oras": "Adab berumah tangga & kerja, kemandirian, ORAS"
      },
      {
        "kelas_semester": "Pra Nikah 3 — S1",
        "kelompok_1_makna_qh": "BTA: Juz 27–28 | Makna: Sunan Ibnu Majah 1 | Hafalan: Al-A'la s.d. Al-Insyiqaq",
        "keilmuan_kefahaman": "Dasar keagamaan, kefahaman agama",
        "praktik_akhlaq_kemandirian_oras": "Praktik memilih calon & menikah sesama Jamaah, ORAS"
      },
      {
        "kelas_semester": "Pra Nikah 3 — S2",
        "kelompok_1_makna_qh": "BTA: Juz 29–30 | Makna: Sunan Ibnu Majah 2 | Hafalan: Al-Tatfif s.d. Al-Infitar",
        "keilmuan_kefahaman": "Puasa, mahram, aurat, kefahaman agama",
        "praktik_akhlaq_kemandirian_oras": "Praktik memilih calon & menikah sesama Jamaah, ORAS"
      },
      {
        "kelas_semester": "Pra Nikah 4 — S1",
        "kelompok_1_makna_qh": "BTA: Juz 1–2 | Makna: Sunan Ibnu Majah 3 | Hafalan: At-Takwir s.d. 'Abasa",
        "keilmuan_kefahaman": "Dasar keagamaan, kefahaman agama",
        "praktik_akhlaq_kemandirian_oras": "Praktik memilih calon & menikah sesama Jamaah, ORAS"
      },
      {
        "kelas_semester": "Pra Nikah 4 — S2",
        "kelompok_1_makna_qh": "BTA: Juz 3–4 | Makna: Sunan Ibnu Majah 4 | Hafalan: An-Nazi'at s.d. An-Naba'",
        "keilmuan_kefahaman": "Puasa, mahram, aurat, kefahaman agama",
        "praktik_akhlaq_kemandirian_oras": "Praktik memilih calon & menikah sesama Jamaah, ORAS"
      }
    ]
  }
};

/**
 * Helper: Ambil daftar bulan untuk jenjang & semester tertentu.
 * @param {string} jenjang - 'caberawit' | 'praremaja' | 'remaja' | 'pranikah'
 * @param {string} [semester] - Opsional: 'Semester 1' | 'Semester 2'
 */
function getSilabusJenjang(jenjang, semester = null) {
  const key = String(jenjang || '').toLowerCase();
  const data = SILABUS_12_BULAN.kalender_silabus_12_bulan[key];
  if (!data) return [];
  if (!semester) return data.silabus_12_bulan;
  return data.silabus_12_bulan.filter(item => item.semester === semester);
}

/**
 * Helper: Ambil target silabus satu bulan spesifik.
 * @param {string} jenjang - 'caberawit' | 'praremaja' | 'remaja' | 'pranikah'
 * @param {number} bulanNo - 1 (Juli) s.d. 12 (Juni)
 */
function getTargetBulan(jenjang, bulanNo) {
  const list = getSilabusJenjang(jenjang);
  return list.find(item => item.bulan_no === Number(bulanNo)) || null;
}

/**
 * Helper: Cek apakah Kelompok Ekstra aktif penuh pada bulan tertentu.
 * (False saat Februari/Ramadan dan Maret/Idul Fitri & Syawal).
 */
function isEkstraAktif(jenjang, bulanNo) {
  const item = getTargetBulan(jenjang, bulanNo);
  if (!item) return false;
  return item.status_ekstra === 'Aktif (Normal)';
}

/**
 * Helper: Hitung persentase capaian tertimbang berdasarkan bobot efektif bulan.
 * @param {string} jenjang
 * @param {number} bulanNo
 * @param {number} skorMentahPersen - Nilai 0 s.d. 100
 */
function hitungCapaianEfektif(jenjang, bulanNo, skorMentahPersen) {
  const item = getTargetBulan(jenjang, bulanNo);
  if (!item) return 0;
  const skor = Math.max(0, Math.min(100, Number(skorMentahPersen) || 0));
  return Number((skor * item.bobot_efektif).toFixed(2));
}

// Ekspos ke global window agar langsung bisa diakses file JS lain di portal
if (typeof window !== 'undefined') {
  window.SILABUS_12_BULAN = SILABUS_12_BULAN;
  window.getSilabusJenjang = getSilabusJenjang;
  window.getTargetBulan = getTargetBulan;
  window.isEkstraAktif = isEkstraAktif;
  window.hitungCapaianEfektif = hitungCapaianEfektif;
}
