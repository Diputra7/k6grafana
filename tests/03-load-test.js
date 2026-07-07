

import http from 'k6/http';
import { check, sleep } from 'k6';

export const options = {
  stages: [
    { duration: '20s', target: 10 }, // ramp-up ke 10 VU
    { duration: '40s', target: 10 }, // tahan di 10 VU
    { duration: '10s', target: 0 },  // ramp-down ke 0
  ],
  thresholds: {
    http_req_duration: ['p(95)<800'], // 95% request harus di bawah 800ms
    http_req_failed: ['rate<0.01'],   // error rate harus di bawah 1%
    checks: ['rate>0.95'],            // 95% checks harus lolos
  },
};

export default function () {
  const res = http.get('https://quickpizza.grafana.com');

  check(res, {
    'status is 200': (r) => r.status === 200,
  });

  sleep(1);
}

// Cara menjalankan:
//   k6 run tests/03-load-test.js
