import React, { useEffect, useState, useCallback } from "react";
import {
  getNotes,
  createNote,
  deleteNote,
  pinNote,
  archiveNote,
  updateNote,
  searchNotes
} from "../../api/notesApi";

import NoteCard from "./NoteCard";
import NoteForm from "./NoteForm";
import SearchBar from "../../components/SearchBar";
import { motion, AnimatePresence, LayoutGroup } from "framer-motion";

export default function NotesPage() {
  const [notes, setNotes] = useState([]);
  const [loading, setLoading] = useState(true);

  const loadNotes = useCallback(async () => {
    try {
      setLoading(true);
      const res = await getNotes();
      setNotes(res.data.data || []);
    } catch (err) {
      console.error("Failed to load notes", err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadNotes();
  }, [loadNotes]);

  const handleAdd = async (data) => {
    try {
      await createNote(data);
      await loadNotes();
    } catch (err) {
      console.error("Failed to create note", err);
      alert("Failed to create note");
    }
  };

  const handleSearch = async (q) => {
    try {
      if (!q.trim()) return loadNotes();
      const res = await searchNotes(q);
      setNotes(res.data.data || []);
    } catch (err) {
      console.error("Search failed", err);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this note?")) return;
    try {
      await deleteNote(id);
      await loadNotes();
    } catch (err) {
      console.error("Failed to delete note", err);
      alert("Failed to delete note");
    }
  };

  const handlePin = async (id, pinnedStatus) => {
    try {
      await pinNote(id, pinnedStatus);
      await loadNotes();
    } catch (err) {
      console.error("Failed to pin/unpin note", err);
      alert("Failed to update pin status");
    }
  };

  const handleArchive = async (id) => {
    try {
      await archiveNote(id);
      await loadNotes();
    } catch (err) {
      console.error("Failed to archive note", err);
      alert("Failed to archive note");
    }
  };

  const handleUpdate = async (id, updatedData) => {
    try {
      await updateNote(id, updatedData);
      await loadNotes();
    } catch (err) {
      console.error("Failed to update note", err);
      throw err; // Re-throw to be caught in NoteCard
    }
  };

  const pinnedNotes = notes.filter(n => n.pinned === 1);
  const otherNotes = notes.filter(n => n.pinned === 0);

  // Animation variants for the staggered grid
  const containerVars = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const itemVars = {
    hidden: { opacity: 0, scale: 0.95, y: 10 },
    show: { opacity: 1, scale: 1, y: 0 }
  };

  return (
    <div className="notes-page-wrapper">
      <motion.div 
        className="notes-container"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
      >
        {/* --- Header Section --- */}
        <header className="notes-hero">
          <div className="hero-left">
            <motion.span 
              initial={{ x: -20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              className="status-pill"
            >
              <span className="pulse-dot"></span> 
              System Online • {notes.length} Notes
            </motion.span>
            <motion.h1
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.1 }}
            >
              Personal <span className="name-highlight">Digital Vault</span>
            </motion.h1>
            <p>Capture thoughts, code snippets, and daily logs securely.</p>
          </div>
          
          <div className="hero-right">
            <SearchBar onSearch={handleSearch} />
          </div>
        </header>

        {/* --- Creation Area --- */}
        <section className="creation-area">
          <NoteForm onAdd={handleAdd} />
        </section>

        {/* --- Notes Display --- */}
        <main className="notes-display">
          <LayoutGroup>
            <AnimatePresence mode="popLayout">
              
              {/* Pinned Section */}
              {pinnedNotes.length > 0 && (
                <motion.div 
                  key="pinned-section"
                  layout
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  className="notes-section"
                >
                  <h3 className="section-label">
                    <i className="fa-solid fa-thumbtack"></i> Priority Focus ({pinnedNotes.length})
                  </h3>
                  <motion.div 
                    variants={containerVars}
                    initial="hidden"
                    animate="show"
                    className="notes-grid"
                  >
                    {pinnedNotes.map(note => (
                      <motion.div
                        key={note.id}
                        layout
                        variants={itemVars}
                        exit={{ opacity: 0, scale: 0.9 }}
                      >
                        <NoteCard
                          note={note}
                          onDelete={handleDelete}
                          onPin={handlePin}
                          onArchive={handleArchive}
                          onUpdate={handleUpdate}
                        />
                      </motion.div>
                    ))}
                  </motion.div>
                </motion.div>
              )}

              {/* Others Section */}
              <motion.div 
                key="others-section"
                layout 
                className="notes-section"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
              >
                <h3 className="section-label">
                  <i className="fa-solid fa-layer-group"></i> 
                  {pinnedNotes.length > 0 ? "General Archive" : "Active Notes"} ({otherNotes.length})
                </h3>
                
                {loading ? (
                  <motion.div 
                    key="loader"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="glass-loader"
                  >
                    <div className="spinner"></div>
                    <p>Fetching your data from the mesh...</p>
                  </motion.div>
                ) : otherNotes.length > 0 ? (
                  <motion.div 
                    variants={containerVars}
                    initial="hidden"
                    animate="show"
                    className="notes-grid"
                  >
                    {otherNotes.map(note => (
                      <motion.div
                        key={note.id}
                        layout
                        variants={itemVars}
                        exit={{ opacity: 0, scale: 0.9 }}
                      >
                        <NoteCard
                          note={note}
                          onDelete={handleDelete}
                          onPin={handlePin}
                          onArchive={handleArchive}
                          onUpdate={handleUpdate}
                        />
                      </motion.div>
                    ))}
                  </motion.div>
                ) : (
                  <motion.div 
                    key="empty"
                    initial={{ scale: 0.9, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0.9, opacity: 0 }}
                    className="empty-glass-state"
                  >
                    <div className="empty-icon-box">
                      <i className="fa-solid fa-ghost"></i>
                    </div>
                    <h3>Your vault is empty</h3>
                    <p>Start a new thread of thought above.</p>
                  </motion.div>
                )}
              </motion.div>
            </AnimatePresence>
          </LayoutGroup>
        </main>

        {/* --- Footer --- */}
        <footer className="notes-footer">
          <div className="footer-line"></div>
          <div className="footer-content">
            <p>© 2026 Developed by <strong>Jeyamurugan Nadar</strong></p>
            <span className="masked-mail">mur***adar077@gmail.com</span>
          </div>
        </footer>
      </motion.div>

      <style>{`
        .notes-page-wrapper {
          min-height: 100vh;
          background: #000000;
          color: #ffffff;
          padding: 140px 5% 60px;
          font-family: 'Plus Jakarta Sans', sans-serif;
        }

        .notes-container { max-width: 1300px; margin: 0 auto; }

        .notes-hero {
          display: flex;
          justify-content: space-between;
          align-items: flex-end;
          margin-bottom: 60px;
          gap: 40px;
        }

        .status-pill {
          background: rgba(99, 102, 241, 0.08);
          border: 1px solid rgba(99, 102, 241, 0.2);
          color: #818cf8;
          padding: 6px 16px;
          border-radius: 100px;
          font-size: 0.7rem;
          font-weight: 800;
          text-transform: uppercase;
          letter-spacing: 1px;
          display: inline-flex;
          align-items: center;
          gap: 10px;
          margin-bottom: 15px;
        }

        .pulse-dot {
          width: 6px; height: 6px; background: #6366f1;
          border-radius: 50%; box-shadow: 0 0 10px #6366f1;
          animation: pulse 2s infinite;
        }

        @keyframes pulse {
          0% { transform: scale(1); opacity: 1; }
          50% { transform: scale(1.5); opacity: 0.5; }
          100% { transform: scale(1); opacity: 1; }
        }

        .notes-hero h1 { 
          font-size: 3.2rem; 
          margin: 0; 
          letter-spacing: -2px; 
          line-height: 1; 
        }
        
        .name-highlight { 
          color: #6366f1; 
          text-shadow: 0 0 30px rgba(99, 102, 241, 0.3); 
        }
        
        .notes-hero p { 
          color: #64748b; 
          margin-top: 15px; 
          font-size: 1.1rem; 
        }

        .creation-area {
          margin-bottom: 80px;
          position: relative;
        }

        .notes-section {
          margin-bottom: 60px;
        }

        .section-label {
          font-size: 0.75rem;
          color: #475569;
          text-transform: uppercase;
          letter-spacing: 3px;
          margin-bottom: 30px;
          display: flex;
          align-items: center;
          gap: 12px;
          font-weight: 800;
        }

        .section-label i { 
          color: #6366f1; 
          font-size: 0.9rem; 
        }

        .notes-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(340px, 1fr));
          gap: 30px;
        }

        .glass-loader {
          grid-column: 1 / -1;
          background: rgba(255, 255, 255, 0.02);
          border: 1px dashed rgba(255, 255, 255, 0.1);
          border-radius: 32px;
          padding: 60px;
          text-align: center;
          color: #64748b;
        }

        .spinner {
          border: 3px solid rgba(99, 102, 241, 0.1);
          border-top-color: #6366f1;
          border-radius: 50%;
          width: 40px;
          height: 40px;
          animation: spin 1s linear infinite;
          margin: 0 auto 15px;
        }

        @keyframes spin {
          to { transform: rotate(360deg); }
        }

        .empty-glass-state {
          grid-column: 1 / -1;
          background: rgba(255, 255, 255, 0.01);
          border: 1px dashed rgba(255, 255, 255, 0.05);
          border-radius: 32px;
          padding: 80px 20px;
          text-align: center;
          display: flex;
          flex-direction: column;
          align-items: center;
        }

        .empty-icon-box {
          width: 80px; height: 80px;
          background: rgba(99, 102, 241, 0.1);
          border-radius: 24px;
          display: grid;
          place-items: center;
          font-size: 2rem;
          color: #6366f1;
          margin-bottom: 24px;
        }

        .empty-glass-state h3 { 
          font-size: 1.5rem; 
          color: #fff; 
          margin: 0 0 10px 0; 
        }
        
        .empty-glass-state p { 
          color: #475569; 
          margin: 0; 
        }

        .notes-footer { 
          margin-top: 100px; 
          padding-bottom: 40px; 
        }
        
        .footer-line { 
          height: 1px; 
          background: linear-gradient(90deg, transparent, rgba(255,255,255,0.05), transparent); 
          margin-bottom: 40px; 
        }
        
        .footer-content { 
          display: flex; 
          justify-content: space-between; 
          align-items: center; 
          color: #334155; 
          font-size: 0.8rem; 
        }
        
        .footer-content strong { 
          color: #64748b; 
        }
        
        .masked-mail { 
          font-family: 'JetBrains Mono', monospace; 
          color: #1e293b; 
          transition: 0.3s; 
          cursor: crosshair; 
        }
        
        .masked-mail:hover { 
          color: #6366f1; 
        }

        @media (max-width: 900px) {
          .notes-hero { 
            flex-direction: column; 
            align-items: flex-start; 
            gap: 20px; 
          }
          
          .notes-hero h1 { 
            font-size: 2.5rem; 
          }
          
          .notes-grid { 
            grid-template-columns: 1fr; 
          }
          
          .footer-content {
            flex-direction: column;
            gap: 10px;
            text-align: center;
          }
        }
      `}</style>
    </div>
  );
}