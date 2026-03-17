const service = require("./notes.service");
const { successResponse } = require("../../utils/helpers");

/**
 * GET ALL NOTES
 */
exports.getNotes = async (req, res, next) => {
  try {
    const notes = await service.getNotes();
    res.status(200).json(successResponse(notes, "Notes fetched successfully"));
  } catch (error) {
    next(error);
  }
};

/**
 * GET ARCHIVED NOTES
 */
exports.getArchived = async (req, res, next) => {
  try {
    const notes = await service.getArchived();
    res.status(200).json(successResponse(notes, "Archived notes fetched"));
  } catch (error) {
    next(error);
  }
};

/**
 * CREATE NOTE
 */
exports.createNote = async (req, res, next) => {
  try {
    const { title, content, tags } = req.body;
    const note = await service.createNote({ title, content, tags });
    res.status(201).json(successResponse(note, "Note created successfully"));
  } catch (error) {
    next(error);
  }
};

/**
 * UPDATE NOTE
 */
exports.updateNote = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { title, content, tags } = req.body;
    await service.updateNote(id, { title, content, tags });
    res.status(200).json(successResponse(null, "Note updated successfully"));
  } catch (error) {
    next(error);
  }
};

/**
 * DELETE NOTE
 */
exports.deleteNote = async (req, res, next) => {
  try {
    const { id } = req.params;
    await service.deleteNote(id);
    res.status(200).json(successResponse(null, "Note deleted successfully"));
  } catch (error) {
    next(error);
  }
};

/**
 * PIN / UNPIN NOTE
 */
exports.pinNote = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { pinned } = req.body;
    await service.pinNote(id, pinned);
    res.status(200).json(successResponse(null, "Pin status updated"));
  } catch (error) {
    next(error);
  }
};

/**
 * ARCHIVE NOTE
 */
exports.archiveNote = async (req, res, next) => {
  try {
    const { id } = req.params;
    await service.archiveNote(id);
    res.status(200).json(successResponse(null, "Note archived successfully"));
  } catch (error) {
    next(error);
  }
};

/**
 * UNARCHIVE NOTE
 */
exports.unarchiveNote = async (req, res, next) => {
  try {
    const { id } = req.params;
    
    // Ensure the service call is specifically unarchiveNote
    await service.unarchiveNote(id);

    res.status(200).json(successResponse(null, "Note unarchived successfully"));
  } catch (error) {
    next(error);
  }
};

/**
 * SEARCH NOTES
 */
exports.searchNotes = async (req, res, next) => {
  try {
    const { q } = req.query;
    const results = await service.searchNotes(q);
    res.status(200).json(successResponse(results, "Search completed"));
  } catch (error) {
    next(error);
  }
};