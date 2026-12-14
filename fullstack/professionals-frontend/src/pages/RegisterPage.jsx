import { useState } from "react";
import { Link } from "react-router";

/**
 * Step 5 — same form as the login page. Only handleSubmit differs.
 */
function RegisterPage() {
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  function handleChange(e) {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  }

  async function handleSubmit(e) {
    e.preventDefault();

    // TODO (Step 5): the backend rejects passwords under 6 characters.
    // Catch that here, before sending a request you know will fail.

    setError(null);
    setSubmitting(true);

    // TODO (Step 5) — three things:
    //   1. POST `form` to `${API_BASE}/register`
    //   2. send the user wherever that response says they should go next
    //   3. if it fails, setError(...) with the server's message
    //      ("User already exists" is the one you'll see most)

    setSubmitting(false);
  }

  return (
    <div className="main-page">
      <h1 className="page-title">Register</h1>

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
              {submitting ? "Creating account…" : "Create account"}
            </button>
          </div>
        </form>

        <p className="auth-switch">
          Already have an account? <Link to="/login">Log in</Link>
        </p>
      </div>
    </div>
  );
}

export default RegisterPage;
