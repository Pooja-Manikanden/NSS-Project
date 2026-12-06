
const Document = require("../models/Document");
const User = require("../models/User");
const uploadToCloudinary = require("../config/uploadToCloudinary");

// Create a document and upload its file
const createDocument = async (req, res) => {
    let uploadedAsset = null;

    try {
        const {
            title,
            description,
            category,
            uploadedBy
        } = req.body;

        if (!req.file) {
            return res.status(400).json({
                success: false,
                message: "Please upload a document"
            });
        }

        if (!title || !category || !uploadedBy) {
            return res.status(400).json({
                success: false,
                message: "Title, category and uploader are required"
            });
        }

        const user = await User.findById(uploadedBy);

        if (!user || !user.isActive) {
            return res.status(404).json({
                success: false,
                message: "Active uploader not found"
            });
        }

        // Upload actual file to Cloudinary
        uploadedAsset = await uploadToCloudinary(
            req.file.buffer,
            req.file.originalname
        );

        // Save document information in MongoDB
        const document = await Document.create({
            title,
            description,
            category,
            uploadedBy,
            fileUrl: uploadedAsset.secure_url,
            cloudinaryPublicId: uploadedAsset.public_id,
            fileName: req.file.originalname,
            fileType: req.file.mimetype,
            fileSize: req.file.size
        });

        res.status(201).json({
            success: true,
            message: "Document uploaded successfully",
            document
        });

    } catch (error) {
        console.error("Document upload error:", error);

        // Remove uploaded file if database saving fails
        if (uploadedAsset) {
            try {
                const cloudinary = require("../config/cloudinary");

                await cloudinary.uploader.destroy(
                    uploadedAsset.public_id,
                    {
                        resource_type: "raw",
                        type: "authenticated"
                    }
                );
            } catch (cleanupError) {
                console.error("Cloudinary cleanup failed:", cleanupError.message);
            }
        }

        res.status(500).json({
            success: false,
            message: "Document upload failed"
        });
    }
};

// Get all documents
const getAllDocuments = async (req, res) => {
    try {
        const documents = await Document.find()
            .populate("uploadedBy", "name email role")
            .populate("reviewedBy", "name email");

        res.status(200).json({
            success: true,
            count: documents.length,
            documents
        });

    } catch (error) {
        console.error("Get documents error:", error);

        res.status(500).json({
            success: false,
            message: "Failed to retrieve documents"
        });
    }
};

// Get a document by ID
const getDocumentById = async (req, res) => {
    try {
        const document = await Document.findById(req.params.id)
            .populate("uploadedBy", "name email role")
            .populate("reviewedBy", "name email");

        if (!document) {
            return res.status(404).json({
                success: false,
                message: "Document not found"
            });
        }

        res.status(200).json({
            success: true,
            document
        });

    } catch (error) {
        console.error("Get document error:", error);

        res.status(500).json({
            success: false,
            message: "Failed to retrieve document"
        });
    }
};

module.exports = {
    createDocument,
    getAllDocuments,
    getDocumentById
};
