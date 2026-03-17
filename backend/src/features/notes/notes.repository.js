const db = require("../../config/db");
const logger = require("../../utils/logger");

/**
 * Reusable DB helpers
 */

const runQuery = (query, params = []) => {
  return new Promise((resolve, reject) => {
    db.run(query, params, function (err) {
      if (err) {
        logger.error(`Database Error (runQuery): ${err.message}`);
        return reject(err);
      }
      resolve({
        id: this.lastID,
        changes: this.changes,
      });
    });
  });
};

const getAllQuery = (query, params = []) => {
  return new Promise((resolve, reject) => {
    db.all(query, params, (err, rows) => {
      if (err) {
        logger.error(`Database Error (getAllQuery): ${err.message}`);
        return reject(err);
      }
      resolve(rows);
    });
  });
};

/**
 * Helper to handle "Not Found" logic consistently
 */
const ensureAffected = (result) => {
  if (result.changes === 0) {
    throw {
      statusCode: 404,
      message: "Note not found",
    };
  }
  return true;
};

/**
 * EXPORTS
 */

exports.getActiveNotes = async () => {
  const query = `
    SELECT * FROM notes 
    WHERE archived = 0 
    ORDER BY pinned DESC, created_at DESC
  `;
  return await getAllQuery(query);
};

exports.getArchivedNotes = async () => {
  const query = `
    SELECT * FROM notes 
    WHERE archived = 1 
    ORDER BY created_at DESC
  `;
  return await getAllQuery(query);
};

exports.createNote = async (note) => {
  const query = `
    INSERT INTO notes (title, content, tags) 
    VALUES (?, ?, ?)
  `;
  const result = await runQuery(query, [
    note.title,
    note.content,
    note.tags || null,
  ]);
  return { id: result.id };
};

exports.updateNote = async (id, data) => {
  const query = `
    UPDATE notes 
    SET title = ?, content = ?, tags = ? 
    WHERE id = ?
  `;
  const result = await runQuery(query, [data.title, data.content, data.tags, id]);
  return ensureAffected(result);
};

exports.deleteNote = async (id) => {
  const query = `DELETE FROM notes WHERE id = ?`;
  const result = await runQuery(query, [id]);
  return ensureAffected(result);
};

exports.pinNote = async (id, pinned) => {
  const query = `UPDATE notes SET pinned = ? WHERE id = ?`;
  const result = await runQuery(query, [pinned ? 1 : 0, id]);
  return ensureAffected(result);
};

exports.archiveNote = async (id) => {
  const query = `UPDATE notes SET archived = 1 WHERE id = ?`;
  const result = await runQuery(query, [id]);
  return ensureAffected(result);
};

exports.unarchiveNote = async (id) => {
  const query = `UPDATE notes SET archived = 0 WHERE id = ?`;
  const result = await runQuery(query, [id]);
  return ensureAffected(result);
};

exports.searchNotes = async (queryText) => {
  const query = `
    SELECT * FROM notes 
    WHERE archived = 0 
    AND (title LIKE ? OR content LIKE ? OR tags LIKE ?) 
    ORDER BY pinned DESC, created_at DESC
  `;
  const search = `%${queryText}%`;
  return await getAllQuery(query, [search, search, search]);
};