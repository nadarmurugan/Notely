import React, { useEffect, useState } from "react";
import { getNotes, getArchived } from "../../api/notesApi";
import { motion } from "framer-motion";

export default function Dashboard() {
  const [stats, setStats] = useState({ total: 0, archived: 0, loading: true });
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    // Real-time clock update
    const timer = setInterval(() => setTime(new Date()), 1000);

    async function load() {
      try {
        const notes = await getNotes();
        const archived = await getArchived();
        setStats({
          total: notes.data.data.length,
          archived: archived.data.data.length,
          loading: false
        });
      } catch (error) {
        console.error("Failed to fetch stats", error);
        setStats(prev => ({ ...prev, loading: false }));
      }
    }
    load();
    return () => clearInterval(timer);
  }, []);

  // Formatting Logic
  const formattedTime = time.toLocaleTimeString('en-US', { 
    hour: '2-digit', 
    minute: '2-digit', 
    second: '2-digit',
    hour12: true 
  });
  
  const formattedDate = time.toLocaleDateString('en-US', { 
    weekday: 'long', 
    month: 'long', 
    day: 'numeric', 
    year: 'numeric' 
  });

  const getGreeting = () => {
    const hour = time.getHours();
    if (hour < 12) return "Good Morning";
    if (hour < 18) return "Good Afternoon";
    return "Good Evening";
  };

  const containerVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { 
      opacity: 1, 
      y: 0, 
      transition: { staggerChildren: 0.1, delayChildren: 0.2 } 
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, scale: 0.95 },
    visible: { opacity: 1, scale: 1, transition: { duration: 0.5 } }
  };

  const statItems = [
    { label: "Total Notes", value: stats.total, icon: "fa-pencil", clr: "#6366f1", sub: "Active drafts" },
    { label: "Archived", value: stats.archived, icon: "fa-box-archive", clr: "#f59e0b", sub: "Saved for later" },
    { label: "System Status", value: "Online", icon: "fa-circle-check", clr: "#10b981", sub: "Synced with Cloud" }
  ];

  return (
    <div className="dashboard-wrapper">
      <motion.div 
        className="dashboard-content"
        initial="hidden"
        animate="visible"
        variants={containerVariants}
      >
        {/* --- Header Section --- */}
        <header className="hero-section">
          <div className="hero-left">
            <motion.span variants={cardVariants} className="status-pill">
              <span className="pulse-dot"></span> System Live
            </motion.span>
            <motion.h1 variants={cardVariants}>
              {getGreeting()}, <span className="name-highlight"></span>
            </motion.h1>
            <motion.p variants={cardVariants}>
              Capture your thoughts and organize your workflow seamlessly.
            </motion.p>
          </div>

          <div className="hero-right">
            <div className="clock-glass">
              <div className="time-string">{formattedTime}</div>
              <div className="date-string">{formattedDate}</div>
            </div>
          </div>
        </header>

        {/* --- Stats Grid --- */}
        <div className="stats-grid">
          {statItems.map((item, i) => (
            <motion.div 
              key={i} 
              variants={cardVariants} 
              className="stat-card"
              whileHover={{ y: -8, boxShadow: `0 20px 40px -20px ${item.clr}60` }}
            >
              <div className="stat-icon" style={{ background: `${item.clr}20`, color: item.clr }}>
                <i className={`fa-solid ${item.icon}`}></i>
              </div>
              <div className="stat-info">
                <span className="stat-label">{item.label}</span>
                <h2 className="stat-value">
                  {stats.loading && item.label !== "System Status" ? "..." : item.value}
                </h2>
                <span className="stat-subtext">{item.sub}</span>
              </div>
            </motion.div>
          ))}
        </div>

        {/* --- Quick Actions / Footer --- */}
        <footer className="dashboard-footer">
          <div className="footer-line"></div>
          <div className="footer-content">
            <div className="dev-info">
              <p>Developed by <strong>Jeyamurugan Nadar</strong></p>
              <a href="mailto:murugannadar077@gmail.com" className="email-link">
  <i className="fa-solid fa-user-shield"></i> mur***adar077@gmail.com
</a>
            </div>
            <div className="platform-tag">Notely v2.0</div>
          </div>
        </footer>
      </motion.div>

      <style>{`
        .dashboard-wrapper {
          min-height: 100vh;
          background: #000000;
          color: #ffffff;
          padding: 120px 5% 40px; /* Top padding for your existing Navbar */
          font-family: 'Plus Jakarta Sans', sans-serif;
        }

        .dashboard-content {
          max-width: 1200px;
          margin: 0 auto;
        }

        /* --- Hero Section --- */
        .hero-section {
          display: flex;
          justify-content: space-between;
          align-items: flex-end;
          margin-bottom: 60px;
          gap: 30px;
        }

        .status-pill {
          background: rgba(16, 185, 129, 0.1);
          color: #10b981;
          padding: 6px 14px;
          border-radius: 100px;
          font-size: 0.75rem;
          font-weight: 700;
          text-transform: uppercase;
          display: flex;
          align-items: center;
          gap: 8px;
          width: fit-content;
        }

        .pulse-dot {
          width: 8px;
          height: 8px;
          background: #10b981;
          border-radius: 50%;
          animation: pulse 1.5s infinite;
        }

        @keyframes pulse {
          0% { transform: scale(1); opacity: 1; }
          70% { transform: scale(2); opacity: 0; }
          100% { transform: scale(1); opacity: 0; }
        }

        .hero-left h1 {
          font-size: clamp(2rem, 5vw, 3rem);
          margin: 15px 0 10px;
          letter-spacing: -1px;
        }

        .name-highlight {
          background: linear-gradient(90deg, #6366f1, #a855f7);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }

        .hero-left p {
          color: #94a3b8;
          font-size: 1.1rem;
        }

        /* --- Clock Glass --- */
        .clock-glass {
          background: rgba(255, 255, 255, 0.03);
          backdrop-filter: blur(15px);
          border: 1px solid rgba(255, 255, 255, 0.08);
          padding: 25px 40px;
          border-radius: 24px;
          text-align: right;
        }

        .time-string {
          font-family: 'JetBrains Mono', monospace;
          font-size: 2.2rem;
          font-weight: 700;
          color: #fff;
        }

        .date-string {
          color: #6366f1;
          font-size: 0.9rem;
          font-weight: 500;
          margin-top: 5px;
        }

        /* --- Stats Grid --- */
        .stats-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
          gap: 25px;
          margin-bottom: 60px;
        }

        .stat-card {
          background: rgba(30, 41, 59, 0.4);
          border: 1px solid rgba(255, 255, 255, 0.05);
          padding: 30px;
          border-radius: 28px;
          display: flex;
          align-items: center;
          gap: 20px;
          transition: all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);
        }

        .stat-icon {
          width: 60px;
          height: 60px;
          border-radius: 18px;
          display: grid;
          place-items: center;
          font-size: 1.4rem;
        }

        .stat-label {
          color: #64748b;
          font-size: 0.85rem;
          font-weight: 600;
          text-transform: uppercase;
        }

        .stat-value {
          font-size: 2rem;
          margin: 4px 0;
          font-weight: 800;
        }

        .stat-subtext {
          font-size: 0.75rem;
          color: #475569;
        }

        /* --- Footer --- */
        .dashboard-footer {
          margin-top: 100px;
        }

        .footer-line {
          height: 1px;
          background: linear-gradient(90deg, transparent, rgba(99, 102, 241, 0.2), transparent);
          margin-bottom: 30px;
        }

        .footer-content {
          display: flex;
          justify-content: space-between;
          align-items: center;
          color: #64748b;
          font-size: 0.9rem;
        }

        .dev-info strong { color: #cbd5e1; }
        
        .email-link {
          display: flex;
          align-items: center;
          gap: 8px;
          color: #6366f1;
          text-decoration: none;
          margin-top: 5px;
          font-size: 0.85rem;
          transition: opacity 0.2s;
        }

        .email-link:hover { opacity: 0.8; }

        .platform-tag {
          font-family: 'JetBrains Mono', monospace;
          background: rgba(255,255,255,0.05);
          padding: 4px 12px;
          border-radius: 6px;
          font-size: 0.7rem;
        }

        @media (max-width: 768px) {
          .hero-section { flex-direction: column; align-items: flex-start; }
          .clock-glass { text-align: left; width: 100%; padding: 20px; }
          .footer-content { flex-direction: column; gap: 20px; text-align: center; }
        }
      `}</style>
    </div>
  );
}