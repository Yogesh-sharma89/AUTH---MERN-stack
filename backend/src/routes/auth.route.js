import express from "express";
import { checkAuth, ForgotPassword, Login, Logout, ResetPassword, Singup, VerifyEmail } from "../controllers/auth.controller.js";
import verifyToken from "../middleware/verifyToken.js";

const authRouter = express.Router();

authRouter.get("/check-auth",verifyToken , checkAuth)

authRouter.post("/signup",Singup)
authRouter.post("/login",Login)
authRouter.post("/logout",Logout)

authRouter.post('/verify-email',VerifyEmail)

authRouter.post('/forgot-password',ForgotPassword);

authRouter.post("/reset-password/:token",ResetPassword)

export default authRouter;