
const Template = require("../models/Template");
const User = require("../models/User");
const uploadToCloudinary = require("../config/uploadToCloudinary");

// Upload a new Word template
const createTemplate = async (req, res) => {
    let uploadedAsset = null;

    try {
        const {
            title,
            description,
            category,
            uploadedBy,
            formFields
        } = req.body;

        // Check uploaded file
        if (!req.file) {
            return res.status(400).json({
                success: false,
                message: "Please upload a Word template"
            });
        }

        // Validate required fields
        if (!title || !category || !uploadedBy) {
            return res.status(400).json({
                success: false,
                message: "Title, category and uploader are required"
            });
        }

        // Check uploader
        const user = await User.findById(uploadedBy);

        if (!user || !user.isActive) {
            return res.status(404).json({
                success: false,
                message: "Active uploader not found"
            });
        }

        // Parse optional form fields
        let parsedFields = [];

        if (formFields) {
            parsedFields = JSON.parse(formFields);

            if (!Array.isArray(parsedFields)) {
                return res.status(400).json({
                    success: false,
                    message: "Form fields must be an array"
                });
            }
        }

        // Upload template to Cloudinary
        uploadedAsset = await uploadToCloudinary(
            req.file.buffer,
            req.file.originalname
        );

        // Save template details in MongoDB
        const template = await Template.create({
            title,
            description,
            category,
            templateFileUrl: uploadedAsset.secure_url,
            cloudinaryPublicId: uploadedAsset.public_id,
            originalFileName: req.file.originalname,
            fileType: req.file.mimetype,
            fileSize: req.file.size,
            formFields: parsedFields,
            uploadedBy
        });

        return res.status(201).json({
            success: true,
            message: "Template uploaded successfully",
            template
        });

    } catch (error) {
        console.error("Template upload error:", error);

        // Delete Cloudinary asset if database saving fails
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
                console.error(
                    "Template cleanup failed:",
                    cleanupError.message
                );
            }
        }

        return res.status(500).json({
            success: false,
            message: "Template upload failed"
        });
    }
};

module.exports = {
    createTemplate
};
