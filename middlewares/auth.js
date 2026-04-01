const jwt = require("jsonwebtoken");
require("dotenv").config();

// auth middleware
exports.auth = (req, res, next) => {
    try {
        // token extract from body, cookie, or header
        const token =
            req.body.token ||
            req.cookies?.token ||
            req.header("Authorization")?.replace("Bearer ", "");

        if (!token) {
            return res.status(401).json({
                success: false,
                message: "Token Missing",
            });
        }

        try {
            const decode = jwt.verify(token, process.env.JWT_SECRET);
            console.log("Decoded:", decode);
            req.user = decode;
        } catch (error) {
            return res.status(401).json({
                success: false,
                message: "Token is invalid",
            });
        }

        next();
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: "Something went wrong while verifying the token",
        });
    }
};

// student middleware
exports.isStudent = (req, res, next) => {
    try {
        if (!req.user || req.user.role !== "Student") {
            return res.status(403).json({
                success: false,
                message: "This is a protected route for students",
            });
        }
        next();
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: "User role is not matching",
        });
    }
};

// admin middleware
exports.isAdmin = (req, res, next) => {
    try {
        if (!req.user || req.user.role !== "Admin") {
            return res.status(403).json({
                success: false,
                message: "This is a protected route for admin",
            });
        }
        next();
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: "User role is not matching",
        });
    }
};