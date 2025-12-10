# Proposal Project: Sistem Informasi Akademik (SIAKAD) dengan Laravel, Inertia.js, dan React

## 1. Pendahuluan

Sistem Informasi Akademik (SIAKAD) adalah aplikasi yang digunakan oleh perguruan tinggi untuk mengelola data akademik mahasiswa, dosen, mata kuliah, jadwal kuliah, dan administrasi lainnya. Proyek ini bertujuan membangun SIAKAD berbasis web dengan arsitektur monolitik menggunakan Laravel (backend), Inertia.js (penghubung frontend-backend), dan React (antarmuka pengguna dinamis & interaktif).

## 2. Tujuan Proyek

- Membangun sistem informasi akademik yang responsif dan mudah digunakan.
- Mengimplementasikan fitur-fitur utama seperti registrasi mahasiswa, pengelolaan mata kuliah, jadwal kuliah, dan pengelolaan nilai.
- Menyediakan antarmuka pengguna berbasis React dengan pengalaman pengguna yang cepat dan interaktif.
- Menggunakan Inertia.js untuk menghubungkan frontend dan backend secara langsung tanpa API, memberikan pengalaman aplikasi satu halaman yang efisien.

## 3. Ruang Lingkup & Fitur Pekerjaan

Proyek ini mencakup pengembangan berbagai modul, sesuai fitur yang ditampilkan pada gambar berikut:


### Modul Utama:
- **KaPMB**: Setup PMB, Setup Login Aplikasi, Penentuan Kelulusan.
- **PMB**: Manajemen Penerimaan Mahasiswa Baru.
- **KaBAA, BAA, BAUK**: Pengelolaan administrasi akademik dan keuangan.
- **Prodi**: Pengelolaan program studi.
- **Dosen**: Manajemen data dosen, jadwal, dan nilai.
- **Mahasiswa**: Manajemen data mahasiswa, registrasi, dan status akademik.
- **TU**: Tata Usaha.
- **Perpustakaan**: Manajemen koleksi dan peminjaman buku.
- **DBPTA**: Database Penelitian Tugas Akhir.
- **Master**: Pengelolaan data referensi, seperti Jenis Arsip, IP Address, Identitas Universitas, Rekening Institusi, Fakultas, Kelompok, Program, Kampus.

### Detil Pekerjaan:
1. **Pengembangan Backend (Laravel):**
   - Database untuk tiap modul/fungsi di atas.
   - Logika bisnis aplikasi di controller Laravel.
   - Autentikasi dan otorisasi pengguna.
   - Notifikasi dan pengelolaan data akademik.

2. **Pengembangan Frontend (React dengan Inertia.js):**
   - UI dinamis & responsif untuk seluruh modul.
   - Integrasi langsung frontend-backend menggunakan Inertia.js.

3. **Pengujian dan Deployment:**
   - Pengujian fungsionalitas, perbaikan bug, dan deployment di server.

## 4. Timeline Pengerjaan

Estimasi durasi pengerjaan proyek adalah 3-4 bulan, mengingat jumlah dan kompleksitas fitur yang diimplementasikan.

| **No** | **Fase Pekerjaan**                      | **Deskripsi**                                                     | **Durasi**     |
|--------|-----------------------------------------|-------------------------------------------------------------------|----------------|
| 1      | **Perencanaan & Persiapan**             | Pembahasan kebutuhan & desain sistem.                             | 1 minggu       |
| 2      | **Pengembangan Backend - Setup**        | Instalasi Laravel & setup awal proyek.                            | 2 minggu       |
| 3      | **Pengembangan Backend - Modul & Fitur**| CRUD data dan logika bisnis untuk seluruh modul utama.            | 4 minggu       |
| 4      | **Pengembangan Frontend - Setup**       | Instalasi React & Inertia.js, setup struktur aplikasi.            | 2 minggu       |
| 5      | **Pengembangan Frontend - Integrasi**   | Pengembangan UI & integrasi dengan backend untuk semua modul.     | 4 minggu       |
| 6      | **Pengujian & Perbaikan**               | Uji fungsionalitas, perbaikan bug.                                | 2 minggu       |
| 7      | **Deployment & Finalisasi**             | Pemasangan di server & dokumentasi proyek.                        | 1 minggu       |
| **Total** |                                       | **Durasi Total**                                                  | **16 minggu**  |

## 5. Pembayaran dan Termin

Pembayaran dilakukan dalam 4 termin sesuai progres pengerjaan berikut:

| **Termin** | **Tahap Pekerjaan**                                         | **Persentase Pembayaran** | **Deskripsi**                                      |
|------------|-------------------------------------------------------------|---------------------------|----------------------------------------------------|
| 1          | Setelah progress 25% (perencanaan, setup awal backend)      | 25%                       | Persiapan dan setup sistem awal.                   |
| 2          | Setelah progress 50% (pengembangan backend & setup frontend)| 25%                       | Backend CRUD dan frontend setup selesai.           |
| 3          | Setelah progress 75% (integrasi frontend-backend & pengujian)| 25%                      | Modul UI, integrasi, dan pengujian sistem.         |
| 4          | Setelah progress 100% (deployment & finalisasi)             | 25%                       | Sistem siap digunakan dan deployment dilakukan.    |

## 6. Teknologi yang Digunakan

- **Backend**: Laravel (PHP)
- **Frontend**: React.js, Inertia.js
- **Database**: MySQL
- **Hosting/Deployment**: VPS atau cloud (AWS/DigitalOcean)
- **Version Control**: Git (GitHub/GitLab)

## 7. Tim Proyek

- **Project Manager**: Manajemen komunikasi, timeline, dan tugas proyek.
- **Fullstack Developer**: Pengembangan fullstack Laravel & React.
- **Business Analyst**: Analisis kebutuhan bisnis.

## 8. Risiko dan Solusi

- **Risiko 1**: Keterlambatan pengembangan fitur.
  - **Solusi**: Monitoring rutin dan penyesuaian timeline.
- **Risiko 2**: Masalah kompatibilitas Laravel & React.
  - **Solusi**: Pengujian bertahap dan dokumentasi yang baik.
- **Risiko 3**: Bug saat deployment.
  - **Solusi**: Uji coba di staging sebelum deployment final.

## 9. Penutup

Proyek SIAKAD ini diharapkan dapat meningkatkan efisiensi pengelolaan data akademik di perguruan tinggi serta memudahkan akses informasi secara real-time dan interaktif. Tim kami siap bekerjasama dan memberikan solusi terbaik untuk kebutuhan Anda.

Terima kasih atas perhatian dan kerjasama Anda.

---

**Tim Pengembang**

- Nama: [Nama Tim/Perusahaan]
- Kontak: [Kontak Tim/Perusahaan]