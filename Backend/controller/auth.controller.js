const User = require('../model/user.model');
const gentoken = require('../config/token');
const bcrypt = require('bcrypt');

const signUp = async (req, res) => {
    try {
        const { name, email, password } = req.body;

        // Basic Validation
        if (!name || !email || !password) {
            return res.status(400).json({ message: "Please provide name, email, and password" });
        }

        // Check if user already exists
        let existingUser = await User.findOne({ email });
        if (existingUser) {
            return res.status(400).json({ message: "User already exists with this email" });
        }

        // Hash Password
        let salt = await bcrypt.genSalt(10);
        let hashpassword = await bcrypt.hash(password, salt);
        
        // Create User
        let user = await User.create({ name, email, password: hashpassword });

        // Generate Token
        let token = await gentoken(user._id);

        // Set Cookie
        res.cookie("token", token, {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production", // Changed to NODE_ENV
            sameSite: "strict",
            maxAge: 7 * 24 * 60 * 60 * 1000 // 7 days
        });

        // Hide password before sending response
        user.password = undefined;
        return res.status(201).json({ message: "User created successfully", user });

    } catch (error) {
        console.error("SignUp Error:", error);
        return res.status(500).json({ message: "Internal server error during sign up" });
    }
};

const login = async (req, res) => {
    try {
        const { email, password } = req.body;

        // Basic Validation
        if (!email || !password) {
            return res.status(400).json({ message: "Please provide email and password" });
        }

        // Fetch User (Removed heavy .populate to make login blazingly fast)
        let user = await User.findOne({ email });

        // Generic error message for security (prevents user enumeration attacks)
        if (!user) {
            return res.status(401).json({ message: "Invalid email or password" });
        }

        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            return res.status(401).json({ message: "Invalid email or password" });
        }

        // Generate Token
        let token = await gentoken(user._id);

        // Set Cookie
        res.cookie("token", token, {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production", // Changed to NODE_ENV
            sameSite: "strict",
            maxAge: 7 * 24 * 60 * 60 * 1000
        });

        // Hide password before sending response
        user.password = undefined;
        return res.status(200).json({ message: "Login successful", user });

    } catch (error) {
        console.error("Login Error:", error);
        return res.status(500).json({ message: "Internal server error during login" });
    }
};

const logout = async (req, res) => {
    try {
        // Clear cookie with exact same options it was created with (for cross-browser compatibility)
        res.clearCookie("token", {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: "strict"
        });
        
        return res.status(200).json({ message: "Logout successful" });
    } catch (error) {
        console.error("Logout Error:", error);
        return res.status(500).json({ message: "Internal server error during logout" });
    }
};

module.exports = { signUp, login, logout };