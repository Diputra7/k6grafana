

import http from 'k6/http';
import { check, sleep } from 'k6';

export const options = {
  stages: [
    { duration: '20s', target: 20 },  // mulai naik
    { duration: '20s', target: 50 },  // naik lebih tinggi
    { duration: '20s', target: 100 }, // beban tinggi
    { duration: '20s', target: 0 },   // turun kembali
  ],
  thresholds: {
    http_req_duration: ['p(95)<1500'],
    http_req_failed: ['rate<0.05'],
  },
};

export default function () {
  const res = http.get('https://quickpizza.grafana.com');

  check(res, {
    'status is 200': (r) => r.status === 200,
  });

  sleep(0.5);
}

// Cara menjalankan:
//   k6 run tests/04-stress-test.js
