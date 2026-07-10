import UserModel from "../models/user.model.js";
import bcrypt from "bcryptjs";
import getVerificationToken from "../utils/getVerificationToken.js";
import getJwtTokenAndSetCookies from "../utils/getJwtTokenAndCookies.js";
import sendMail from "../config/sendEmail.js";
import { VerificationTemplate } from "../constants/verificationTemplate.js";
import { welcomeEmailTemplate } from "../constants/welcomeEmailTemplate.js";
import { response } from "express";
import crypto from "crypto";
import { ResetPasswordEmailTemplate } from "../constants/resetPasswordTemplate.js";
import dotenv from "dotenv";
import { resolveSoa } from "dns";
import { passwordResetDoneMailTemplate } from "../constants/passwordResetDoneTemplate.js";

dotenv.config();

const emailRegex =
    /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)*$/;

export const Singup = async (req, res) => {
    try {
        const { fullname, email, password } = req.body;

        if (!fullname || !email || !password) {
            throw new Error("All fields are required");
        }

        if (!emailRegex.test(email)) {
            throw new Error("Invalid eamil");
        }

        ///check if user already exists
        const existingUser = await UserModel.findOne({ email });

        if (existingUser) {
            return res.status(400).json({ message: "User already exists" });
        }

        //if not then do some things like hash the password
        const hashedPassword = await bcrypt.hash(password, 10);

        //now get the verification token
        const verificationToken = getVerificationToken();

        const user = await UserModel.create({
            fullname,
            email,
            password: hashedPassword,
            verificationToken,
            verificationTokenExpiresAt: Date.now() + 1 * 60 * 60 * 1000, //from now to one hour
        });

        getJwtTokenAndSetCookies(res, user._id); //generate jwt and set cookies

        //send verification email 
        await sendMail({
            subject: "Verify your email address to complete your Auth account setup",
            html: VerificationTemplate.replace("{link}", verificationToken),
            email: user.email
        })

        return res.status(201).json({
            message: "User registered successfully",
            user,
            success: true,
        });
    } catch (err) {
        return res
            .status(400)
            .json({ message: `Failed to create user , ${err.message}` });
    }
};

export const Login = async (req, res) => {
    
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            throw new Error("All fields are required");
        }

        if (!emailRegex.test(email)) {
            throw new Error("Invalid eamil");
        }

        ///check if user already exists
        const existingUser = await UserModel.findOne({ email }).select("+password");

        if (!existingUser) {
            return res.status(400).json({ message: "User doesn't exists . Please regsiter to continue" });
        }

        //then check the password 
        const isPasswordValid = await bcrypt.compare(password, existingUser.password);

        if (!isPasswordValid) {
            return res.status(400).json({ message: "Invalid credentials" })
        }

        //then generate jwt token to make user stay login for long time 

        getJwtTokenAndSetCookies(res, existingUser._id);

        existingUser.lastLoginAt = Date.now();
        await existingUser.save();

        const {password2,...user} = existingUser.toObject();


        return res.status(200).json({
            message: "Logged in successfully",
            success: true,
            user
        })

    } catch (err) {
        console.log("error in login : ", err);
        return res.status(400).json({
            message: "Login failed",
            success: false
        })
    }
};

export const Logout = async (req, res) => {
    res.clearCookie("token");

    return res.status(200).json({ message: 'Logout successfuly', success: true });
};


export const VerifyEmail = async (req, res) => {
    const { code } = req.body;
    try {

        if (!code || code.length > 6) {
            throw new Error("Invalid code")
        }

        //get user where code and compare date 
        const user = await UserModel.findOne({
            verificationToken: code,
            verificationTokenExpiresAt: { $gt: Date.now() }
        })

        if (!user) {
            throw new Error("Invalid or expired verfication code")
        }

        user.isVerified = true;
        user.verificationToken = undefined;
        user.verificationTokenExpiresAt = undefined;

        await user.save();

        await sendMail({
            subject: "🎉 Welcome to Auth! We're Excited to Have You",
            html: welcomeEmailTemplate.replace("{name}", user.fullname),
            email: user.email
        })

        return res.status(200).json({ message: "Verification completed successfully", success: true,user })

    } catch (err) {
        return res.status(400).json({ message: `Email verification failed : ${err.message}`, success: false })
    }
}

export const ForgotPassword = async (req, res) => {
    const { email } = req.body;

    if (!email || !emailRegex.test(email)) {
        return res.status(400).json({ message: "Invalid email", success: false })
    }

    try {

        const user = await UserModel.findOne({ email });

        if (!user) {
            return res.status(400).json({ message: "User not found!", success: false })
        }

        //if user existe then do one thing generate reset token and save in db 
        const resetToken = crypto.randomBytes(32).toString("base64url");

        user.resetPasswordToken = resetToken;
        user.resetPasswordTokenExpiresAt = Date.now() + 1 * 60 * 60 * 1000;

        await user.save();


        const resetUrl = `${process.env.CLIENT_BASE_URL}/forgot-password/${resetToken}`
        //now sen email
        await sendMail({
            subject: "Reset Your Auth Password",
            html: ResetPasswordEmailTemplate.replaceAll("{{RESET_PASSWORD_URL}}", resetUrl),
            email: user.email
        })

        return res.status(200).json({
            message: "Reset password mail sent",
            success: true
        })

    } catch (err) {

        console.log(`Error in forgot passsword controller : ${err.message}`);
        return res.status(400).json({
            message: "failed to send forgot password mail",
            success: false
        })

    }
}


export const ResetPassword = async (req, res) => {
    const { token } = req.params;
    const { password } = req.body;

    if (!token) {
        return res.status(400).json({ message: "Invalid request", success: false })
    }

    try {

        const user = await UserModel.findOne({
            resetPasswordToken: token,
            resetPasswordTokenExpiresAt: { $gt: Date.now() }
        })

        if (!user) {
            return res.status(401).json({
                message: "You are n't authorized to change the password",
                success: false
            })
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        //delete reset otke from db 
        user.resetPasswordToken = undefined;
        user.password = hashedPassword;
        user.resetPasswordTokenExpiresAt = undefined;


        await user.save();

        await sendMail({
            subject:"Your password has been updated successfully",
            html:passwordResetDoneMailTemplate.replaceAll("{{NAME}}",user.fullname),
            email:user.email
        })

        return res.status(200).json(
            {
                message: "Password reset successfully",
                success: true
            }
        )

    } catch (err) {
        console.log("Error in password reset controller", err.message);
        return res.status(400).json(
            {
                message: "Failed to reset password",
                success: false
            }
        )
    }



}

export const checkAuth = async(req,res)=>{
    const userId = req.userId;
    console.log("userId",userId)

    try{

        const user = await UserModel.findById(userId);

        if(!user){
            return res.status(404).json({message:"User not found",success:false})
        }

        return res.status(200).json({message:"User get successfully",success:true,user})

    }catch(err){

        console.log(`error in check-auth controller : ${err.message}`);
        return res.status(400).json({
            message:"Failed to get user data",
            success:false
        })

    }
}
