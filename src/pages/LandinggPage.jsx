import React, { useEffect, useState } from "react";
import "../styles/LandingPage.css";

const LandingPage = () => {
  const [scrolled, setScrolled] = useState(false);

  // Navbar background change on scroll
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="landing-container">
      {/* Navbar */}
      <header className={`navbar ${scrolled ? "scrolled" : ""}`}>
        <h1 className="logo">TicketPro</h1>
        <nav>
          <button className="btn login-btn">Login</button>
          <button className="btn get-started-btn">Get Started</button>
        </nav>
      </header>

      {/* Hero Section */}
      <section className="hero-section">
        {/* Decorative Circles */}
        <div className="circle circle1"></div>
        <div className="circle circle2"></div>

        <div className="hero-content">
          <h2>Manage Your Tickets with Ease</h2>
          <p>
            A simple and powerful ticket management system built to keep your
            workflow organized and efficient across teams.
          </p>
          <div className="hero-buttons">
            <button className="btn primary">Get Started</button>
            <button className="btn secondary">Learn More</button>
          </div>
        </div>

        <div className="hero-illustration">
          <img
            src="https://cdn-icons-png.flaticon.com/512/1048/1048953.png"
            alt="Ticket management illustration"
          />
        </div>

        {/* Decorative Wave */}
        <div className="wave"></div>
      </section>
    </div>
  );
};

export default LandingPage;



// import React from "react";
// import "../styles/LandinggPage.css";

// export default function LandingPage() {
//   return (
//     <div className="landing-page" lang="en">
//       <header className="site-header" role="banner">
//         <div className="container header-inner">
//           <div className="brand">
//             <a href="/" className="brand-link" aria-label="TicketPro home">
//               <span className="logo">TicketPro</span>
//             </a>
//           </div>

//           <nav className="site-nav" role="navigation" aria-label="Main">
//             <button className="btn nav-btn login-btn" type="button">Login</button>
//             <button className="btn nav-btn get-started-btn" type="button">Get Started</button>
//           </nav>
//         </div>
//       </header>

//       <main role="main">
//         {/* HERO */}
//         <section className="hero-section" aria-labelledby="hero-heading">
//           <div className="container hero-inner">
//             {/* decorative circles (visual only) */}
//             <div className="circle circle1" aria-hidden="true"></div>
//             <div className="circle circle2" aria-hidden="true"></div>

//             <div className="hero-left">
//               <h1 id="hero-heading" className="hero-title">
//                 Manage your tickets with clarity and speed
//               </h1>
//               <p className="hero-sub">
//                 TicketPro helps teams track issues, prioritize work, and resolve requests quickly — all from a single, simple interface.
//               </p>

//               <div className="hero-ctas">
//                 <button className="btn primary" type="button">Get Started</button>
//                 <button className="btn outline" type="button">Learn More</button>
//               </div>
//             </div>

//             <div className="hero-right" aria-hidden="false">
//               <img
//                 src="https://cdn-icons-png.flaticon.com/512/1048/1048953.png"
//                 alt="Illustration showing ticket management"
//                 className="hero-image"
//                 width="420"
//                 height="300"
//               />
//             </div>
//           </div>

//           {/* wave svg at the bottom of hero */}
//           <div className="hero-wave" aria-hidden="true">
//             {/* Inline SVG so it scales and is identical across frameworks */}
//             <svg viewBox="0 0 1440 220" preserveAspectRatio="none" role="img" focusable="false">
//               <path fill="#007bff" d="M0,160L60,176C120,192,240,224,360,229.3C480,235,600,213,720,197.3C840,181,960,171,1080,154.7C1200,139,1320,117,1380,106.7L1440,96V220H1380C1320,220,1200,220,1080,220C960,220,840,220,720,220C600,220,480,220,360,220C240,220,120,220,60,220H0Z"></path>
//             </svg>
//           </div>
//         </section>

//         {/* FEATURES */}
//         <section className="features-section" aria-labelledby="features-heading">
//           <div className="container section-inner">
//             <h2 id="features-heading" className="section-title">What you can do</h2>

//             <div className="features-grid" role="list">
//               <article className="feature-card" role="listitem" aria-labelledby="f1">
//                 <h3 id="f1" className="feature-title">Create Tickets</h3>
//                 <p className="feature-desc">Quickly add new tickets with title, status, description, and priority — validated on entry.</p>
//               </article>

//               <article className="feature-card" role="listitem" aria-labelledby="f2">
//                 <h3 id="f2" className="feature-title">Track Progress</h3>
//                 <p className="feature-desc">See open, in progress, and closed tickets at a glance on the dashboard.</p>
//               </article>

//               <article className="feature-card" role="listitem" aria-labelledby="f3">
//                 <h3 id="f3" className="feature-title">Edit & Resolve</h3>
//                 <p className="feature-desc">Edit ticket details inline or in a modal and mark issues resolved when work is done.</p>
//               </article>

//               <article className="feature-card" role="listitem" aria-labelledby="f4">
//                 <h3 id="f4" className="feature-title">Safe Access</h3>
//                 <p className="feature-desc">Dashboard and ticket pages are protected — only available when signed in (simulated via session token).</p>
//               </article>
//             </div>

//             <div className="features-cta">
//               <p className="small">Ready to try it?</p>
//               <button className="btn primary" type="button">Create an account</button>
//             </div>
//           </div>
//         </section>

//         {/* QUICK HOW IT WORKS */}
//         <section className="how-section" aria-labelledby="how-heading">
//           <div className="container section-inner">
//             <h2 id="how-heading" className="section-title">How it works</h2>

//             <ol className="how-steps">
//               <li>
//                 <strong>Sign up / Log in</strong>
//                 <p>Use the example account in the README or create a new one (simulated client-side session).</p>
//               </li>
//               <li>
//                 <strong>Create tickets</strong>
//                 <p>Add ticket title and status — title and status are required fields.</p>
//               </li>
//               <li>
//                 <strong>Manage and resolve</strong>
//                 <p>Edit, update status to <code>in_progress</code> or <code>closed</code>, or delete when done.</p>
//               </li>
//             </ol>
//           </div>
//         </section>
//       </main>

//       {/* FOOTER */}
//       <footer className="site-footer" role="contentinfo">
//         <div className="container footer-inner">
//           <div className="foot-left">
//             <p className="muted">© {new Date().getFullYear()} TicketPro — Built for the Frontend Stage 2 task</p>
//           </div>

//           <nav className="foot-links" aria-label="Footer links">
//             <a href="#privacy" className="foot-link">Privacy</a>
//             <a href="#contact" className="foot-link">Contact</a>
//             <a href="#about" className="foot-link">About</a>
//           </nav>
//         </div>
//       </footer>
//     </div>
//   );
// }
