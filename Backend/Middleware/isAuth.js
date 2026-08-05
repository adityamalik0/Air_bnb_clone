const jwt = require('jsonwebtoken');

const isAuth = (req, res, next) => {
    try {
        const { token } = req.cookies;

        // 1. Check if token exists
        if (!token) {
            // 401 Unauthorized is the standard code for missing authentication
            return res.status(401).json({ message: "Unauthorized: No token provided" });
        }

        // 2. Verify token
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        
        // 3. Attach userId to request
        req.userId = decoded.userId;
        
        // 4. Move to the next middleware/controller
        next();

    } catch (error) {
        console.error("Authentication error:", error.message);

        // Agar JWT expire ho gaya ya manipulate kiya gaya hai, toh 401 bhejein (Server Error 500 nahi)
        return res.status(401).json({
            message: "Unauthorized: Invalid or expired token"
        });
    }
};

module.exports = isAuth;