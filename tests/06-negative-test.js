
import http from 'k6/http';
import { check, sleep } from 'k6';

export const options = {
  vus: 5,
  duration: '20s',
  thresholds: {
    // MASALAH 2: threshold terlalu ketat/tidak realistis untuk
    // request ke internet publik. Endpoint normal biasanya
    // butuh 100-300ms, bukan di bawah 50ms.
    http_req_duration: ['p(95)<50'],
    http_req_failed: ['rate<0.01'],
  },
};

export default function () {
  // MASALAH 1: endpoint salah ketik / mengarah ke halaman yang
  // tidak tersedia di server (sengaja untuk simulasi 404).
  const res = http.get('https://quickpizza.grafana.com/halaman-tidak-ada');

  check(res, {
    'status is 200': (r) => r.status === 200,
  });

  sleep(1);
}

// Cara menjalankan:
//   k6 run tests/06-negative-test.js
//
// Hasil yang DIHARAPKAN muncul (contoh):
//   ✗ status is 200
//     ↳  0% — 0 out of 100
//   ...
//   ✗ http_req_duration.......: p(95)=XXXms  <-- gagal, di atas 50ms
//   ✗ http_req_failed.........: 100.00%      <-- gagal, semua 404
//
// Exit code k6 akan NON-ZERO (artinya FAIL), cocok untuk
// didemonstrasikan sebagai contoh defect di video kalian.
