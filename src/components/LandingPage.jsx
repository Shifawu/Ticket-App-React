import React from "react";
import { Link } from "react-router-dom";

export default function LandingPage() {
  return (
    <section className="landing" aria-labelledby="landing-title">
      <div className="hero" role="region" aria-label="Hero">
        <div className="hero-inner container">
          <div className="hero-content">
            <h1 id="landing-title">TicketPro — Manage support tickets with ease</h1>
            <p className="lead">Create, track, and resolve tickets. Built for Frontend Stage 2 — consistent across React, Vue, and Twig.</p>
            <div className="hero-cta">
              <Link to="/auth/signup" className="btn btn-primary">Get Started</Link>
              <Link to="/auth/login" className="btn btn-ghost">Login</Link>
            </div>
          </div>

          <div className="hero-art" aria-hidden>
            <div className="decor-circle decor-circle-1"></div>
            <div className="decor-circle decor-circle-2"></div>
          </div>
        </div>

        <svg className="hero-wave" viewBox="0 0 1440 120" preserveAspectRatio="none" aria-hidden>
          <path d="M0,32 C360,120 1080,0 1440,64 L1440 120 L0 120 Z" fill="#f4f7ff"></path>
        </svg>
      </div>

      <section className="features container" aria-label="Features">
        <div className="card">
          <h3>Fast Setup</h3>
          <p>Simulated authentication and local CRUD — no backend required.</p>
        </div>
        <div className="card">
          <h3>Responsive</h3>
          <p>Mobile-first layout with collapsible navigation and stacked cards on small screens.</p>
        </div>
        <div className="card">
          <h3>Accessible</h3>
          <p>Semantic HTML, focus states, and sufficient color contrast.</p>
        </div>
      </section>
    </section>
  );
}
