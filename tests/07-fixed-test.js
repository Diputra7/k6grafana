
import http from 'k6/http';
import { check, sleep } from 'k6';

export const options = {
  vus: 5,
  duration: '20s',
  thresholds: {
    // PERBAIKAN 2: threshold disesuaikan ke nilai realistis
    http_req_duration: ['p(95)<800'],
    http_req_failed: ['rate<0.01'],
  },
};

export default function () {
  // PERBAIKAN 1: endpoint dikembalikan ke halaman yang valid
  const res = http.get('https://quickpizza.grafana.com');

  check(res, {
    'status is 200': (r) => r.status === 200,
  });

  sleep(1);
}

// Cara menjalankan:
//   k6 run tests/07-fixed-test.js
//
// Hasil yang DIHARAPKAN muncul (contoh):
//   ✓ status is 200
//   ✓ http_req_duration.......: p(95)=214ms  <-- lolos threshold
//   ✓ http_req_failed.........: 0.00%        <-- lolos threshold
//
// Exit code k6 akan 0 (artinya PASS).
