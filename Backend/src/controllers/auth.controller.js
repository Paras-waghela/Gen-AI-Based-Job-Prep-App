const userModel = require("../models/user.model");
const tokenBlacklistModel = require("../models/token.blacklist.model.js");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

/**
 * @name registerUserController
 * @description Register a new user, expects username, email and password in the request body.
 * @access Public 
*/

const registerUserController = async (req, res) => {
    const { username, email, password } = req.body;

    if (!username || !email || !password) {
        return res.status(400).json({ message: "All fields are required" });
    }

    const isUserAlreadyExists = await userModel.findOne({ 
        $or: [{ email },{ username }]
    });
    
    if (isUserAlreadyExists) {
        if(isUserAlreadyExists.username === username){
            return res.status(400).json({ message: `User already exists with '${username}' username` });
        }

        if(isUserAlreadyExists.email === email){
            return res.status(400).json({ message: `User already exists with '${email}' email` });
        }
    }

    const hash = await bcrypt.hash(password, 10);
    
    const newUser = await userModel.create({
        username,
        email,
        password: hash
    }); 

    const token = jwt.sign({ id: newUser._id, username: newUser.username }, process.env.JWT_SECRET_KEY, { expiresIn: "1d" });

    res.cookie("token", token, {
        httpOnly: true,        
        sameSite: process.env.NODE_ENV === 'production' ? 'none' : 'lax',       
        secure: process.env.NODE_ENV === 'production',
        maxAge: 24 * 60 * 60 * 1000  
    })

    res.status(201).json({
        message: "User registered successfully",
        user: {
            id: newUser._id,
            username: newUser.username,
            email: newUser.email
        }
    });
}

/**
 * @name loginUserController
 * @description Login an existing user, expects email and password in the request body.
 * @access Public 
*/

const loginUserController = async (req, res) => {
    const { email, password } = req.body;

    if (!email || !password) {
        return res.status(400).json({ message: "All fields are required" });
    }

    const user = await userModel.findOne({ email });

    if (!user) {
        return res.status(400).json({ message: "Invalid email or password" });
    }       

    const isPasswordValid = await bcrypt.compare(password, user.password);

    if (!isPasswordValid) {
        return res.status(400).json({ message: "Invalid email or password" });
    }

    const token = jwt.sign({ id: user._id, username: user.username }, process.env.JWT_SECRET_KEY, { expiresIn: "1d" });

    res.cookie("token", token, {
        httpOnly: true,        
        sameSite: process.env.NODE_ENV === 'production' ? 'none' : 'lax',       
        secure: process.env.NODE_ENV === 'production',
        maxAge: 24 * 60 * 60 * 1000  
    })

    res.status(200).json({
        message: "User logged in successfully",
        user: {
            id: user._id,   
            username: user.username,
            email: user.email
        }
    });
}

/**
 * @name logoutUserController
 * @description Logout user, expects token in cookies for authentication and adds the token 
 * to blacklist collection in database.
 * @access Public 
*/

const logoutUserController = async (req, res) => {
    const token = req.cookies.token;

    if (!token) {
        return res.status(400).json({ message: "Token is required" });
    }   

    await tokenBlacklistModel.create({ token });

    res.clearCookie("token");

    res.status(200).json({
        message: "User logged out successfully"
    });
}

/**
 * @name currentUserController
 * @description Get current logged in user details.
 * @access Private (Requires token in cookies)
 */

const currentUserController = async (req, res) => {
    const user = await userModel.findById(req.user.id);

    if (!user) {
        return res.status(404).json({ message: "User not found" });
    }

    res.status(200).json({
        message: "Current user details fetched successfully",
        user: {
            id: user._id,
            username: user.username,
            email: user.email
        }
    });
}

module.exports = { 
    registerUserController,
    loginUserController,
    logoutUserController,
    currentUserController
};