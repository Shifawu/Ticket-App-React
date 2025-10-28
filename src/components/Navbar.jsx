// src/components/Navbar.jsx
import React, { useState } from "react";
import { NavLink } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const { isAuthenticated, user, logout } = useAuth();

  const toggle = () => setOpen((s) => !s);
  const close = () => setOpen(false);

  return (
    <header className="site-header" role="banner">
      <div className="container header-inner">
        <div className="brand">
          <NavLink to="/" className="brand-link" onClick={close}>
            <strong>TicketPro</strong>
          </NavLink>
        </div>

        <button
          className={`menu-toggle`}
          aria-label="Toggle navigation menu"
          aria-expanded={open}
          onClick={toggle}
        >
          <span className="menu-bar" aria-hidden></span>
          <span className="menu-bar" aria-hidden></span>
          <span className="menu-bar" aria-hidden></span>
        </button>

        <nav className={`main-nav ${open ? "open" : ""}`} aria-label="Main navigation">
          <NavLink to="/" end className={({ isActive }) => (isActive ? "nav-link active-link" : "nav-link")} onClick={close}>
            Home
          </NavLink>

          {!isAuthenticated && (
            <>
              <NavLink to="/auth/login" className={({ isActive }) => (isActive ? "nav-link active-link" : "nav-link")} onClick={close}>
                Login
              </NavLink>
              <NavLink to="/auth/signup" className={({ isActive }) => (isActive ? "nav-link active-link" : "nav-link")} onClick={close}>
                Get Started
              </NavLink>
            </>
          )}

          {isAuthenticated && (
            <>
              <NavLink to="/dashboard" className={({ isActive }) => (isActive ? "nav-link active-link" : "nav-link")} onClick={close}>
                Dashboard
              </NavLink>
              <NavLink to="/tickets" className={({ isActive }) => (isActive ? "nav-link active-link" : "nav-link")} onClick={close}>
                Tickets
              </NavLink>
              <button className="nav-link btn-link" onClick={() => { logout(); close(); }}>
                Logout
              </button>
              <span className="user-pill" aria-hidden>{user?.name}</span>
            </>
          )}
        </nav>
      </div>
    </header>
  );
}
