import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function NoteForm({ onAdd, initialExpanded = false }) {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [isExpanded, setIsExpanded] = useState(initialExpanded);
  const [isFocused, setIsFocused] = useState(false);

  const submit = () => {
    if (!title.trim()) return;

    onAdd({ title, content });

    setTitle("");
    setContent("");
    setIsExpanded(false);
  };

  const handleCancel = () => {
    setTitle("");
    setContent("");
    setIsExpanded(false);
  };

  // Character counter for subtle feedback
  const contentLength = content.length;
  const maxChars = 500;

  return (
    <div className="note-form-root">
      <motion.div
        className={`note-form-container ${isExpanded ? "expanded" : ""} ${
          isFocused ? "focused" : ""
        }`}
        layout
        transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
      >
        {/* Glassmorphic card */}
        <div className="form-card">
          {/* Header hint */}
          {!isExpanded && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="collapsed-hint"
              onClick={() => setIsExpanded(true)}
            >
              <i className="fa-solid fa-pen"></i>
              <span>Write a new note...</span>
              <span className="shortcut-hint">⌘N</span>
            </motion.div>
          )}

          {/* Expanded form */}
          <AnimatePresence mode="wait">
            {isExpanded && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ delay: 0.1 }}
                className="expanded-form"
              >
                {/* Title input */}
                <div className="input-group">
                  <i className="fa-regular fa-heading input-icon"></i>
                  <input
                    placeholder="Note title"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    onFocus={() => setIsFocused(true)}
                    onBlur={() => setIsFocused(false)}
                    className="title-input"
                    autoFocus
                  />
                </div>

                {/* Content textarea */}
                <div className="input-group textarea-group">
                  <i className="fa-regular fa-note-sticky input-icon"></i>
                  <textarea
                    placeholder="Write your thoughts... (markdown shortcuts available)"
                    value={content}
                    onChange={(e) => setContent(e.target.value)}
                    onFocus={() => setIsFocused(true)}
                    onBlur={() => setIsFocused(false)}
                    className="content-input"
                    rows={5}
                    maxLength={maxChars}
                  />
                  {/* Character counter */}
                  <div className="char-counter">
                    {contentLength}/{maxChars}
                  </div>
                </div>

                {/* Action buttons */}
                <div className="action-bar">
                  <div className="action-left">
                    <button className="icon-button" title="Attach file">
                      <i className="fa-regular fa-paperclip"></i>
                    </button>
                    <button className="icon-button" title="Add color tag">
                      <i className="fa-regular fa-circle"></i>
                    </button>
                    <button className="icon-button" title="Remind me">
                      <i className="fa-regular fa-bell"></i>
                    </button>
                  </div>

                  <div className="action-right">
                    <button
                      className="btn-cancel"
                      onClick={handleCancel}
                      type="button"
                    >
                      Cancel
                    </button>
                    <button
                      className={`btn-add ${!title.trim() ? "disabled" : ""}`}
                      onClick={submit}
                      disabled={!title.trim()}
                    >
                      <i className="fa-regular fa-floppy-disk"></i>
                      <span>Add Note</span>
                    </button>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.div>

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;600;800&family=JetBrains+Mono:wght@500&display=swap');

        .note-form-root {
          width: 100%;
          max-width: 900px;
          margin: 0 auto 2rem auto;
          font-family: 'Plus Jakarta Sans', sans-serif;
        }

        .note-form-container {
          width: 100%;
          transition: all 0.4s cubic-bezier(0.16, 1, 0.3, 1);
          transform-origin: top center;
        }

        .form-card {
          background: rgba(10, 10, 12, 0.75);
          backdrop-filter: blur(24px) saturate(160%);
          -webkit-backdrop-filter: blur(24px) saturate(160%);
          border: 1px solid rgba(255, 255, 255, 0.08);
          border-radius: 28px;
          box-shadow: 0 20px 40px rgba(0, 0, 0, 0.3);
          overflow: hidden;
          transition: all 0.3s ease;
        }

        .note-form-container.focused .form-card {
          border-color: #6366f1;
          box-shadow: 0 25px 50px -5px rgba(99, 102, 241, 0.3);
        }

        /* Collapsed state */
        .collapsed-hint {
          display: flex;
          align-items: center;
          gap: 12px;
          padding: 20px 24px;
          color: #94a3b8;
          cursor: text;
          transition: all 0.2s;
        }

        .collapsed-hint:hover {
          background: rgba(255, 255, 255, 0.02);
          color: #fff;
        }

        .collapsed-hint i {
          font-size: 1rem;
          color: #6366f1;
        }

        .shortcut-hint {
          margin-left: auto;
          font-family: 'JetBrains Mono', monospace;
          font-size: 0.75rem;
          padding: 4px 8px;
          background: rgba(255, 255, 255, 0.05);
          border-radius: 8px;
          border: 1px solid rgba(255, 255, 255, 0.1);
          color: #64748b;
        }

        /* Expanded form */
        .expanded-form {
          padding: 24px;
          display: flex;
          flex-direction: column;
          gap: 20px;
        }

        .input-group {
          position: relative;
          display: flex;
          align-items: flex-start;
        }

        .input-icon {
          position: absolute;
          left: 16px;
          top: 16px;
          color: #6366f1;
          font-size: 1rem;
          opacity: 0.7;
          pointer-events: none;
          z-index: 1;
        }

        .title-input,
        .content-input {
          width: 100%;
          background: rgba(0, 0, 0, 0.3);
          border: 1px solid rgba(255, 255, 255, 0.05);
          border-radius: 18px;
          padding: 14px 20px 14px 48px;
          color: #fff;
          font-size: 1rem;
          font-family: 'Plus Jakarta Sans', sans-serif;
          transition: all 0.2s;
          resize: vertical;
        }

        .content-input {
          padding-right: 70px; /* space for char counter */
        }

        .title-input:focus,
        .content-input:focus {
          outline: none;
          border-color: #6366f1;
          background: rgba(20, 20, 30, 0.5);
          box-shadow: 0 0 0 3px rgba(99, 102, 241, 0.15);
        }

        .title-input::placeholder,
        .content-input::placeholder {
          color: #475569;
          font-weight: 400;
        }

        .textarea-group {
          position: relative;
        }

        .char-counter {
          position: absolute;
          right: 16px;
          bottom: 16px;
          font-size: 0.7rem;
          font-family: 'JetBrains Mono', monospace;
          color: #64748b;
          background: rgba(0, 0, 0, 0.3);
          padding: 2px 8px;
          border-radius: 12px;
          border: 1px solid rgba(255, 255, 255, 0.05);
          pointer-events: none;
        }

        /* Action bar */
        .action-bar {
          display: flex;
          align-items: center;
          justify-content: space-between;
          flex-wrap: wrap;
          gap: 12px;
          margin-top: 8px;
          padding-top: 16px;
          border-top: 1px solid rgba(255, 255, 255, 0.05);
        }

        .action-left {
          display: flex;
          gap: 8px;
        }

        .icon-button {
          width: 42px;
          height: 42px;
          background: rgba(255, 255, 255, 0.03);
          border: 1px solid rgba(255, 255, 255, 0.05);
          border-radius: 14px;
          color: #94a3b8;
          cursor: pointer;
          transition: all 0.2s;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 1rem;
        }

        .icon-button:hover {
          background: rgba(255, 255, 255, 0.1);
          color: #fff;
          transform: translateY(-2px);
        }

        .action-right {
          display: flex;
          gap: 12px;
        }

        .btn-cancel {
          padding: 10px 20px;
          background: transparent;
          border: 1px solid rgba(255, 255, 255, 0.08);
          border-radius: 16px;
          color: #94a3b8;
          font-weight: 600;
          font-size: 0.9rem;
          cursor: pointer;
          transition: all 0.2s;
        }

        .btn-cancel:hover {
          background: rgba(255, 255, 255, 0.05);
          color: #fff;
          border-color: #ef4444;
        }

        .btn-add {
          padding: 10px 24px;
          background: #fff;
          border: none;
          border-radius: 16px;
          color: #000;
          font-weight: 700;
          font-size: 0.9rem;
          display: flex;
          align-items: center;
          gap: 8px;
          cursor: pointer;
          transition: all 0.3s cubic-bezier(0.16, 1, 0.3, 1);
          box-shadow: 0 10px 20px -5px rgba(255, 255, 255, 0.2);
        }

        .btn-add:hover:not(.disabled) {
          transform: scale(1.02);
          filter: drop-shadow(0 0 10px #fff);
        }

        .btn-add.disabled {
          opacity: 0.4;
          cursor: not-allowed;
          pointer-events: none;
        }

        /* Responsive design */
        @media (max-width: 768px) {
          .note-form-root {
            max-width: 95%;
          }

          .expanded-form {
            padding: 18px;
          }

          .action-bar {
            flex-direction: column;
            align-items: stretch;
          }

          .action-left {
            justify-content: center;
          }

          .action-right {
            justify-content: space-between;
          }

          .btn-add, .btn-cancel {
            flex: 1;
            justify-content: center;
          }

          .input-icon {
            top: 14px;
            left: 14px;
          }

          .title-input, .content-input {
            padding: 12px 16px 12px 42px;
          }
        }

        @media (max-width: 480px) {
          .form-card {
            border-radius: 20px;
          }

          .collapsed-hint {
            padding: 16px 20px;
          }

          .action-right {
            flex-direction: column;
            width: 100%;
          }

          .btn-add, .btn-cancel {
            width: 100%;
          }

          .char-counter {
            bottom: 8px;
            right: 8px;
          }

          .shortcut-hint {
            display: none;
          }
        }

        /* Dark mode enhancements */
        @media (prefers-color-scheme: dark) {
          .btn-add {
            background: #ffffff;
            color: #000;
          }
        }

        /* Animation for focus state */
        @keyframes pulse-glow {
          0% { box-shadow: 0 0 0 0 rgba(99, 102, 241, 0.4); }
          70% { box-shadow: 0 0 0 10px rgba(99, 102, 241, 0); }
          100% { box-shadow: 0 0 0 0 rgba(99, 102, 241, 0); }
        }

        .note-form-container.focused .form-card {
          animation: pulse-glow 2s infinite;
        }
      `}</style>
    </div>
  );
}