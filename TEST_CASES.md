# Skenario / Test Case Pengujian — Grafana k6

**Aplikasi/Endpoint Target:** `https://quickpizza.grafana.com`

## Tabel Skenario Performance Testing

| ID | Skenario | Jenis Test | Jumlah VU | Durasi | Endpoint/Target | Metrik yang Diamati | Expected Result |
|---|---|---|---|---|---|---|---|
| TC-01 | Cek dasar akses endpoint dengan beban minimal | Smoke Test | 1 VU | 5 iterasi | quickpizza.grafana.com | Status code | Status 200, tidak ada error |
| TC-02 | Validasi status, waktu respons, dan isi body | Checks Test | 2 VU | 20 detik | quickpizza.grafana.com | checks rate, response time | Checks lolos > 95% |
| TC-03 | Simulasi trafik normal naik-turun bertahap | Load Test | 10 VU (bertahap) | 70 detik | quickpizza.grafana.com | p(95) duration, error rate | p(95) < 800ms, error < 1% |
| TC-04 | Menaikkan beban jauh di atas normal untuk cari titik jenuh | Stress Test | hingga 100 VU (bertahap) | 80 detik | quickpizza.grafana.com | p(95) duration, error rate | p(95) < 1500ms, error < 5% |
| TC-05 | Simulasi lonjakan trafik tiba-tiba (spike) | Spike Test | naik ke 150 VU tiba-tiba | 40 detik | quickpizza.grafana.com | error rate, recovery | error < 10%, sistem kembali stabil setelah spike |
| TC-06 | Negative test — endpoint salah & threshold tidak realistis (sengaja) | Negative Test | 5 VU | 20 detik | quickpizza.grafana.com/halaman-tidak-ada | status code, p(95) duration | **FAIL** (diharapkan gagal, untuk didemonstrasikan) |
| TC-07 | Regression test — versi perbaikan dari TC-06 | Regression Test | 5 VU | 20 detik | quickpizza.grafana.com | status code, p(95) duration | PASS setelah perbaikan endpoint & threshold |

## Analisis Kegagalan TC-06 & Rekomendasi Perbaikan

| Aspek | Sebelum Perbaikan (TC-06) | Setelah Perbaikan (TC-07) |
|---|---|---|
| Endpoint | `/halaman-tidak-ada` (404) | `quickpizza.grafana.com` (200) |
| Threshold response time | p(95) < 50ms (tidak realistis) | p(95) < 800ms (realistis) |
| Hasil check `status is 200` | Gagal (0%) | Lolos (100%) |
| Hasil threshold `http_req_duration` | Gagal | Lolos |
| Status keseluruhan test | **FAIL** | **PASS** |

**Rekomendasi:** Selalu pastikan endpoint target sudah benar sebelum
menjalankan test, dan tetapkan threshold berdasarkan data nyata
(baseline) bukan asumsi sepihak — misalnya dengan menjalankan smoke
test dahulu untuk melihat response time normal, baru menetapkan
threshold yang realistis untuk skenario load/stress test berikutnya.

## Catatan Batasan Pengujian

- Pengujian dilakukan terhadap aplikasi demo resmi Grafana
  (`quickpizza.grafana.com`), bukan website publik pihak ketiga.
- Tidak menggunakan data pribadi atau sensitif.
- VU dan durasi dibatasi agar tidak membebani sistem secara berlebihan,
  sesuai etika penggunaan tools yang ditetapkan dosen.
