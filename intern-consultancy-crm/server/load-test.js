import http from "k6/http";
import { check, sleep } from "k6";

export const options = {
  stages: [
    { duration: "15s", target: 20 },
    { duration: "30s", target: 20 },
    { duration: "10s", target: 0 },
  ],
  thresholds: {
    http_req_duration: ["p(95)<1500"], // login is bcrypt-heavy; give it room
    http_req_failed: ["rate<0.02"],
  },
};

const payload = JSON.stringify({
  email: "admin1@test.com",
  password: "Password123!",
});

const params = { headers: { "Content-Type": "application/json" } };

export default function () {
  const res = http.post(
    "http://localhost:5001/api/v1/auth/login",
    payload,
    params,
  );
  check(res, {
    "status 200": (r) => r.status === 200,
  });
  sleep(1);
}
