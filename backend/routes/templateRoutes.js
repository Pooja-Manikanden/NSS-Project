
const express = require("express");
const router = express.Router();

const {
    createTemplate
} = require("../controllers/templateController");

const templateUpload = require("../middleware/templateUploadMiddleware");

// Upload a Word template
router.post(
    "/",
    templateUpload.single("file"),
    createTemplate
);

module.exports = router;
