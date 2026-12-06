
const User = require("../models/User");

// Create or update a user after successful authentication
const syncUser = async (req, res) => {
    try {
        const { auth0Id, name, email } = req.body;

        // Validate required fields
        if (!auth0Id || !name || !email) {
            return res.status(400).json({
                success: false,
                message: "Auth0 ID, name and email are required"
            });
        }

        const user = await User.findOneAndUpdate(
            { auth0Id },
            {
                $set: {
                    name,
                    email
                },
                $setOnInsert: {
                    auth0Id
                }
            },
            {
                new: true,
                upsert: true,
                runValidators: true,
                setDefaultsOnInsert: true
            }
        );

        res.status(200).json({
            success: true,
            message: "User synchronized successfully",
            user
        });

    } catch (error) {
        console.error("User synchronization error:", error);

        res.status(500).json({
            success: false,
            message: "Failed to synchronize user"
        });
    }
};

module.exports = { syncUser };
