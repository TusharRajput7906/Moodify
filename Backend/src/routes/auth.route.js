const express = require("express");
const authRouter = express.Router();
const userController = require("../controllers/auth.controller");
const userMiddleware = require("../middleware/auth.middleware");


authRouter.post("/register",userController.userRegisterController);

authRouter.post("/login",userController.userLoginController);

authRouter.get("/getMe",userMiddleware.authUser,userController.getMeController);

authRouter.get("/logout",userController.logoutController);

module.exports = authRouter;