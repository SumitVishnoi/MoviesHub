const express = require("express")
const authController = require("../controllers/auth.controller")

const authRouter = express.Router()

/**
 * @route POST /api/auth/register
 * @description create a new user
 */
authRouter.post("/register", authController.register)

/**
 * @route POST /api/auth/login
 * @description login created user
 */
authRouter.post("/login", authController.login)

/**
 * @route GET /api/auth/logout
 * @description logout a current user
 */
authRouter.get("/logout", authController.logout)

module.exports = authRouter