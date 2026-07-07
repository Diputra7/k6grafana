# Proyek Latihan k6 — Performance Testing

Proyek ini berisi 5 skenario pengujian performa menggunakan **Grafana k6**,
untuk keperluan Tugas Eksplorasi Tools Pengujian Perangkat Lunak
(Mata Kuliah Software Quality Assurance).

**Aplikasi target:** `https://quickpizza.grafana.com`
(aplikasi demo resmi dari Grafana, aman dan legal untuk latihan k6 —
tidak melanggar ketentuan larangan load testing pada website publik).

---

## Struktur Folder

```
k6-project/
├── README.md
├── TEST_CASES.md
└── tests/
    ├── 01-smoke-test.js
    ├── 02-checks-test.js
    ├── 03-load-test.js
    ├── 04-stress-test.js
    ├── 05-spike-test.js
    ├── 06-negative-test.js   <-- sengaja gagal (contoh defect)
    └── 07-fixed-test.js      <-- versi setelah diperbaiki
```

## Cara Menjalankan

Pastikan k6 sudah terinstall (`k6 version` untuk cek).

Buka terminal di VS Code (Ctrl+`), lalu jalankan satu per satu:

```
k6 run tests/01-smoke-test.js
k6 run tests/02-checks-test.js
k6 run tests/03-load-test.js
k6 run tests/04-stress-test.js
k6 run tests/05-spike-test.js
k6 run tests/06-negative-test.js
k6 run tests/07-fixed-test.js
```

Jalankan berurutan dari 01 sampai 07 — setiap file dirancang makin
kompleks dari sebelumnya, cocok untuk alur narasi video tutorial.

## Urutan & Tujuan Tiap Skenario

| File | Jenis Test | Tujuan | Status yang Diharapkan |
|---|---|---|---|
| 01-smoke-test.js | Smoke Test | Cek dasar: script & endpoint bisa diakses | PASS |
| 02-checks-test.js | Checks Test | Validasi status, response time, isi body | PASS |
| 03-load-test.js | Load Test | Simulasi trafik normal dengan ramp-up/down + threshold | PASS |
| 04-stress-test.js | Stress Test | Cari titik jenuh sistem dengan beban tinggi | PASS (dengan toleransi lebih tinggi) |
| 05-spike-test.js | Spike Test | Simulasi lonjakan trafik tiba-tiba | PASS (dengan toleransi lebih tinggi) |
| 06-negative-test.js | Negative Test | **Sengaja gagal** — endpoint salah + threshold tidak realistis | **FAIL** |
| 07-fixed-test.js | Regression Test | Versi perbaikan dari skenario 06 | PASS |

## Skenario Gagal & Analisis Perbaikan (06 → 07)

Ini bagian penting untuk memenuhi instruksi dosen soal "Analisis Hasil
Pengujian" dan "Rekomendasi Perbaikan" — kalian punya contoh defect
nyata untuk dianalisis, bukan cuma yang serba sukses.

**Defect yang ditemukan di `06-negative-test.js`:**
1. Check `status is 200` gagal, karena request diarahkan ke endpoint
   yang tidak tersedia (404 Not Found).
2. Threshold `http_req_duration` gagal, karena batas p(95) diset
   terlalu ketat (di bawah 50ms) — tidak realistis untuk request ke
   server melalui internet.

**Perbaikan yang dilakukan di `07-fixed-test.js`:**
1. Endpoint diperbaiki kembali ke URL yang valid.
2. Threshold disesuaikan menjadi nilai realistis (p(95) < 800ms).

**Cara mendemonstrasikan di video:**
1. Jalankan `06-negative-test.js` dulu → tunjukkan hasil FAIL (tanda ✗ merah)
2. Jelaskan analisis: apa yang gagal dan kenapa
3. Jalankan `07-fixed-test.js` → tunjukkan hasil PASS (tanda ✓ hijau)
4. Simpulkan: ini contoh siklus test → temukan defect → analisis →
   perbaiki → verifikasi ulang (mirip proses QA sesungguhnya)

## Cara Membaca Hasil (Output Terminal)

Setelah `k6 run` selesai, perhatikan bagian berikut di terminal:

- **checks** — persentase validasi yang lolos (target: mendekati 100%)
- **http_req_duration** — waktu respons (avg, med, p95, p99)
- **http_req_failed** — persentase request yang gagal/error
- **http_reqs** — total request dan rate per detik
- Tanda **✓** (hijau) = threshold lolos, **✗** (merah) = threshold gagal

## Menyimpan Evidence

Untuk keperluan pengumpulan tugas, simpan bukti pengujian dengan:

1. Screenshot output terminal setiap skenario
2. Atau export hasil ke JSON:
   ```
   k6 run --out json=results.json tests/03-load-test.js
   ```

## Etika Penggunaan

Target pengujian (`quickpizza.grafana.com`) adalah aplikasi demo resmi
yang memang disediakan untuk latihan k6, sehingga aman digunakan tanpa
melanggar ketentuan etika (tidak melakukan load test pada website
publik sembarangan tanpa izin).
