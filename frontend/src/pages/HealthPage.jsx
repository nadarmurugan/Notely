import React, { useEffect, useState } from "react";
import axios from "axios";
import { motion } from "framer-motion";

export default function HealthPage() {
  const [health, setHealth] = useState(null);
  const [pulse, setPulse] = useState(true);

  useEffect(() => {
    const fetchHealth = () => {
      axios.get("http://localhost:5000/api/health")
        .then(res => setHealth(res.data))
        .catch(err => console.error("System Offline", err));
    };

    fetchHealth();
    const interval = setInterval(fetchHealth, 10000); // Auto-refresh every 10s
    return () => clearInterval(interval);
  }, []);

  if (!health) return (
    <div className="health-loader">
      <div className="spinner-system"></div>
      <p>Pinging Server...</p>
    </div>
  );

  const stats = [
    { label: "Environment", value: "Production", icon: "fa-server", clr: "#10b981" },
    { label: "Node Runtime", value: health.node.version, icon: "fa-node-js", clr: "#818cf8" },
    { label: "Platform", value: "Cloud-Native", icon: "fa-cloud", clr: "#0ea5e9" }
  ];

  return (
    <div className="health-page-wrapper">
      <motion.div 
        className="health-container"
        initial={{ opacity: 0, scale: 0.98 }}
        animate={{ opacity: 1, scale: 1 }}
      >
        {/* --- System Header --- */}
        <header className="health-hero">
          <div className="hero-left">
            <span className="status-pill emerald">
              <span className="pulse-dot-emerald"></span> Core System Active
            </span>
            <h1>System <span className="name-highlight">Diagnostics</span></h1>
            <p>Real-time telemetry and server performance metrics.</p>
          </div>
          
          <div className="hero-right">
             <div className="uptime-card">
                <span className="uptime-label">SYSTEM UPTIME</span>
                <div className="uptime-value">{health.uptime}</div>
             </div>
          </div>
        </header>

        {/* --- Status Grid --- */}
        <div className="health-grid">
          {/* Main Status Card */}
          <motion.div whileHover={{ y: -5 }} className="status-main-card">
             <div className="card-bg-glow"></div>
             <div className="status-header">
                <div className="status-indicator">
                   <div className="inner-dot"></div>
                </div>
                <h3>Operational</h3>
             </div>
             <div className="status-msg">
                All systems are functioning within normal parameters.
             </div>
             <div className="latency-bar">
                <div className="bar-segment"></div>
                <div className="bar-segment"></div>
                <div className="bar-segment active"></div>
                <div className="bar-segment active"></div>
                <span className="latency-text">24ms Latency</span>
             </div>
          </motion.div>

          {/* Secondary Stats */}
          {stats.map((item, idx) => (
            <motion.div key={idx} whileHover={{ y: -5 }} className="metric-tile">
               <div className="tile-icon" style={{ color: item.clr }}>
                  <i className={`fa-solid ${item.icon}`}></i>
               </div>
               <div className="tile-info">
                  <span className="tile-label">{item.label}</span>
                  <span className="tile-value">{item.value}</span>
               </div>
            </motion.div>
          ))}
        </div>

        {/* --- Footer --- */}
        <footer className="health-footer">
          <div className="footer-line"></div>
          <div className="footer-content">
            <div className="dev-branding">
               <p>Maintained by <strong>Jeyamurugan Nadar</strong></p>
               <span className="masked-mail">mur***adar077@gmail.com</span>
            </div>
            <div className="version-tag">STABLE BUILD 4.0.2</div>
          </div>
        </footer>
      </motion.div>

      <style>{`
        .health-page-wrapper {
          min-height: 100vh;
          background: #000000;
          color: #ffffff;
          padding: 120px 5% 40px;
          font-family: 'Plus Jakarta Sans', sans-serif;
        }

        .health-container { max-width: 1000px; margin: 0 auto; }

        /* --- Hero --- */
        .health-hero { display: flex; justify-content: space-between; align-items: flex-end; margin-bottom: 50px; }
        .status-pill.emerald { background: rgba(16, 185, 129, 0.1); color: #10b981; }
        .pulse-dot-emerald { 
          width: 8px; height: 8px; background: #10b981; 
          border-radius: 50%; animation: pulse-emerald 1.5s infinite; 
        }

        @keyframes pulse-emerald {
          0% { transform: scale(1); opacity: 1; }
          70% { transform: scale(2); opacity: 0; }
          100% { transform: scale(1); opacity: 0; }
        }

        .health-hero h1 { font-size: 2.8rem; margin: 10px 0; letter-spacing: -1px; }
        .name-highlight { background: linear-gradient(90deg, #10b981, #3b82f6); -webkit-background-clip: text; -webkit-text-fill-color: transparent; }
        
        .uptime-card {
           background: rgba(255,255,255,0.03);
           padding: 15px 25px;
           border-radius: 20px;
           border: 1px solid rgba(255,255,255,0.08);
           text-align: right;
        }
        .uptime-label { font-size: 0.65rem; color: #64748b; letter-spacing: 2px; }
        .uptime-value { font-family: 'JetBrains Mono'; color: #10b981; font-size: 1.2rem; margin-top: 5px; }

        /* --- Grid --- */
        .health-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 20px;
        }

        .status-main-card {
          grid-column: span 3;
          background: rgba(30, 41, 59, 0.4);
          border: 1px solid rgba(255, 255, 255, 0.05);
          padding: 40px;
          border-radius: 32px;
          position: relative;
          overflow: hidden;
          margin-bottom: 10px;
        }

        .card-bg-glow {
           position: absolute; top: -50%; left: -10%; width: 40%; height: 200%;
           background: radial-gradient(circle, rgba(16, 185, 129, 0.1) 0%, transparent 70%);
           pointer-events: none;
        }

        .status-header { display: flex; align-items: center; gap: 15px; margin-bottom: 15px; }
        .status-indicator {
           width: 24px; height: 24px; border-radius: 50%;
           background: rgba(16, 185, 129, 0.2);
           display: grid; place-items: center;
        }
        .inner-dot { width: 10px; height: 10px; background: #10b981; border-radius: 50%; }
        .status-header h3 { font-size: 1.8rem; margin: 0; }
        .status-msg { color: #94a3b8; font-size: 1.1rem; margin-bottom: 30px; }

        .latency-bar { display: flex; align-items: center; gap: 6px; }
        .bar-segment { width: 4px; height: 16px; background: rgba(255,255,255,0.1); border-radius: 2px; }
        .bar-segment.active { background: #10b981; box-shadow: 0 0 10px #10b981; }
        .latency-text { margin-left: 10px; font-size: 0.8rem; color: #64748b; font-family: 'JetBrains Mono'; }

        .metric-tile {
          background: rgba(30, 41, 59, 0.4);
          padding: 25px;
          border-radius: 24px;
          border: 1px solid rgba(255, 255, 255, 0.05);
          display: flex;
          align-items: center;
          gap: 15px;
        }
        .tile-icon { font-size: 1.5rem; }
        .tile-label { display: block; font-size: 0.75rem; color: #64748b; text-transform: uppercase; }
        .tile-value { font-weight: 700; color: #f8fafc; font-size: 1rem; }

        /* --- Loader --- */
        .health-loader { height: 100vh; display: flex; flex-direction: column; align-items: center; justify-content: center; background: #0b0f1a; color: #64748b; }
        .spinner-system { width: 40px; height: 40px; border: 3px solid rgba(16, 185, 129, 0.1); border-top-color: #10b981; border-radius: 50%; animation: spin 1s linear infinite; margin-bottom: 20px; }
        @keyframes spin { to { transform: rotate(360deg); } }

        .health-footer { margin-top: 60px; }
        .footer-line { height: 1px; background: linear-gradient(90deg, transparent, rgba(16, 185, 129, 0.2), transparent); margin-bottom: 30px; }
        .footer-content { display: flex; justify-content: space-between; align-items: center; font-size: 0.85rem; color: #64748b; }
        .masked-mail { color: #10b981; font-family: 'JetBrains Mono'; }

        @media (max-width: 768px) {
           .health-grid { grid-template-columns: 1fr; }
           .status-main-card { grid-column: span 1; }
           .health-hero { flex-direction: column; align-items: flex-start; gap: 20px; }
        }
      `}</style>
    </div>
  );
}