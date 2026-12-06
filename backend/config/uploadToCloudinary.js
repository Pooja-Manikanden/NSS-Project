
const cloudinary = require("./cloudinary");
const { randomUUID } = require("crypto");
const path = require("path");

const uploadToCloudinary = (fileBuffer, originalName) => {
    return new Promise((resolve, reject) => {

        const extension = path.extname(originalName).toLowerCase();

        const uploadStream = cloudinary.uploader.upload_stream(
            {
                folder: "nss-document-portal",
                resource_type: "raw",
                type: "authenticated",
                public_id: `${randomUUID()}${extension}`
            },
            (error, result) => {
                if (error) {
                    return reject(error);
                }

                resolve(result);
            }
        );

        uploadStream.end(fileBuffer);
    });
};

module.exports = uploadToCloudinary;
