import jwt from "jsonwebtoken";
import dotenv from "dotenv"

dotenv.configDotenv();

const secretKey = process.env.JWT_SECRET_KEY;

const getJwtTokenAndSetCookies = (res,userId)=>{

    if(!secretKey){
        throw new Error("Missing jwt secret key");
    }
 
    const token = jwt.sign({userId},secretKey,{expiresIn:"7d"});

    res.cookie("token",token,{
        httpOnly:true,
        secure:process.env.NODE_ENV === 'production',
        sameSite:"strict",
        maxAge :  7 * 24 *60 * 60 *1000   //7 days
    })
    return token;
}

export default getJwtTokenAndSetCookies;