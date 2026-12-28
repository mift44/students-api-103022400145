# Manajemen Mahasiswa

Aplikasi web untuk mengelola data mahasiswa: tambah, cari, dan hapus data, serta mengisi form otomatis dari catatan bebas dengan bantuan AI. Hasil AI hanya berupa draf dan harus ditinjau sebelum disimpan.

Dibuat dengan NestJS, Prisma, dan PostgreSQL di backend, serta HTML, CSS, dan JavaScript di frontend (`public/app.html`).

## Menjalankan

Buat file `.env`. File ini tidak ikut di-commit.

```
DATABASE_URL=alamat PostgreSQL
GROQ_API_KEY=API key Groq
AI_ENDPOINT_KEY=token bebas untuk endpoint AI
```

```bash
npm install
npx prisma migrate deploy
npx prisma generate
npm run start:dev
```

Buka http://localhost:3000/app.html.

## Tugas 12: unit test

Fungsi yang dites ada di `public/js/mahasiswa.js`, dan test-nya di `test/mahasiswa.spec.ts`. Test memakai Jest dengan pola Arrange-Act-Assert.

```bash
npx jest test/mahasiswa --verbose
```

| Fungsi | Seharusnya | Tidak seharusnya |
|---|---|---|
| `validasiMahasiswa(form)` | Mengembalikan `{ valid, errors }` dengan pesan untuk setiap kolom yang salah | Menerima kolom yang cuma spasi atau NIM dengan karakter aneh |
| `filterMahasiswa(daftar, kataKunci)` | Mencocokkan setiap kata dengan nama, NIM, atau prodi tanpa membedakan huruf besar | Mengubah array asli atau urutannya |
| `normalisasiDraf(respons)` | Menyeragamkan respons AI menjadi `{ nama, nim, prodi }` | Menghasilkan `undefined` atau `null` di form |

![Hasil unit test](docs/screenshots/hasil-test.png)

## Tugas 12: optimisasi performa

Diukur dengan Lighthouse (mode mobile) di Chrome headless. Pengukuran memakai API tiruan berisi 1.000 data contoh, bukan database asli. Angka di tabel sesuai dengan screenshot.

| | Sebelum | Sesudah |
|---|---|---|
| Skor Performance | 98 | 100 |
| Total Blocking Time | 180 ms | 0 ms |
| Largest Contentful Paint | 0,8 s | 0,8 s |
| Cumulative Layout Shift | 0,001 | 0,022 |

| Sebelum | Sesudah |
|---|---|
| ![Audit sebelum](docs/screenshots/audit-sebelum.png) | ![Audit sesudah](docs/screenshots/audit-sesudah.png) |

Rekomendasi teratas dari audit sebelum optimisasi:

1. **Optimize viewport for mobile.** Halaman belum punya `meta viewport`, jadi tulisannya sangat kecil di HP. Sudah diperbaiki.
2. **Document request latency.** Dokumen HTML belum dikompresi, dengan potensi hemat 5 KiB. Belum diterapkan.
3. **Network dependency tree.** Data mahasiswa baru diminta setelah halaman dimuat. Belum diterapkan.

Optimisasi yang diterapkan:

1. **Load more.** Tabel hanya merender 20 baris pertama, dan sisanya lewat tombol. Sebelumnya 1.000 baris dirender sekaligus dan menahan main thread. Inilah yang menurunkan Total Blocking Time menjadi 0 ms.
2. **Debounce pada pencarian.** Kolom pencarian adalah fitur baru. Daftar baru disaring setelah pengguna berhenti mengetik 300 ms, bukan pada setiap huruf. Lighthouse mengukur pemuatan halaman, jadi efeknya tidak terlihat di skor.

Kenaikan skornya kecil karena halamannya sudah ringan sejak awal. Dengan 10 data, skornya 100 sebelum dan sesudah.

## Tampilan

| Desktop | Mobile |
|---|---|
| ![Desktop](docs/screenshots/tampilan-desktop.png) | ![Mobile](docs/screenshots/tampilan-mobile.png) |
