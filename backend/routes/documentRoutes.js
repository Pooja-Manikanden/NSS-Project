
const express = require("express");
const router = express.Router();

const {
    createDocument,
    getAllDocuments,
    getDocumentById
} = require("../controllers/documentController");

const upload = require("../middleware/uploadMiddleware");

// Upload a document
router.post("/", upload.single("file"), createDocument);

// Get all documents
router.get("/", getAllDocuments);

// Get a document by ID
router.get("/:id", getDocumentById);

module.exports = router;
