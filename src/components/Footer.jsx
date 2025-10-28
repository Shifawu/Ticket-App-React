// src/components/Footer.jsx
import React from "react";

export default function Footer() {
  return (
    <footer className="site-footer" role="contentinfo">
      <div className="container footer-inner">
        <p>© {new Date().getFullYear()} TicketPro — Frontend Stage 2 Task</p>
      </div>
    </footer>
  );
}
