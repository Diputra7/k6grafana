

import http from 'k6/http';
import { check, sleep } from 'k6';

export const options = {
  stages: [
    { duration: '10s', target: 5 },   // normal
    { duration: '10s', target: 150 }, // lonjakan tiba-tiba
    { duration: '10s', target: 5 },   // turun lagi
    { duration: '10s', target: 0 },   // selesai
  ],
  thresholds: {
    http_req_failed: ['rate<0.10'], // toleransi error lebih tinggi saat spike
  },
};

export default function () {
  const res = http.get('https://quickpizza.grafana.com');

  check(res, {
    'status is 200': (r) => r.status === 200,
  });

  sleep(0.3);
}

// Cara menjalankan:
//   k6 run tests/05-spike-test.js
