const jwt = require('jsonwebtoken');

const gentoken = (userId) => {
    try {
        // Validation check for secret key
        if (!process.env.JWT_SECRET) {
            throw new Error("JWT_SECRET is not defined in environment variables");
        }

        // jwt.sign is synchronous by default, no need for 'await'
        const token = jwt.sign(
            { userId }, 
            process.env.JWT_SECRET, 
            { expiresIn: "7d" }
        );
        
        return token;
    } catch (error) {
        // Log the actual error for debugging
        console.error("Token generation error:", error.message);
        
        // Throw error so the calling function (login/signup) can catch it
        throw new Error("Failed to generate authentication token");
    }
};

module.exports = gentoken;