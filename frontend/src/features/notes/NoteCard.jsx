import React, { useState } from "react";
import { motion } from "framer-motion";

const NoteCard = React.memo(({ 
  note, 
  onDelete, 
  onPin, 
  onArchive,
  onUpdate 
}) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editTitle, setEditTitle] = useState(note.title || "");
  const [editContent, setEditContent] = useState(note.content || "");

  const handleSaveEdit = async () => {
    try {
      await onUpdate(note.id, { 
        title: editTitle, 
        content: editContent 
      });
      setIsEditing(false);
    } catch (err) {
      alert("Failed to update note");
    }
  };

  const formatDate = (dateString) => {
    if (!dateString) return "Just now";
    const date = new Date(dateString);
    const now = new Date();
    const diff = Math.floor((now - date) / 1000);
    
    if (diff < 60) return "Just now";
    if (diff < 3600) return `${Math.floor(diff / 60)}m ago`;
    if (diff < 86400) return `${Math.floor(diff / 3600)}h ago`;
    return `${Math.floor(diff / 86400)}d ago`;
  };

  return (
    <motion.div 
      className={`note-card ${note.pinned ? 'pinned' : ''}`}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.9 }}
      layout
    >
      {isEditing ? (
        // Edit Mode
        <div className="note-edit-mode">
          <input
            type="text"
            className="edit-title"
            value={editTitle}
            onChange={(e) => setEditTitle(e.target.value)}
            placeholder="Note title"
            autoFocus
          />
          <textarea
            className="edit-content"
            value={editContent}
            onChange={(e) => setEditContent(e.target.value)}
            placeholder="Note content"
            rows={4}
          />
          <div className="edit-actions">
            <button className="save-btn" onClick={handleSaveEdit}>
              <i className="fa-solid fa-check"></i> Save
            </button>
            <button className="cancel-btn" onClick={() => setIsEditing(false)}>
              <i className="fa-solid fa-times"></i> Cancel
            </button>
          </div>
        </div>
      ) : (
        // View Mode
        <div className="note-view-mode">
          {/* Pin Indicator */}
          {note.pinned === 1 && (
            <div className="pin-badge">
              <i className="fa-solid fa-thumbtack"></i>
            </div>
          )}

          {/* Note Content */}
          <div className="note-content-wrapper">
            <h3 className="note-title">{note.title || "Untitled Note"}</h3>
            <p className="note-text">{note.content || "No content"}</p>
            
            {note.tags && note.tags.length > 0 && (
              <div className="note-tags">
                {note.tags.split(',').map((tag, index) => (
                  <span key={index} className="tag">#{tag.trim()}</span>
                ))}
              </div>
            )}
          </div>

          {/* Footer with Actions */}
          <div className="note-footer">
            <span className="note-date">{formatDate(note.updated_at)}</span>
            
            <div className="note-actions">
              <button 
                className="action-btn edit"
                onClick={() => setIsEditing(true)}
                title="Edit note"
              >
                <i className="fa-solid fa-pen"></i>
              </button>
              
              <button 
                className={`action-btn pin ${note.pinned ? 'active' : ''}`}
                onClick={() => onPin(note.id, note.pinned ? 0 : 1)}
                title={note.pinned ? "Unpin note" : "Pin note"}
              >
                <i className="fa-solid fa-thumbtack"></i>
              </button>
              
              <button 
                className="action-btn archive"
                onClick={() => onArchive(note.id)}
                title="Archive note"
              >
                <i className="fa-solid fa-box-archive"></i>
              </button>
              
              <button 
                className="action-btn delete"
                onClick={() => onDelete(note.id)}
                title="Delete note"
              >
                <i className="fa-solid fa-trash"></i>
              </button>
            </div>
          </div>
        </div>
      )}

      <style jsx>{`
        .note-card {
          background: rgba(255, 255, 255, 0.05);
          backdrop-filter: blur(10px);
          border: 1px solid rgba(255, 255, 255, 0.1);
          border-radius: 16px;
          overflow: hidden;
          transition: all 0.3s ease;
          height: 100%;
          display: flex;
          flex-direction: column;
        }

        .note-card.pinned {
          border-color: #f59e0b;
          background: rgba(245, 158, 11, 0.05);
        }

        .note-card:hover {
          border-color: rgba(99, 102, 241, 0.5);
          transform: translateY(-4px);
          box-shadow: 0 10px 30px rgba(0, 0, 0, 0.2);
        }

        /* View Mode Styles */
        .note-view-mode {
          display: flex;
          flex-direction: column;
          height: 100%;
          padding: 20px;
          position: relative;
        }

        .pin-badge {
          position: absolute;
          top: 15px;
          right: 15px;
          color: #f59e0b;
          font-size: 14px;
        }

        .note-content-wrapper {
          flex: 1;
        }

        .note-title {
          font-size: 1.2rem;
          font-weight: 600;
          color: #ffffff;
          margin: 0 0 10px 0;
          padding-right: 25px;
          word-break: break-word;
        }

        .note-text {
          color: rgba(255, 255, 255, 0.7);
          font-size: 0.95rem;
          line-height: 1.6;
          margin: 0 0 15px 0;
          word-break: break-word;
          white-space: pre-wrap;
        }

        .note-tags {
          display: flex;
          flex-wrap: wrap;
          gap: 8px;
          margin-bottom: 15px;
        }

        .tag {
          background: rgba(99, 102, 241, 0.1);
          color: #818cf8;
          font-size: 0.7rem;
          font-weight: 600;
          padding: 4px 10px;
          border-radius: 20px;
        }

        .note-footer {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding-top: 15px;
          border-top: 1px solid rgba(255, 255, 255, 0.1);
          margin-top: auto;
        }

        .note-date {
          font-size: 0.7rem;
          color: rgba(255, 255, 255, 0.4);
        }

        .note-actions {
          display: flex;
          gap: 5px;
        }

        .action-btn {
          background: transparent;
          border: none;
          color: rgba(255, 255, 255, 0.5);
          width: 30px;
          height: 30px;
          border-radius: 8px;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          transition: all 0.2s;
          font-size: 0.9rem;
        }

        .action-btn:hover {
          background: rgba(255, 255, 255, 0.1);
          color: #ffffff;
        }

        .action-btn.edit:hover {
          color: #818cf8;
        }

        .action-btn.pin.active {
          color: #f59e0b;
        }

        .action-btn.pin:hover {
          color: #f59e0b;
        }

        .action-btn.archive:hover {
          color: #10b981;
        }

        .action-btn.delete:hover {
          color: #ef4444;
        }

        /* Edit Mode Styles */
        .note-edit-mode {
          padding: 20px;
          display: flex;
          flex-direction: column;
          gap: 15px;
          height: 100%;
        }

        .edit-title {
          background: rgba(0, 0, 0, 0.3);
          border: 1px solid rgba(255, 255, 255, 0.1);
          border-radius: 10px;
          padding: 12px;
          color: #ffffff;
          font-size: 1.1rem;
          font-weight: 600;
          outline: none;
          transition: border-color 0.2s;
        }

        .edit-title:focus {
          border-color: #818cf8;
        }

        .edit-content {
          background: rgba(0, 0, 0, 0.3);
          border: 1px solid rgba(255, 255, 255, 0.1);
          border-radius: 10px;
          padding: 12px;
          color: #ffffff;
          font-size: 0.95rem;
          line-height: 1.6;
          resize: vertical;
          min-height: 100px;
          outline: none;
          transition: border-color 0.2s;
        }

        .edit-content:focus {
          border-color: #818cf8;
        }

        .edit-actions {
          display: flex;
          gap: 10px;
          margin-top: auto;
        }

        .save-btn {
          flex: 1;
          background: #818cf8;
          border: none;
          color: #ffffff;
          padding: 10px;
          border-radius: 8px;
          font-weight: 600;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 5px;
          transition: background 0.2s;
        }

        .save-btn:hover {
          background: #6366f1;
        }

        .cancel-btn {
          flex: 1;
          background: rgba(255, 255, 255, 0.1);
          border: none;
          color: #ffffff;
          padding: 10px;
          border-radius: 8px;
          font-weight: 600;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 5px;
          transition: background 0.2s;
        }

        .cancel-btn:hover {
          background: rgba(255, 255, 255, 0.2);
        }

        /* Placeholder styles */
        .edit-title::placeholder,
        .edit-content::placeholder {
          color: rgba(255, 255, 255, 0.3);
        }
      `}</style>
    </motion.div>
  );
});

export default NoteCard;


