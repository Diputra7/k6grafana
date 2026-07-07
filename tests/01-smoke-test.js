
import http from 'k6/http';
import { check, sleep } from 'k6';

export const options = {
  vus: 1,
  iterations: 5, // hanya 5 kali request, cukup untuk cek dasar
};

export default function () {
  const res = http.get('https://quickpizza.grafana.com');

  check(res, {
    'status is 200': (r) => r.status === 200,
  });

  sleep(1);
}

// Cara menjalankan:
//   k6 run tests/01-smoke-test.js
