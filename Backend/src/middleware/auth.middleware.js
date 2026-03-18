const jwt = require("jsonwebtoken");
const blacklistModel = require("../models/token.blacklist.model.js");

const authUser = async (req, res, next) => {
    const token = req.cookies.token;

    if (!token) {
        return res.status(401).json({ message: "Unauthorized" });
    }

    const isBlacklisted = await blacklistModel.findOne({ token });

    if (isBlacklisted) {
        return res.status(401).json({ message: "Token is Invalid" });
    }

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET_KEY);
        req.user = decoded;
        next();
    } catch (err) {
        return res.status(401).json({ message: "Invalid token" });
    }
}

module.exports = {
    authUser
};