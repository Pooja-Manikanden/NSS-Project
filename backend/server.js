
const express = require("express");
const cors = require("cors");
require("dotenv").config();

// Database connection
const connectDB = require("./config/db");

// Import routes
const userRoutes = require("./routes/userRoutes");
const documentRoutes = require("./routes/documentRoutes");
const templateRoutes = require("./routes/templateRoutes");

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Home route
app.get("/", (req, res) => {
    res.status(200).json({
        success: true,
        message: "NSS Document Portal Backend is running!"
    });
});

// User routes
app.use("/api/users", userRoutes);

// Document routes
app.use("/api/documents", documentRoutes);

// Template routes
app.use("/api/templates", templateRoutes);

// Start server
const startServer = async () => {
    try {
        await connectDB();

        const PORT = process.env.PORT || 5000;

        app.listen(PORT, () => {
            console.log(`Server running on port ${PORT}`);
        });

    } catch (error) {
        console.error("Server startup failed:", error.message);
        process.exit(1);
    }
};

startServer();
