import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function InspirationPage() {
  const [quote, setQuote] = useState({
    text: "The best way to predict the future is to invent it.",
    author: "Alan Kay"
  });
  const [loading, setLoading] = useState(false);
  const [favoriteQuotes, setFavoriteQuotes] = useState([]);

  const fetchQuote = async () => {
    setLoading(true);
    try {
      const response = await fetch("https://api.quotable.io/random");
      const data = await response.json();
      if (response.ok) {
        setQuote({ text: data.content, author: data.author });
      }
    } catch (error) {
      console.error("Error fetching quote:", error);
      const fallbacks = [
        { text: "Quality is not an act, it is a habit.", author: "Aristotle" },
        { text: "Stay hungry, stay foolish.", author: "Steve Jobs" },
        { text: "The only way to do great work is to love what you do.", author: "Steve Jobs" },
        { text: "Creativity is intelligence having fun.", author: "Albert Einstein" }
      ];
      setQuote(fallbacks[Math.floor(Math.random() * fallbacks.length)]);
    } finally {
      setTimeout(() => setLoading(false), 600);
    }
  };

  const saveToFavorites = () => {
    if (!favoriteQuotes.some(q => q.text === quote.text)) {
      setFavoriteQuotes([...favoriteQuotes, quote]);
    }
  };

  return (
    <div className="inspiration-page-wrapper">
      <motion.div 
        className="inspiration-container"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        {/* --- Header with ArchivePage styling --- */}
        <header className="inspiration-hero">
          <div className="hero-left">
            <span className="status-pill amber">
              <span className="pulse-dot-amber"></span>
              Zen Sanctuary
            </span>
            <h1>
              Daily <span className="name-highlight">Wisdom</span>
            </h1>
            <p className="hero-description">
              Curated thoughts to elevate your creative flow
            </p>
          </div>
          <div className="hero-right">
            <div className="stats-badge">
              <i className="fa-solid fa-quote-right"></i>
              <span>{favoriteQuotes.length} Saved</span>
            </div>
          </div>
        </header>

        {/* --- Main Quote Card --- */}
        <main className="inspiration-main">
          <motion.div 
            className="zen-master-card"
            initial={{ scale: 0.98 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2 }}
          >
            {/* Decorative Elements */}
            <div className="card-glow"></div>
            <div className="card-pattern"></div>
            
            <div className="quote-badge">
              <i className="fa-solid fa-feather"></i>
              <span>Thought of the moment</span>
            </div>

            <AnimatePresence mode="wait">
              {loading ? (
                <motion.div 
                  key="loader"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="quote-loader"
                >
                  <div className="spinner-amber"></div>
                  <p>Channeling wisdom...</p>
                </motion.div>
              ) : (
                <motion.div 
                  key="quote"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  className="quote-content"
                >
                  <div className="quote-mark">
                    <i className="fa-solid fa-quote-left"></i>
                  </div>
                  
                  <p className="quote-text">"{quote.text}"</p>
                  
                  <div className="quote-author">
                    <div className="author-line"></div>
                    <span>— {quote.author}</span>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Action Bar */}
            <div className="quote-actions">
              <button 
                className="action-btn primary"
                onClick={fetchQuote}
                disabled={loading}
              >
                <i className={`fa-solid fa-arrows-rotate ${loading ? 'fa-spin' : ''}`}></i>
                <span>New Quote</span>
              </button>
              
              <button 
                className="action-btn secondary"
                onClick={saveToFavorites}
                disabled={loading}
              >
                <i className="fa-regular fa-bookmark"></i>
                <span>Save</span>
              </button>
              
              <button 
                className="action-btn icon-only"
                onClick={() => navigator.clipboard?.writeText(`"${quote.text}" — ${quote.author}`)}
                title="Copy to clipboard"
              >
                <i className="fa-regular fa-copy"></i>
              </button>
            </div>
          </motion.div>

          {/* --- Saved Quotes Grid (if any) --- */}
          {favoriteQuotes.length > 0 && (
            <motion.div 
              className="saved-quotes-section"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
            >
              <div className="section-header">
                <h2>
                  <i className="fa-solid fa-layer-group"></i>
                  Saved Wisdom
                </h2>
                <span className="quote-count">{favoriteQuotes.length} items</span>
              </div>

              <div className="quotes-grid">
                {favoriteQuotes.map((savedQuote, index) => (
                  <motion.div 
                    key={index}
                    className="saved-quote-card"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.1 * index }}
                    whileHover={{ y: -2 }}
                  >
                    <i className="fa-solid fa-quote-right quote-icon"></i>
                    <p className="saved-quote-text">{savedQuote.text}</p>
                    <span className="saved-quote-author">— {savedQuote.author}</span>
                    <button 
                      className="remove-quote"
                      onClick={() => setFavoriteQuotes(favoriteQuotes.filter((_, i) => i !== index))}
                      title="Remove"
                    >
                      <i className="fa-regular fa-trash-can"></i>
                    </button>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}
        </main>

        {/* --- Footer matching ArchivePage --- */}
        <footer className="inspiration-footer">
          <div className="footer-line"></div>
          <div className="footer-content">
            <p>Developed by <strong>Jeyamurugan Nadar</strong></p>
            <span className="masked-mail">mur***adar077@gmail.com</span>
          </div>
        </footer>
      </motion.div>

      <style>{`
        /* Base Styles - Matching ArchivePage */
        .inspiration-page-wrapper {
          min-height: 100vh;
          background: #000000;
          color: #ffffff;
          padding: 120px 5% 40px;
          font-family: 'Plus Jakarta Sans', sans-serif;
        }

        .inspiration-container {
          max-width: 1200px;
          margin: 0 auto;
        }

        /* Hero Section */
        .inspiration-hero {
          display: flex;
          justify-content: space-between;
          align-items: flex-end;
          margin-bottom: 60px;
        }

        .status-pill.amber {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          background: rgba(245, 158, 11, 0.1);
          color: #f59e0b;
          padding: 6px 14px;
          border-radius: 40px;
          font-size: 0.75rem;
          font-weight: 600;
          letter-spacing: 0.5px;
          border: 1px solid rgba(245, 158, 11, 0.2);
        }

        .pulse-dot-amber {
          width: 8px;
          height: 8px;
          background: #f59e0b;
          border-radius: 50%;
          animation: pulse-amber 1.5s infinite;
        }

        @keyframes pulse-amber {
          0% { transform: scale(1); opacity: 1; box-shadow: 0 0 0 0 rgba(245, 158, 11, 0.7); }
          70% { transform: scale(1.5); opacity: 0; box-shadow: 0 0 0 10px rgba(245, 158, 11, 0); }
          100% { transform: scale(1); opacity: 0; }
        }

        .inspiration-hero h1 {
          font-size: 2.8rem;
          margin: 15px 0 10px;
          letter-spacing: -1px;
          line-height: 1.2;
        }

        .name-highlight {
          background: linear-gradient(90deg, #f59e0b, #ef4444);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }

        .hero-description {
          color: #94a3b8;
          font-size: 1rem;
        }

        .stats-badge {
          display: flex;
          align-items: center;
          gap: 8px;
          background: rgba(255, 255, 255, 0.03);
          border: 1px solid rgba(255, 255, 255, 0.05);
          padding: 8px 16px;
          border-radius: 40px;
          color: #94a3b8;
          font-size: 0.85rem;
          backdrop-filter: blur(10px);
        }

        .stats-badge i {
          color: #f59e0b;
        }

        /* Main Quote Card */
        .inspiration-main {
          display: flex;
          flex-direction: column;
          gap: 60px;
        }

        .zen-master-card {
          position: relative;
          background: rgba(28, 39, 56, 0.4);
          backdrop-filter: blur(12px);
          -webkit-backdrop-filter: blur(12px);
          border: 1px solid rgba(255, 255, 255, 0.05);
          border-radius: 32px;
          padding: 60px;
          overflow: hidden;
          transition: border-color 0.3s;
        }

        .zen-master-card:hover {
          border-color: rgba(245, 158, 11, 0.3);
        }

        .card-glow {
          position: absolute;
          top: -50%;
          left: -50%;
          width: 200%;
          height: 200%;
          background: radial-gradient(circle at center, rgba(245, 158, 11, 0.1) 0%, transparent 70%);
          opacity: 0.5;
          animation: rotate 20s linear infinite;
        }

        .card-pattern {
          position: absolute;
          inset: 0;
          background-image: radial-gradient(rgba(255, 255, 255, 0.03) 1px, transparent 1px);
          background-size: 30px 30px;
          pointer-events: none;
        }

        @keyframes rotate {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }

        .quote-badge {
          position: relative;
          display: inline-flex;
          align-items: center;
          gap: 8px;
          background: rgba(245, 158, 11, 0.1);
          border: 1px solid rgba(245, 158, 11, 0.2);
          padding: 6px 14px;
          border-radius: 40px;
          color: #f59e0b;
          font-size: 0.75rem;
          font-weight: 600;
          margin-bottom: 40px;
          z-index: 2;
        }

        .quote-loader {
          text-align: center;
          padding: 80px 0;
        }

        .spinner-amber {
          width: 50px;
          height: 50px;
          margin: 0 auto 20px;
          border: 3px solid rgba(245, 158, 11, 0.1);
          border-top-color: #f59e0b;
          border-radius: 50%;
          animation: spin 1s linear infinite;
        }

        .quote-content {
          position: relative;
          z-index: 2;
          text-align: center;
        }

        .quote-mark {
          font-size: 3rem;
          color: #f59e0b;
          opacity: 0.2;
          margin-bottom: 20px;
        }

        .quote-text {
          font-size: 2rem;
          line-height: 1.5;
          color: #ffffff;
          font-weight: 500;
          margin-bottom: 30px;
          max-width: 800px;
          margin-left: auto;
          margin-right: auto;
          letter-spacing: -0.5px;
        }

        .quote-author {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 15px;
          color: #94a3b8;
          font-size: 1rem;
          font-weight: 500;
        }

        .author-line {
          width: 40px;
          height: 2px;
          background: linear-gradient(90deg, transparent, #f59e0b, transparent);
        }

        /* Action Buttons */
        .quote-actions {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 12px;
          margin-top: 50px;
          position: relative;
          z-index: 2;
        }

        .action-btn {
          display: flex;
          align-items: center;
          gap: 8px;
          padding: 12px 24px;
          border-radius: 16px;
          font-size: 0.9rem;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.3s cubic-bezier(0.16, 1, 0.3, 1);
          border: 1px solid transparent;
        }

        .action-btn.primary {
          background: #f59e0b;
          color: #000000;
          border: none;
        }

        .action-btn.primary:hover:not(:disabled) {
          transform: translateY(-2px);
          box-shadow: 0 10px 20px -5px rgba(245, 158, 11, 0.5);
        }

        .action-btn.secondary {
          background: rgba(255, 255, 255, 0.05);
          color: #ffffff;
          border: 1px solid rgba(255, 255, 255, 0.1);
        }

        .action-btn.secondary:hover:not(:disabled) {
          background: rgba(255, 255, 255, 0.1);
          border-color: #f59e0b;
        }

        .action-btn.icon-only {
          padding: 12px;
          background: rgba(255, 255, 255, 0.05);
          color: #94a3b8;
        }

        .action-btn.icon-only:hover {
          color: #ffffff;
          background: rgba(255, 255, 255, 0.1);
        }

        .action-btn:disabled {
          opacity: 0.5;
          cursor: not-allowed;
        }

        /* Saved Quotes Section */
        .saved-quotes-section {
          margin-top: 20px;
        }

        .section-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 25px;
        }

        .section-header h2 {
          display: flex;
          align-items: center;
          gap: 10px;
          font-size: 1.2rem;
          color: #94a3b8;
          font-weight: 600;
        }

        .section-header i {
          color: #f59e0b;
        }

        .quote-count {
          background: rgba(245, 158, 11, 0.1);
          color: #f59e0b;
          padding: 4px 10px;
          border-radius: 20px;
          font-size: 0.75rem;
          font-weight: 600;
        }

        .quotes-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
          gap: 20px;
        }

        .saved-quote-card {
          position: relative;
          background: rgba(28, 39, 56, 0.3);
          backdrop-filter: blur(8px);
          border: 1px solid rgba(255, 255, 255, 0.05);
          border-radius: 20px;
          padding: 20px;
          transition: all 0.3s;
        }

        .saved-quote-card:hover {
          border-color: rgba(245, 158, 11, 0.3);
          background: rgba(28, 39, 56, 0.4);
        }

        .quote-icon {
          color: #f59e0b;
          opacity: 0.3;
          font-size: 1.2rem;
          margin-bottom: 10px;
        }

        .saved-quote-text {
          color: #ffffff;
          font-size: 0.95rem;
          line-height: 1.6;
          margin-bottom: 15px;
          font-style: italic;
        }

        .saved-quote-author {
          color: #94a3b8;
          font-size: 0.8rem;
          font-weight: 500;
        }

        .remove-quote {
          position: absolute;
          top: 15px;
          right: 15px;
          background: transparent;
          border: none;
          color: #64748b;
          cursor: pointer;
          padding: 5px;
          border-radius: 8px;
          transition: all 0.2s;
        }

        .remove-quote:hover {
          color: #ef4444;
          background: rgba(239, 68, 68, 0.1);
        }

        /* Footer */
        .inspiration-footer {
          margin-top: 80px;
        }

        .footer-line {
          height: 1px;
          background: linear-gradient(90deg, transparent, rgba(245, 158, 11, 0.2), transparent);
          margin-bottom: 30px;
        }

        .footer-content {
          display: flex;
          justify-content: space-between;
          color: #64748b;
          font-size: 0.85rem;
        }

        .masked-mail {
          font-family: 'JetBrains Mono', monospace;
          color: #f59e0b;
        }

        @keyframes spin {
          to { transform: rotate(360deg); }
        }

        /* Responsive Design */
        @media (max-width: 900px) {
          .inspiration-hero {
            flex-direction: column;
            align-items: flex-start;
            gap: 20px;
          }

          .quote-text {
            font-size: 1.5rem;
          }

          .zen-master-card {
            padding: 40px 30px;
          }
        }

        @media (max-width: 768px) {
          .inspiration-hero h1 {
            font-size: 2.2rem;
          }

          .quote-actions {
            flex-wrap: wrap;
          }

          .action-btn {
            flex: 1;
            justify-content: center;
          }

          .footer-content {
            flex-direction: column;
            gap: 15px;
            text-align: center;
          }

          .quotes-grid {
            grid-template-columns: 1fr;
          }
        }

        @media (max-width: 480px) {
          .inspiration-page-wrapper {
            padding: 100px 5% 30px;
          }

          .zen-master-card {
            padding: 30px 20px;
          }

          .quote-text {
            font-size: 1.2rem;
          }

          .quote-actions {
            flex-direction: column;
          }

          .action-btn {
            width: 100%;
          }
        }
      `}</style>
    </div>
  );
}