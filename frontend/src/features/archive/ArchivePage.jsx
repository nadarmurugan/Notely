import React, { useEffect, useState } from "react";
import {
  getArchived,
  deleteNote,
  updateNote,
  unarchiveNote
} from "../../api/notesApi";
import { motion, AnimatePresence } from "framer-motion";

export default function ArchivePage() {
  const [notes, setNotes] = useState([]);
  const [editingId, setEditingId] = useState(null);
  const [editTitle, setEditTitle] = useState("");
  const [editContent, setEditContent] = useState("");
  const [loading, setLoading] = useState(true);

  const loadNotes = async () => {
    try {
      setLoading(true);
      const res = await getArchived();
      const fetchedData = res.data?.data || [];
      setNotes(Array.isArray(fetchedData) ? fetchedData : []);
    } catch (err) {
      console.error("Error loading archived notes:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadNotes();
  }, []);

  const handleUnarchive = async (id) => {
    try {
      await unarchiveNote(id);
      await loadNotes();
    } catch (err) {
      console.error("Unarchive Error:", err);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Permanently delete this archived note?")) return;
    try {
      await deleteNote(id);
      await loadNotes();
    } catch (err) {
      alert("Failed to delete note");
    }
  };

  const startEdit = (note) => {
    setEditingId(note.id);
    setEditTitle(note.title);
    setEditContent(note.content);
  };

  const saveEdit = async (id) => {
    try {
      await updateNote(id, { title: editTitle, content: editContent });
      setEditingId(null);
      await loadNotes();
    } catch (err) {
      alert("Failed to update note");
    }
  };

  return (
    <div className="archive-page-wrapper">
      <motion.div 
        className="archive-container"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        {/* --- Header --- */}
        <header className="archive-hero">
          <div className="hero-left">
            <span className="status-pill gold">
              <span className="pulse-dot-gold"></span> Vault Storage
            </span>
            <h1>The <span className="name-highlight">Archive</span></h1>
            <p>Review or restore your previously stashed thoughts.</p>
          </div>
        </header>

        {/* --- Content Area --- */}
        <main className="archive-content">
          <AnimatePresence mode="popLayout">
            {loading && notes.length === 0 ? (
              <div className="glass-loader">
                <div className="spinner gold"></div>
                <p>Accessing the vault...</p>
              </div>
            ) : notes.length === 0 ? (
              <div className="empty-glass-state">
                <i className="fa-solid fa-box-open"></i>
                <p>Your archive is currently empty.</p>
              </div>
            ) : (
              <div className="archive-grid">
                {notes.map((note) => (
                  <motion.div 
                    key={note.id}
                    layout
                    initial={{ scale: 0.9, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0.8, opacity: 0 }}
                    className="glass-card-archive"
                  >
                    {editingId === note.id ? (
                      <div className="edit-mode-form">
                        <input
                          type="text"
                          className="edit-input-title"
                          value={editTitle}
                          onChange={(e) => setEditTitle(e.target.value)}
                        />
                        <textarea
                          className="edit-input-content"
                          value={editContent}
                          onChange={(e) => setEditContent(e.target.value)}
                        />
                        <div className="edit-actions">
                          <button className="save-btn" onClick={() => saveEdit(note.id)}>Save Changes</button>
                          <button className="cancel-btn" onClick={() => setEditingId(null)}>Cancel</button>
                        </div>
                      </div>
                    ) : (
                      <div className="view-mode-card">
                        <div className="card-header">
                          <i className="fa-solid fa-file-zipper archive-icon"></i>
                          <h3>{note.title || "Untitled Archive"}</h3>
                        </div>
                        <p>{note.content}</p>
                        
                        <div className="card-actions-row">
                          <button onClick={() => startEdit(note)} title="Edit">
                            <i className="fa-solid fa-pen-to-square"></i>
                          </button>
                          <button 
                            className="unarchive-btn" 
                            onClick={() => handleUnarchive(note.id)}
                            title="Restore to Workspace"
                          >
                            <i className="fa-solid fa-arrow-up-from-bracket"></i>
                            <span>Unarchive</span>
                          </button>
                          <button 
                            className="delete-btn" 
                            onClick={() => handleDelete(note.id)}
                            title="Delete Permanently"
                          >
                            <i className="fa-solid fa-trash-can"></i>
                          </button>
                        </div>
                      </div>
                    )}
                  </motion.div>
                ))}
              </div>
            )}
          </AnimatePresence>
        </main>

        {/* --- Footer --- */}
        <footer className="archive-footer">
          <div className="footer-line"></div>
          <div className="footer-content">
            <p>Developed by <strong>Jeyamurugan Nadar</strong></p>
            <span className="masked-mail">mur***adar077@gmail.com</span>
          </div>
        </footer>
      </motion.div>

      <style>{`
        .archive-page-wrapper {
          min-height: 100vh;
          background: #000000;
          color: #ffffff;
          padding: 120px 5% 40px;
          font-family: 'Plus Jakarta Sans', sans-serif;
        }

        .archive-container { max-width: 1200px; margin: 0 auto; }

        .archive-hero { margin-bottom: 50px; }
        .status-pill.gold { background: rgba(245, 158, 11, 0.1); color: #f59e0b; }
        .pulse-dot-gold { 
          width: 8px; height: 8px; background: #f59e0b; 
          border-radius: 50%; animation: pulse-gold 1.5s infinite; 
        }

        @keyframes pulse-gold {
          0% { transform: scale(1); opacity: 1; }
          70% { transform: scale(2); opacity: 0; }
          100% { transform: scale(1); opacity: 0; }
        }

        .archive-hero h1 { font-size: 2.8rem; margin: 10px 0; letter-spacing: -1px; }
        .name-highlight { background: linear-gradient(90deg, #f59e0b, #ef4444); -webkit-background-clip: text; -webkit-text-fill-color: transparent; }
        .archive-hero p { color: #94a3b8; }

        .archive-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
          gap: 25px;
        }

        .glass-card-archive {
          background: rgba(28, 39, 56, 0.4);
          backdrop-filter: blur(12px);
          border: 1px solid rgba(255, 255, 255, 0.05);
          border-radius: 24px;
          padding: 24px;
          transition: border-color 0.3s;
        }

        .glass-card-archive:hover { border-color: rgba(245, 158, 11, 0.3); }

        .card-header { display: flex; align-items: center; gap: 12px; margin-bottom: 15px; }
        .archive-icon { color: #f59e0b; font-size: 0.9rem; opacity: 0.7; }
        .view-mode-card h3 { font-size: 1.1rem; font-weight: 700; color: #f8fafc; margin: 0; }
        .view-mode-card p { color: #94a3b8; font-size: 0.95rem; line-height: 1.6; margin-bottom: 25px; }

        .card-actions-row {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding-top: 15px;
          border-top: 1px solid rgba(255, 255, 255, 0.05);
        }

        .card-actions-row button {
          background: transparent; border: none; color: #64748b;
          cursor: pointer; transition: color 0.2s; font-size: 1rem;
        }

        .unarchive-btn {
          display: flex; align-items: center; gap: 8px;
          color: #f59e0b !important; font-weight: 700; font-size: 0.8rem !important;
          text-transform: uppercase; letter-spacing: 0.5px;
        }

        .card-actions-row button:hover { color: #f8fafc; }
        .delete-btn:hover { color: #ef4444 !important; }

        /* --- Edit Mode --- */
        .edit-mode-form { display: flex; flex-direction: column; gap: 12px; }
        .edit-input-title, .edit-input-content {
          background: rgba(0,0,0,0.2); border: 1px solid rgba(255,255,255,0.1);
          border-radius: 12px; color: white; padding: 10px; font-family: inherit;
        }
        .edit-actions { display: flex; gap: 10px; margin-top: 10px; }
        .save-btn { background: #f59e0b; color: #000; border: none; padding: 8px 15px; border-radius: 8px; font-weight: 700; cursor: pointer; }
        .cancel-btn { background: transparent; color: #94a3b8; border: none; cursor: pointer; }

        /* --- Global Elements --- */
        .glass-loader, .empty-glass-state {
          grid-column: 1 / -1; background: rgba(255, 255, 255, 0.02);
          border: 1px dashed rgba(255, 255, 255, 0.1); border-radius: 24px;
          padding: 60px; text-align: center; color: #64748b;
        }
        .spinner.gold { border: 3px solid rgba(245, 158, 11, 0.1); border-top-color: #f59e0b; border-radius: 50%; width: 40px; height: 40px; animation: spin 1s linear infinite; margin: 0 auto 15px; }
        @keyframes spin { to { transform: rotate(360deg); } }

        .archive-footer { margin-top: 80px; }
        .footer-line { height: 1px; background: linear-gradient(90deg, transparent, rgba(245, 158, 11, 0.2), transparent); margin-bottom: 30px; }
        .footer-content { display: flex; justify-content: space-between; color: #64748b; font-size: 0.85rem; }
        .masked-mail { font-family: 'JetBrains Mono', monospace; color: #f59e0b; }

        @media (max-width: 768px) {
          .archive-hero h1 { font-size: 2.2rem; }
          .footer-content { flex-direction: column; gap: 15px; text-align: center; }
        }
      `}</style>
    </div>
  );
}