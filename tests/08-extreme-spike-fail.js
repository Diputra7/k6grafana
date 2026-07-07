
// import http from 'k6/http';
// import { check, sleep } from 'k6';

// export const options = {
//   stages: [
//     { duration: '10s', target: 20 },   // kondisi normal
//     { duration: '10s', target: 300 },  // lonjakan besar
//     { duration: '20s', target: 500 },  // beban sangat tinggi
//     { duration: '10s', target: 20 },   // kembali normal
//     { duration: '10s', target: 0 },    // selesai
//   ],

//   thresholds: {

//     // Threshold sengaja dibuat sangat ketat
//     http_req_duration: ['p(95)<100'],

//     // Tidak boleh ada request yang gagal
//     http_req_failed: ['rate==0'],

//     // Semua check harus lolos
//     checks: ['rate>0.99'],

//   },
// };

// export default function () {

//   const res = http.get('https://quickpizza.grafana.com');

//   check(res, {
//     'status is 200': (r) => r.status ===200,
//     'response time < 100 ms': (r) => r.timings.duration <100,
//   });

//   sleep(0.1);

// }


import http from 'k6/http';
import { check, sleep } from 'k6';

export const options = {
  stages: [
    { duration: '10s', target: 20 },   // kondisi normal
    { duration: '10s', target: 300 },  // lonjakan besar
    { duration: '20s', target: 500 },  // beban maksimum
    { duration: '10s', target: 20 },   // turun kembali
    { duration: '10s', target: 0 },    // selesai
  ],

  thresholds: {

    // Target dibuat realistis
    http_req_duration: ['p(95)<1000'],

    // Error rate maksimal 1%
    http_req_failed: ['rate<0.01'],

    // Minimal 99% check berhasil
    checks: ['rate>0.99'],
  },
};

export default function () {

  const res = http.get('https://quickpizza.grafana.com');

  check(res, {
    'status is 200': (r) => r.status === 200,
    'response time < 1000 ms': (r) => r.timings.duration < 1000,
  });

  sleep(0.1);
}