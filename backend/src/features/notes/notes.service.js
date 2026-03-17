const repo = require("./notes.repository");
const logger = require("../../utils/logger");

/**
 * GET ACTIVE NOTES
 */
exports.getNotes = async () => {
  try {
    return await repo.getActiveNotes();
  } catch (error) {
    logger.error(error);
    throw error;
  }
};

/**
 * GET ARCHIVED NOTES
 */
exports.getArchived = async () => {
  try {
    return await repo.getArchivedNotes();
  } catch (error) {
    logger.error(error);
    throw error;
  }
};

/**
 * CREATE NOTE
 */
exports.createNote = async (data) => {
  try {
    if (!data.title || data.title.trim() === "") {
      throw { statusCode: 400, message: "Note title is required" };
    }

    const note = {
      title: data.title.trim(),
      content: data.content || "",
      tags: data.tags || null,
    };

    const result = await repo.createNote(note);

    logger.info({ action: "note_created", noteId: result.id });
    return result;
  } catch (error) {
    logger.error(error);
    throw error;
  }
};

/**
 * UPDATE NOTE
 */
exports.updateNote = async (id, data) => {
  try {
    if (!id) throw { statusCode: 400, message: "Note ID is required" };
    if (!data.title || data.title.trim() === "") {
      throw { statusCode: 400, message: "Title cannot be empty" };
    }

    const updateData = {
      title: data.title.trim(),
      content: data.content || "",
      tags: data.tags || null,
    };

    await repo.updateNote(id, updateData);

    logger.info({ action: "note_updated", noteId: id });
    return true;
  } catch (error) {
    logger.error(error);
    throw error;
  }
};

/**
 * DELETE NOTE
 */
exports.deleteNote = async (id) => {
  try {
    if (!id) throw { statusCode: 400, message: "Note ID is required" };

    await repo.deleteNote(id);

    logger.info({ action: "note_deleted", noteId: id });
    return true;
  } catch (error) {
    logger.error(error);
    throw error;
  }
};

/**
 * PIN / UNPIN NOTE
 */
exports.pinNote = async (id, pinned) => {
  try {
    if (!id) throw { statusCode: 400, message: "Note ID required" };

    await repo.pinNote(id, pinned);

    logger.info({ action: "note_pin_updated", noteId: id, pinned });
    return true;
  } catch (error) {
    logger.error(error);
    throw error;
  }
};

/**
 * ARCHIVE NOTE
 */
exports.archiveNote = async (id) => {
  try {
    if (!id) throw { statusCode: 400, message: "Note ID required" };

    await repo.archiveNote(id);

    logger.info({ action: "note_archived", noteId: id });
    return true;
  } catch (error) {
    logger.error(error);
    throw error;
  }
};

/**
 * UNARCHIVE NOTE
 */
exports.unarchiveNote = async (id) => {
  try {
    if (!id) throw { statusCode: 400, message: "Note ID required" };

    await repo.unarchiveNote(id);

    logger.info({ action: "note_unarchived", noteId: id });
    return true;
  } catch (error) {
    logger.error(error);
    throw error;
  }
};

/**
 * SEARCH NOTES
 */
exports.searchNotes = async (query) => {
  try {
    if (!query || query.trim() === "") {
      throw { statusCode: 400, message: "Search query required" };
    }

    return await repo.searchNotes(query.trim());
  } catch (error) {
    logger.error(error);
    throw error;
  }
};