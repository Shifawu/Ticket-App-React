import React, { useState } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

export default function Signup() {
  const { signup } = useAuth();
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [errors, setErrors] = useState({});

  function validate() {
    const e = {};
    if (!form.name.trim()) e.name = "Name is required";
    if (!form.email.trim()) e.email = "Email is required";
    if (!form.password || form.password.length < 6) e.password = "Password must be at least 6 characters";
    setErrors(e);
    return Object.keys(e).length === 0;
  }

  function handleSubmit(ev) {
    ev.preventDefault();
    if (!validate()) return;
    const ok = signup(form);
    if (ok) {
      setForm({ name: "", email: "", password: "" });
    }
  }

  return (
    <section className="auth container" aria-labelledby="signup-title">
      <div className="auth-card card">
        <h2 id="signup-title">Create Account</h2>

        <form onSubmit={handleSubmit} noValidate>
          <label>
            <span>Full name</span>
            <input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
            {errors.name && <div className="field-error">{errors.name}</div>}
          </label>

          <label>
            <span>Email</span>
            <input type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
            {errors.email && <div className="field-error">{errors.email}</div>}
          </label>

          <label>
            <span>Password</span>
            <input type="password" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} />
            {errors.password && <div className="field-error">{errors.password}</div>}
          </label>

          <div className="form-actions">
            <button type="submit" className="btn btn-primary">Sign up</button>
            <Link to="/auth/login" className="btn btn-ghost">Have an account?</Link>
          </div>
        </form>
      </div>
    </section>
  );
}
