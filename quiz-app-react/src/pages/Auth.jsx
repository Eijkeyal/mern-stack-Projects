// pages/Auth.jsx — Register / Login (JWT via AuthContext)
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Auth() {
  const [mode, setMode] = useState("login"); // "login" | "register"
  const [form, setForm] = useState({ username: "", password: "", role: "USER" });
  const [error, setError] = useState("");
  const { login, register } = useAuth();
  const navigate = useNavigate();

  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  async function onSubmit(e) {
    e.preventDefault();
    setError("");
    try {
      if (mode === "login") await login(form.username, form.password);
      else await register(form.username, form.password, form.role);
      navigate("/");
    } catch (err) {
      setError(err?.response?.data?.message || err.message);
    }
  }

  return (
    <div className="auth-shell">
      <div className="auth-card">
        <div className="eyebrow">{mode === "login" ? "Sign in" : "Create account"}</div>
        <h1>{mode === "login" ? "Welcome back" : "Join the arena"}</h1>
        <form className="stack" onSubmit={onSubmit}>
          <label>Username
            <input value={form.username} onChange={set("username")} required autoComplete="username" />
          </label>
          <label>Password
            <input type="password" value={form.password} onChange={set("password")} required
              autoComplete={mode === "login" ? "current-password" : "new-password"} />
          </label>
          {mode === "register" && (
            <label>Role
              <select value={form.role} onChange={set("role")}>
                <option value="USER">Player</option>
                <option value="ADMIN">Quiz host (admin)</option>
              </select>
            </label>
          )}
          <p className="error">{error}</p>
          <button className="btn btn-primary" type="submit">
            {mode === "login" ? "Log in" : "Create account"}
          </button>
        </form>
        <p className="switch">
          {mode === "login" ? (
            <>No account? <a href="#" onClick={(e) => { e.preventDefault(); setMode("register"); }}>Register</a></>
          ) : (
            <>Already have one? <a href="#" onClick={(e) => { e.preventDefault(); setMode("login"); }}>Log in</a></>
          )}
        </p>
      </div>
    </div>
  );
}
