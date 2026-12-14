import { useState } from "react";
import { Link } from "react-router";

/**
 * Step 4 — the form is already built. Fill in handleSubmit.
 */

function LoginPage() {
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  function handleChange(e) {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  }

  async function handleSubmit(e) {
    e.preventDefault();

    setError(null);
    setSubmitting(true);

    // TODO (Step 4) — four things:
    //   1. POST `form` to `${API_BASE}/login`
    //   2. hand res.data.token to the auth context
    //   3. send the user to "/"
    //   4. if it fails, setError(...) with the server's message
    

    setSubmitting(false);
  }

  return (
    <div className="main-page">
      <h1 className="page-title">Log in</h1>

      <div className="page-body auth-page">
        <form className="professional-form" onSubmit={handleSubmit} noValidate>
          <div className="form-row">
            <label className="form-label" htmlFor="email">
              Email
            </label>
            <input
              id="email"
              name="email"
              type="email"
              className="form-input"
              value={form.email}
              onChange={handleChange}
            />
          </div>

          <div className="form-row">
            <label className="form-label" htmlFor="password">
              Password
            </label>
            <input
              id="password"
              name="password"
              type="password"
              className="form-input"
              value={form.password}
              onChange={handleChange}
            />
          </div>

          {error ? <span className="form-error">{error}</span> : null}

          <div className="form-actions">
            <button
              type="submit"
              className="btn btn-primary"
              disabled={submitting}
            >
              {submitting ? "Logging in…" : "Log in"}
            </button>
          </div>
        </form>

        <p className="auth-switch">
          No account yet? <Link to="/register">Register</Link>
        </p>
      </div>
    </div>
  );
}

export default LoginPage;
