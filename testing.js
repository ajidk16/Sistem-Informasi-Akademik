import http from 'k6/http';
import { check, sleep } from 'k6';

export let options = {
  vus: 50, // virtual users
  duration: '30s', // tes selama 30 detik
};

export default function () {
  const url = 'https://siakad.syntaxdev.my.id/api/v1/landing-page/program';

  let res = http.get(url);

  check(res, {
    'status is 200': (r) => r.status === 200,
    'response time < 500ms': (r) => r.timings.duration < 500,
  });

  sleep(1); // jeda antar request, simulasi user nyata
}
