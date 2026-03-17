const express = require("express");
const router = express.Router();

const controller = require("./notes.controller");
const logger = require("../../utils/logger");

/*
Route logger middleware
Logs every request hitting notes routes



/*
--------------------------------
SEARCH ROUTE
Placed before :id routes
--------------------------------
*/
router.get("/search", controller.searchNotes);


/*
--------------------------------
GET NOTES
--------------------------------
*/
router.get("/", controller.getNotes);


/*
--------------------------------
GET ARCHIVED NOTES
--------------------------------
*/
router.get("/archived", controller.getArchived);


/*
--------------------------------
CREATE NOTE
--------------------------------
*/
router.post("/", controller.createNote);


/*
--------------------------------
UPDATE NOTE
--------------------------------
*/
router.put("/:id", controller.updateNote);


/*
--------------------------------
DELETE NOTE
--------------------------------
*/
router.delete("/:id", controller.deleteNote);


/*
--------------------------------
PIN / UNPIN NOTE
--------------------------------
*/
router.patch("/:id/pin", controller.pinNote);


/*
--------------------------------
ARCHIVE NOTE
--------------------------------
*/
router.patch("/:id/archive", controller.archiveNote);
router.patch("/:id/unarchive", controller.unarchiveNote); // Make sure this isn't controller.archiveNote

module.exports = router;