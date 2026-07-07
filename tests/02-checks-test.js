

import http from 'k6/http';
import { check, sleep } from 'k6';

export const options = {
  vus: 2,
  duration: '20s',
};

export default function () {
  const res = http.get('https://quickpizza.grafana.com');

  check(res, {
    'status is 200': (r) => r.status === 200,
    'response time < 800ms': (r) => r.timings.duration < 800,
    'body tidak kosong': (r) => r.body && r.body.length > 0,
  });

  sleep(1);
}

// Cara menjalankan:
//   k6 run tests/02-checks-test.js
