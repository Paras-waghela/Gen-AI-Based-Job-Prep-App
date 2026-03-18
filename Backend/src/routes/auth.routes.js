const { Router } = require("express");
const authController = require("../controllers/auth.controller.js");
const authMiddleware = require("../middleware/auth.middleware.js");

const authRouter = Router();

/**
 * @route POST /api/auth/register
 * @description Register a new user
 * @access Public 
*/
authRouter.post("/register", authController.registerUserController);

/**
 * @route POST /api/auth/login
 * @description Login an existing user
 * @access Public 
*/
authRouter.post("/login", authController.loginUserController);

/**
 * @route GET /api/auth/logout
 * @description Logout an existing user
 * @access Public 
*/
authRouter.get("/logout", authController.logoutUserController);

/**
 * @route GET /api/auth/currentUser
 * @description Get current logged in user details
 * @access Private (Requires token in cookies)
*/
authRouter.get("/currentUser", authMiddleware.authUser, authController.currentUserController);    

module.exports = authRouter;