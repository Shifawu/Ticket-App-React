import React, { useState } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

export default function Login() {
  const { login } = useAuth();
  const [form, setForm] = useState({ email: "", password: "" });
  const [errors, setErrors] = useState({});

  function validate() {
    const e = {};
    if (!form.email.trim()) e.email = "Email is required";
    if (!form.password) e.password = "Password is required";
    setErrors(e);
    return Object.keys(e).length === 0;
  }

  function handleSubmit(e) {
    e.preventDefault();
    if (!validate()) return;
    login(form);
  }

  return (
    <section className="auth container" aria-labelledby="login-title">
      <div className="auth-card card">
        <h2 id="login-title">Login</h2>

        <form onSubmit={handleSubmit} noValidate>
          <label>
            <span>Email</span>
            <input
              type="email"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              aria-invalid={!!errors.email}
              aria-describedby="email-error"
            />
            {errors.email && <div className="field-error" id="email-error">{errors.email}</div>}
          </label>

          <label>
            <span>Password</span>
            <input
              type="password"
              value={form.password}
              onChange={(e) => setForm({ ...form, password: e.target.value })}
              aria-invalid={!!errors.password}
              aria-describedby="password-error"
            />
            {errors.password && <div className="field-error" id="password-error">{errors.password}</div>}
          </label>

          <div className="form-actions">
            <button type="submit" className="btn btn-primary">Login</button>
            <Link to="/auth/signup" className="btn btn-ghost">Create account</Link>
          </div>
        </form>
      </div>
    </section>
  );
}
