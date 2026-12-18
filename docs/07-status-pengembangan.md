# 07 — Status Pengembangan

Terakhir diperbarui: 18 November 2026. **Perbarui setiap fitur selesai/dimulai.**

Legenda: ✅ selesai · 🚧 sedang dikerjakan · ❌ belum ada

## Fitur

### Umum & Akun

| Fitur | Status | Catatan |
| --- | --- | --- |
| Landing page | ✅ | `/` |
| Login & logout | ✅ | Sesi 8 jam, rate limit |
| Redirect sesuai role | ✅ | `ROLE_HOME_PATHS` |
| Profil saya (semua role) | ✅ | Peserta: data diri dari `persons`, bisa diedit (NIP & email terkunci). Pegawai: nama. |
| Ganti kata sandi (semua role) | ✅ | Mencabut semua sesi |
| Lupa kata sandi (reset via email) | ✅ | **Khusus peserta** (K-19): tautan 1 jam ke email akun. Petugas diatur ulang oleh Super Admin; Super Admin yang lupa kata sandi belum punya jalur di aplikasi |
| Edit profil | ✅ | `PATCH /api/profile` |
| Notifikasi (ikon lonceng) | ❌ | Tombol sudah ada di header, belum berfungsi |
| Tema LAN Glass + mode terang/gelap | ✅ | Semua halaman, modal, dropdown, toast (K-33). Pilihan di kanan atas header, disimpan di cookie |

### Super Admin

| Fitur | Status | Catatan |
| --- | --- | --- |
| Beranda (progres timeline periode aktif) | ✅ | Menggantikan dashboard pintasan |
| Buat periode | ✅ | |
| Atur timeline 8 tahapan | ✅ | |
| Override buka/tutup tahapan | ✅ | |
| Ubah status periode | ✅ | DRAFT → ACTIVE → CLOSED → COMPLETED |
| Manajemen akun pegawai | ✅ | Buat, reset kata sandi, aktif/nonaktif |
| Hubungkan Google Drive | ✅ | Lewat `/api/auth/google` (belum ada tombol di UI) |
| Kelola master jenis & kategori sertifikasi | ❌ | Diisi manual di sheet |
| Bank soal, paket soal & perencanaan tes tertulis per periode | ✅ | Menu Bank Soal, Paket Soal, Perencanaan Tes Tertulis (nilai peserta, snapshot soal + Terapkan Ulang, reset progres peserta) |
| Import soal dari Excel | ✅ | Bank Soal → Import Excel: unduh template, pratinjau per baris (valid/tidak valid/duplikat), maks. 200 soal per import |
| Penetapan Hasil Asesmen (tahap 7) | ✅ | Super Admin; hasil otomatis lulus/remedial, tetapkan/batalkan per periode (K-21); batal ditolak setelah diumumkan |
| Hasil Akhir & keputusan remedial (tahap 8) | ✅ | Super Admin & Verifikator; menu Hasil Akhir (K-26) |
| Akses sebagian fitur Verifikator & Asesor | 🚧 | Sudah bisa verifikasi pendaftaran; cakupan lain menunggu keputusan |
| Penugasan asesor ke peserta | ✅ | Menu Penugasan Asesor |
| Laporan/rekap | ❌ | |

### Pendaftaran & Verifikasi Berkas

| Fitur | Status | Catatan |
| --- | --- | --- |
| Form pendaftaran publik + 4 dokumen PDF | ✅ | |
| Validasi jadwal tahap Pendaftaran | ✅ | |
| Daftar pengajuan per periode | ✅ | |
| Preview dokumen | ✅ | Lewat backend |
| Catatan verifikator | ✅ | |
| Terima / tolak pengajuan | ✅ | |
| Pembuatan akun peserta + email aktivasi | ✅ | |
| Aktivasi akun peserta | ✅ | |
| Kirim ulang tautan aktivasi | ✅ | Manajemen Akun → Pengaturan Akun (peserta berstatus menunggu aktivasi); tautan lama tetap berlaku (K-28) |
| Ubah email login peserta | ✅ | Manajemen Akun → Pengaturan Akun → Ubah Email (email lama tidak dapat diakses, K-28) |
| Kirim ulang email aktivasi | ❌ | Bisa dengan memproses ulang keputusan "Diterima" |
| Email pemberitahuan penolakan | ✅ | Umum, tanpa catatan Verifikator (K-09) |
| Email "pendaftaran diterima" untuk peserta yang sudah punya akun aktif | ✅ | + pemberitahuan ke email pengajuan bila berbeda dari email akun (K-09) |
| Halaman konfirmasi pendaftaran: langkah selanjutnya & pengingat folder spam | ✅ | K-09 |
| Aturan identitas NIP/email saat mendaftar ulang | ✅ | NIP lama + email baru tetap masuk, memakai akun lama (lihat [08 K-01](08-keputusan-skenario.md#k-01--identitas-pendaftar-nip-vs-email)) |
| Ubah email akun peserta (Super Admin) | ❌ | Dibutuhkan bila peserta tidak dapat mengakses email lama (K-01) |
| Verifikasi per dokumen | ❌ | Kolom `application_documents.status` belum dipakai |

### Peserta

| Fitur | Status | Catatan |
| --- | --- | --- |
| Beranda peserta (timeline periode aktif + tombol dinamis per tahap) | ✅ | Beranda serupa untuk Verifikator, Asesor Teknis, & Asesor Kepublikan |
| Beranda staf: tombol sesuai status tahap nyata (termasuk dibuka manual) + jumlah pekerjaan; Super Admin: Atur Tes Tertulis & Tetapkan Hasil Asesmen | ✅ | Daftar lengkap per role & tahap: docs/05 "Tombol Beranda per Role" (K-24) |
| Self assessment CMSP-01 | ✅ | Tersimpan di server (draft & submit). Isian awal dari Profil hanya sebelum draft pertama. Dokumen bisa diganti (hanya berlaku untuk CMSP-01) |
| Self assessment CMSP-02 | ✅ | Evidence file/link per unit, tersimpan di server |
| Simpan draft & submit gabungan | ✅ | Satu tombol menyimpan keduanya; submit hanya jika keduanya 100% + pernyataan disetujui; terkunci setelah submit |
| Unggah bukti self assessment | ❌ | |
| Lihat hasil / pengumuman | ✅ | Menu Pengumuman Sertifikasi; tampil sejak awal tahap Pengumuman (K-26) |

### Tahap Lanjutan (sesuai probis)

| Fitur | Pelaku | Status |
| --- | --- | --- |
| Submit CMSP-01 & CMSP-02 ke server | Peserta | ✅ |
| Verifikasi CMSP-01 & 02 + minta perbaikan | Verifikator, Super Admin | ✅ |
| Perbaikan & submit ulang self assessment | Peserta | ✅ |
| Assign peserta ke Asesor Teknis & Kepublikan | Verifikator, Super Admin | ✅ |
| Mengerjakan tes tertulis pilihan ganda | Peserta | ✅ (anti-kecurangan ditunda) |
| Penilaian CMSP-02 (K/BK per unit + catatan + rekomendasi lanjut/tidak) | Asesor Teknis (Super Admin: lihat, isi, & buka kunci) | ✅ |
| Penilaian CMSP-03 (K/BK per unit + catatan + rekomendasi; setelah Asesor Teknis "dapat dilanjutkan") | Asesor Kepublikan (Super Admin: lihat, isi, & buka kunci) | ✅ |
| Layout & halaman asesor (`/asesor-teknis`, `/asesor-kepublikan`) | Asesor | ✅ |
| Penetapan Hasil Asesmen | Super Admin | ✅ |
| Informasi kelulusan (sertifikat disampaikan panitia di luar sistem) | Peserta | ✅ |
| Kirim link Google Drive tugas remedial (1x, sampai akhir tahap Pengumuman) | Peserta | ✅ |
| Keputusan remedial Lulus / Tidak Lulus (final) | Verifikator, Super Admin | ✅ |
| Pembuatan sertifikat di sistem | — | ❌ (belum dibutuhkan) |

## Known Issues / Utang Teknis

| # | Masalah | Dampak | Saran |
| --- | --- | --- | --- |
| 1 | ~~Error TypeScript di `Cmsp02Form.vue` (`evidence` tidak didefinisikan)~~ | Selesai 25 Nov 2026 — penyebabnya placeholder statis berisi `https://...` yang membuat vue-tsc salah membaca scope `v-for`; dipindah ke konstanta `EVIDENCE_LINK_PLACEHOLDER` (teks sama) | — |
| 2 | Peringatan "possibly undefined" di `GuestRegistrationForm.vue` | Hanya strictness TS | Rapikan saat form disentuh |
| 3 | Prefix ID `PER-` dipakai `persons` **dan** `certification_periods` | Membingungkan saat membaca data | Ganti prefix person (mis. `PSN-`) + migrasi data, atau biarkan dan dokumentasikan |
| 4 | ~~Generator ID membaca nomor terbesar~~ | Selesai 25 Nov 2026 — semua repository memakai `appendSheetRowsWithIds` (antrean per sheet + verifikasi & penomoran ulang setelah menulis); diuji simulasi 2 instance × 60 penulisan serentak: 0 ID ganda | — |
| 5 | ~~Sheet `sessions` terus bertambah~~ | Selesai 26 Nov 2026 (K-29) — sesi lama dikosongkan otomatis saat login | — |
| 6 | Rate limiter in-memory | Reset saat server restart; tidak berbagi antar-instance | Cukup untuk satu server |
| 7 | Halaman periode/pengajuan Super Admin dan Verifikator duplikat | Perubahan harus dilakukan dua kali | Ekstrak ke komponen bersama |
| 8 | Aturan jadwal tahapan baru diterapkan untuk Pendaftaran | Tahap lain belum terkunci jadwal | Buat helper `assertStageOpen()` |
| 9 | Alias role lama `VERIFIER`/`PARTICIPANT` di `roles.ts` | — | Hapus setelah sheet `users` diperbarui |
| 10 | ~~Setiap navigasi memanggil `/api/auth/me` (3 baca sheet)~~ | Dimitigasi 25 Nov 2026 (K-27) — cek sesi `requireUser` memakai cache `sessions`/`users` hingga 20 detik; hasil menolak dicek ulang | — |
| 11 | ~~Dashboard Super Admin menandai Manajemen Akun "Segera hadir"~~ | Selesai — dashboard diganti Beranda | — |
| 12 | ~~Tidak ada indikator saat koneksi Google Drive kedaluwarsa~~ | Selesai 26 Nov 2026 (K-31) — peringatan di beranda Super Admin + langkah perbaikan | Di Vercel menghubungkan ulang tetap lewat lokal + env `GOOGLE_OAUTH_REFRESH_TOKEN` + redeploy (tombol Hubungkan hanya muncul bila server dapat menyimpan token sendiri) |
| 13 | ~~Halaman verifikasi Verifikator & Super Admin masih punya modal preview sendiri~~ | Selesai 22 Nov 2026 — memakai `<DocumentPreviewModal>` | — |
| 14 | Peserta mengganti dokumen setelah diterima; Verifikator tidak mendapat penanda | Verifikator bisa tidak sadar dokumen berubah | Tampilkan "diganti peserta pada …" di halaman verifikasi, atau masukkan ke verifikasi CMSP-01 |
| 15 | ~~Autosave tes tertulis menulis ke sheet (debounce 1,5 detik per peserta)~~ | Selesai 25 Nov 2026 (K-27) — autosave maks. sekali per 60 detik + write-through cache; simulasi 30 peserta serentak + 6 asesor: tulis puncak 35/menit, baca rata-rata ±38/menit | Bila peserta > 40 serentak: ajukan kenaikan kuota atau naikkan interval |
| 17 | Kuota baca Google Sheets ±60 permintaan/menit per service account; repository membaca satu sheet utuh setiap dipanggil (terjadi 22 Nov 2026: 429 `RESOURCE_EXHAUSTED` saat simpan draft) | Aksi berat (simpan draft, unggah beruntun) bisa gagal "server error" | Sudah dimitigasi di `google-sheets.ts` (cache baca 3 detik + coba ulang 429). Bila masih terjadi saat banyak pengguna: ajukan kenaikan kuota di Google Cloud Console (Sheets API → Quotas), atau gabungkan pembacaan dengan `values.batchGet` |
| 16 | `replaceChildRows` (baris anak CMSP-01/02) sebelum 16 Nov 2026 salah membaca nomor ID, sehingga ID baris anak baru bisa ganda | Data lama mungkin punya ID ganda di `cmsp01_trainings`/`cmsp01_practices`/`cmsp01_documents`/`cmsp02_evidences` | Sudah diperbaiki; cek ID ganda pada data lama bila diperlukan |
| 18 | Baris `files` yang tidak dirujuk data mana pun (audit 23 Nov 2026: 21 dari 63) — berkas diganti atau unggahan pendaftaran yang batal | Memakan ruang Google Drive & menambah baris sheet | Pembersihan otomatis berkala: hapus berkas Drive + tandai baris `files` yang tidak dirujuk dan berumur > N hari |
| 19 | ~~Baris `sessions` kedaluwarsa/dicabut tidak pernah dihapus~~ | Selesai 26 Nov 2026 (K-29) — dikosongkan otomatis setelah 7 hari | Baris kosong boleh dihapus manual di luar jam pakai |
| 20 | ~~Tindakan Manajemen Akun belum tercatat pelakunya~~ | Selesai 26 Nov 2026 (K-30) — `audit_logs` + Riwayat Tindakan di detail akun | Pembuatan akun peserta tercatat lewat keputusan verifikasi (`application_verifications`) |
| 21 | ~~Tidak ada backup otomatis spreadsheet~~ | Selesai 26 Nov 2026 (K-32) — backup harian 02.00 WIB ke folder Drive "CMSP Backup" + tombol Backup di beranda | Wajib isi env `CRON_SECRET` di Vercel; pemulihan manual |

## Rencana Berikutnya

Urutan mengikuti alur probis di [01-gambaran-sistem.md](01-gambaran-sistem.md):

1. **Self assessment** — simpan & submit CMSP-01/02 ke server, kunci sesuai jadwal tahap
   `SELF_ASSESSMENT` (menunggu spesifikasi pemilik proyek).
2. ~~**Verifikasi self assessment**~~ ✅ — menu Verifikasi Self Assessment.
3. ~~**Assign asesor**~~ ✅ — menu Penugasan Asesor.
4. ~~**Bank soal & tes tertulis**~~ ✅ (pencegahan kecurangan ditunda, belum dibutuhkan)
   (deteksi pindah tab/keluar layar penuh, blokir salin & klik kanan).
5. ~~**Role asesor**~~ ✅ — penilaian CMSP-02 Asesor Teknis dan CMSP-03 Asesor Kepublikan.
6. ~~**Penetapan Hasil Asesmen**~~ ✅
7. ~~**Pengumuman & remedial**~~ ✅ (K-26). Sheet `remedial_submissions` harus dibuat di spreadsheet Data (header di docs/04).
