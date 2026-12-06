
const mongoose = require("mongoose");

const templateSchema = new mongoose.Schema(
    {
        title: {
            type: String,
            required: true,
            trim: true
        },

        description: {
            type: String,
            trim: true
        },

        category: {
            type: String,
            required: true,
            enum: [
                "event_report",
                "activity_report",
                "permission_letter",
                "attendance",
                "certificate",
                "other"
            ]
        },

        templateFileUrl: {
            type: String,
            required: true
        },

        cloudinaryPublicId: {
            type: String,
            required: true
        },

        originalFileName: {
            type: String,
            required: true
        },

        fileType: {
            type: String,
            required: true
        },

        fileSize: {
            type: Number,
            required: true
        },

        formFields: [
            {
                fieldName: {
                    type: String,
                    required: true
                },

                label: {
                    type: String,
                    required: true
                },

                fieldType: {
                    type: String,
                    enum: [
                        "text",
                        "textarea",
                        "number",
                        "date"
                    ],
                    default: "text"
                },

                required: {
                    type: Boolean,
                    default: true
                }
            }
        ],

        uploadedBy: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true
        },

        isActive: {
            type: Boolean,
            default: true
        }
    },
    {
        timestamps: true
    }
);

const Template = mongoose.model("Template", templateSchema);

module.exports = Template;
