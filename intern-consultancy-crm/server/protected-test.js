import http from "k6/http";
import { check, sleep } from "k6";

export const options = {
  stages: [
    { duration: "15s", target: 20 },
    { duration: "30s", target: 20 },
    { duration: "10s", target: 0 },
  ],
  thresholds: {
    http_req_duration: ["p(95)<800"],
    http_req_failed: ["rate<0.02"],
  },
};

export function setup() {
  const res = http.post(
    "http://localhost:5001/api/v1/auth/login",
    JSON.stringify({ email: "admin1@test.com", password: "Password123!" }),
    { headers: { "Content-Type": "application/json" } },
  );
  const body = res.json();
  // Adjust this line to match your actual response shape:
  const token = body.token ?? body.accessToken ?? body.data?.token;
  if (!token)
    throw new Error(
      "No token in login response: " + JSON.stringify(body).slice(0, 200),
    );
  return { token };
}

export default function (data) {
  const res = http.get("http://localhost:5001/api/v1/leads", {
    headers: { Authorization: `Bearer ${data.token}` },
  });
  check(res, { "status 200": (r) => r.status === 200 });
  sleep(1);
}
