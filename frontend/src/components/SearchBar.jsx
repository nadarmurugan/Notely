import React, { useMemo, useState, useRef } from "react";
import debounce from "lodash.debounce";
import { motion, AnimatePresence } from "framer-motion";

export default function SearchBar({ onSearch }) {
  const [isFocused, setIsFocused] = useState(false);
  const [query, setQuery] = useState("");
  const inputRef = useRef(null);

  // Optimized Debounce
  const debouncedSearch = useMemo(
    () => debounce((value) => onSearch(value), 500),
    [onSearch]
  );

  const handleChange = (e) => {
    const val = e.target.value;
    setQuery(val);
    debouncedSearch(val);
  };

  const handleClear = () => {
    setQuery("");
    onSearch("");
    inputRef.current?.focus();
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      className={`search-wrapper ${isFocused ? "is-focused" : ""}`}
    >
      <div className="search-glass-inner">
        {/* Leading Icon with Dynamic Color */}
        <div className="search-prefix">
          <motion.i 
            animate={{ 
              scale: isFocused ? 1.1 : 1,
              color: isFocused ? "#6366f1" : "#4b5563" 
            }}
            className="fa-solid fa-magnifying-glass"
          />
        </div>

        <input
          ref={inputRef}
          type="text"
          className="search-field"
          placeholder="Search notes, tags, or archives..."
          value={query}
          onChange={handleChange}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
        />

        {/* Trailing Actions */}
        <div className="search-suffix">
          <AnimatePresence mode="wait">
            {query.length > 0 ? (
              <motion.button
                key="clear-action"
                initial={{ opacity: 0, scale: 0.5 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.5 }}
                onClick={handleClear}
                className="action-icon-btn"
                aria-label="Clear search"
              >
                <i className="fa-solid fa-xmark"></i>
              </motion.button>
            ) : (
              <motion.div 
                key="shortcut-hint"
                initial={{ opacity: 0 }}
                animate={{ opacity: 0.4 }}
                exit={{ opacity: 0 }}
                className="search-shortcut"
              >
                <span className="kbd">CTRL</span>
                <span className="kbd">K</span>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Decorative Gradient Underline (matches Navbar glow) */}
      <motion.div 
        className="search-indicator"
        initial={{ width: "0%" }}
        animate={{ width: isFocused ? "100%" : "0%" }}
        transition={{ duration: 0.4, ease: "circOut" }}
      />

      <style>{`
        .search-wrapper {
          position: relative;
          width: 100%;
          max-width: 540px;
          margin: 0 auto;
          transition: transform 0.4s cubic-bezier(0.16, 1, 0.3, 1);
        }

        .search-wrapper.is-focused {
          transform: translateY(-2px);
        }

        .search-glass-inner {
          display: flex;
          align-items: center;
          background: rgba(15, 15, 15, 0.6);
          backdrop-filter: blur(20px) saturate(180%);
          -webkit-backdrop-filter: blur(20px) saturate(180%);
          border: 1px solid rgba(255, 255, 255, 0.08);
          border-radius: 16px;
          padding: 4px 12px;
          height: 52px;
          box-shadow: 0 10px 30px -10px rgba(0,0,0,0.5);
          transition: border-color 0.3s;
        }

        .is-focused .search-glass-inner {
          border-color: rgba(99, 102, 241, 0.4);
          background: rgba(20, 20, 23, 0.8);
        }

        .search-prefix {
          width: 40px;
          display: grid;
          place-items: center;
          font-size: 1rem;
        }

        .search-field {
          flex: 1;
          background: transparent;
          border: none;
          outline: none;
          color: #f8fafc;
          font-family: 'Plus Jakarta Sans', sans-serif;
          font-size: 0.95rem;
          font-weight: 500;
          letter-spacing: -0.2px;
        }

        .search-field::placeholder {
          color: #4b5563;
          font-weight: 400;
        }

        .search-suffix {
          display: flex;
          align-items: center;
          gap: 8px;
          min-width: 70px;
          justify-content: flex-end;
        }

        .search-shortcut {
          display: flex;
          gap: 4px;
          pointer-events: none;
        }

        .kbd {
          font-family: 'JetBrains Mono', monospace;
          font-size: 0.65rem;
          background: rgba(255, 255, 255, 0.05);
          border: 1px solid rgba(255, 255, 255, 0.1);
          color: #94a3b8;
          padding: 2px 6px;
          border-radius: 5px;
          letter-spacing: 1px;
        }

        .action-icon-btn {
          background: rgba(255, 255, 255, 0.05);
          border: none;
          width: 28px;
          height: 28px;
          border-radius: 50%;
          color: #94a3b8;
          cursor: pointer;
          display: grid;
          place-items: center;
          transition: all 0.2s;
        }

        .action-icon-btn:hover {
          background: #ef4444;
          color: #white;
        }

        .search-indicator {
          position: absolute;
          bottom: 0;
          left: 0;
          height: 2px;
          background: linear-gradient(90deg, transparent, #6366f1, #f59e0b, transparent);
          border-radius: 2px;
          filter: blur(1px);
        }

        /* Mobile specific spacing */
        @media (max-width: 640px) {
          .search-wrapper { max-width: 92%; }
          .search-shortcut { display: none; }
        }
      `}</style>
    </motion.div>
  );
}