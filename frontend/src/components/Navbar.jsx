import React, { useState, useEffect, useCallback } from "react";
import { Link, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";

/** * NAVIGATION CONFIGURATION
 * Centralized data for easy maintenance
 */
const NAV_ITEMS = [
  { path: "/", label: "Dashboard", icon: "fa-th-large", color: "#6366f1", desc: "Overview of your workspace" },
  { path: "/notes", label: "Notes", icon: "fa-feather-pointed", color: "#f59e0b", desc: "Draft and manage ideas" },
  { path: "/archive", label: "Archive", icon: "fa-box-open", color: "#10b981", desc: "Stored records and history" },
  { path: "/inspiration", label: "Zen",  icon: "fa-quote-left",  color: "#ef4444", desc: "Daily wisdom and inspiration"}
  //  { path: "/health", label: "Health", icon: "fa-heart-pulse", color: "#ef4444", desc: "Vitality and system status" },

];

export default function Navbar() {
  const { pathname } = useLocation();
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  // Optimized Scroll Handler (Throttle equivalent)
  useEffect(() => {
    const handleScroll = () => {
      const offset = window.scrollY > 50;
      if (isScrolled !== offset) setIsScrolled(offset);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [isScrolled]);

  // Lock body scroll when menu is open
  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "unset";
  }, [isOpen]);

  const toggleMenu = useCallback(() => setIsOpen(prev => !prev), []);

  return (
    <>
      <header 
        className={`nav-root ${isScrolled ? "nav-sticky" : ""} ${isOpen ? "nav-open" : ""}`}
      >
        <div className="nav-container">
          {/* 1. BRAND SECTION */}
          <Link to="/" className="brand-group" onClick={() => setIsOpen(false)}>
            <div className="brand-logo">
              <i className="fa-solid fa-ghost"></i>
              <div className="logo-glow"></div>
            </div>
            <div className="brand-meta">
              <span className="brand-name">NOTELY</span>
              <span className="brand-version">v2.0.4 PRO</span>
            </div>
          </Link>

          {/* 2. DESKTOP NAVIGATION (Centered) */}
          <nav className="desktop-links">
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className={`nav-pill ${pathname === item.path ? "active" : ""}`}
                style={{ "--accent": item.color }}
              >
                <i className={`fa-solid ${item.icon}`}></i>
                <span>{item.label}</span>
                {pathname === item.path && (
                  <motion.div layoutId="pill-bg" className="active-indicator" />
                )}
              </Link>
            ))}
          </nav>

          {/* 3. ACTION BAR */}
          <div className="nav-utils">
            <button className="btn-action-plus" title="Create New">
              <i className="fa-solid fa-plus"></i>
            </button>
            
            <button 
              className={`menu-trigger ${isOpen ? "is-active" : ""}`} 
              onClick={toggleMenu}
              aria-label="Toggle Menu"
            >
              <div className="hamburger">
                <span></span>
                <span></span>
              </div>
            </button>
          </div>
        </div>
      </header>

      {/* 4. FULLSCREEN OVERLAY (Framer Motion) */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ clipPath: 'circle(0% at 92% 5%)' }}
            animate={{ clipPath: 'circle(150% at 92% 5%)' }}
            exit={{ clipPath: 'circle(0% at 92% 5%)' }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="full-nav-overlay"
          >
            <div className="overlay-inner">
              <motion.p 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="section-label"
              >
                EXPLORE PLATFORM
              </motion.p>

              <div className="nav-grid">
                {NAV_ITEMS.map((item, idx) => (
                  <motion.div
                    key={item.path}
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4 + idx * 0.1 }}
                  >
                    <Link 
                      to={item.path} 
                      className="nav-card"
                      onClick={() => setIsOpen(false)}
                      style={{ "--item-clr": item.color }}
                    >
                      <div className="card-icon-box">
                        <i className={`fa-solid ${item.icon}`}></i>
                      </div>
                      <div className="card-text">
                        <h3>{item.label}</h3>
                        <p>{item.desc}</p>
                      </div>
                      <i className="fa-solid fa-arrow-right-long arrow-icon"></i>
                    </Link>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;600;800&family=JetBrains+Mono:wght@500&display=swap');

        :root {
          --bg-glass: rgba(10, 10, 12, 0.75);
          --border-glass: rgba(255, 255, 255, 0.08);
          --font-main: 'Plus Jakarta Sans', sans-serif;
          --font-mono: 'JetBrains Mono', monospace;
          --ease-out: cubic-bezier(0.16, 1, 0.3, 1);
        }

        /* --- Root Navigation Layout --- */
        .nav-root {
          position: fixed;
          top: 24px;
          left: 50%;
          transform: translateX(-50%);
          width: 90%;
          max-width: 1200px;
          height: 72px;
          z-index: 10000;
          transition: all 0.5s var(--ease-out);
        }

        .nav-sticky {
          top: 12px;
          width: 95%;
          height: 64px;
        }

        .nav-container {
          position: relative;
          height: 100%;
          background: var(--bg-glass);
          backdrop-filter: blur(24px) saturate(160%);
          -webkit-backdrop-filter: blur(24px) saturate(160%);
          border: 1px solid var(--border-glass);
          border-radius: 24px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 0 10px 0 24px;
          box-shadow: 0 20px 40px rgba(0,0,0,0.3);
        }

        /* --- Brand --- */
        .brand-group {
          display: flex;
          align-items: center;
          gap: 14px;
          text-decoration: none;
        }

        .brand-logo {
          position: relative;
          width: 42px;
          height: 42px;
          background: #fff;
          color: #000;
          border-radius: 12px;
          display: grid;
          place-items: center;
          font-size: 1.2rem;
          box-shadow: 0 4px 15px rgba(255,255,255,0.2);
        }

        .logo-glow {
          position: absolute;
          inset: -2px;
          background: linear-gradient(45deg, #6366f1, #ef4444);
          z-index: -1;
          filter: blur(8px);
          opacity: 0;
          transition: 0.3s;
        }
        .brand-group:hover .logo-glow { opacity: 0.6; }

        .brand-meta { display: flex; flex-direction: column; }
        .brand-name { font-weight: 800; font-size: 1.3rem; letter-spacing: -0.5px; color: #fff; }
        .brand-version { font-family: var(--font-mono); font-size: 0.6rem; color: #555; }

        /* --- Desktop Menu --- */
        .desktop-links {
          display: flex;
          gap: 6px;
          background: rgba(255,255,255,0.03);
          padding: 6px;
          border-radius: 18px;
        }

        .nav-pill {
          position: relative;
          padding: 10px 18px;
          display: flex;
          align-items: center;
          gap: 8px;
          text-decoration: none;
          color: #94a3b8;
          font-size: 0.85rem;
          font-weight: 600;
          transition: 0.3s;
        }

        .nav-pill:hover { color: #fff; }
        .nav-pill.active { color: #fff; }

        .active-indicator {
          position: absolute;
          inset: 0;
          background: rgba(255,255,255,0.08);
          border-radius: 12px;
          z-index: -1;
          border: 1px solid rgba(255,255,255,0.1);
        }

        .nav-pill.active i { color: var(--accent); }

        /* --- Utils & Plus Button --- */
        .nav-utils { display: flex; align-items: center; gap: 12px; }

        .btn-action-plus {
          width: 44px;
          height: 44px;
          background: #fff;
          border: none;
          border-radius: 14px;
          cursor: pointer;
          font-size: 1.1rem;
          transition: 0.4s var(--ease-out);
        }
        .btn-action-plus:hover { transform: scale(1.1) rotate(90deg); filter: drop-shadow(0 0 10px #fff); }

        /* --- Menu Trigger --- */
        .menu-trigger {
          width: 48px;
          height: 48px;
          background: rgba(255,255,255,0.05);
          border: 1px solid var(--border-glass);
          border-radius: 14px;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .hamburger { width: 20px; height: 2px; position: relative; }
        .hamburger span {
          position: absolute;
          width: 100%;
          height: 100%;
          background: #fff;
          transition: 0.3s;
        }
        .hamburger span:nth-child(1) { top: -4px; width: 14px; right: 0; }
        .hamburger span:nth-child(2) { top: 4px; }

        .menu-trigger.is-active .hamburger span:nth-child(1) { transform: rotate(45deg); width: 20px; top: 0; }
        .menu-trigger.is-active .hamburger span:nth-child(2) { transform: rotate(-45deg); top: 0; }

        /* --- Fullscreen Overlay --- */
        .full-nav-overlay {
          position: fixed;
          inset: 0;
          background: #08080a;
          z-index: 9999;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 2rem;
        }

        .overlay-inner { width: 100%; max-width: 900px; }

        .section-label {
          font-family: var(--font-mono);
          color: #334155;
          letter-spacing: 6px;
          font-size: 0.75rem;
          margin-bottom: 40px;
        }

        .nav-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 20px; }

        .nav-card {
          background: #111114;
          padding: 32px;
          border-radius: 28px;
          border: 1px solid #1e293b;
          text-decoration: none;
          display: flex;
          align-items: center;
          gap: 24px;
          transition: 0.4s var(--ease-out);
        }

        .nav-card:hover {
          background: #16161a;
          border-color: var(--item-clr);
          transform: translateY(-5px);
          box-shadow: 0 20px 40px rgba(0,0,0,0.4);
        }

        .card-icon-box {
          width: 60px;
          height: 60px;
          background: rgba(255,255,255,0.03);
          border-radius: 18px;
          display: grid;
          place-items: center;
          font-size: 1.6rem;
          color: var(--item-clr);
          transition: 0.3s;
        }
        .nav-card:hover .card-icon-box { background: var(--item-clr); color: #fff; }

        .card-text h3 { color: #fff; margin: 0 0 4px 0; font-size: 1.25rem; }
        .card-text p { color: #64748b; margin: 0; font-size: 0.85rem; }

        .arrow-icon { margin-left: auto; color: #334155; transition: 0.3s; }
        .nav-card:hover .arrow-icon { color: #fff; transform: translateX(5px); }

        /* --- Responsive --- */
        @media (max-width: 900px) {
          .desktop-links { display: none; }
          .nav-grid { grid-template-columns: 1fr; }
          .nav-root { top: 15px; width: 94%; }
          .brand-version { display: none; }
        }
      `}</style>
    </>
  );
}