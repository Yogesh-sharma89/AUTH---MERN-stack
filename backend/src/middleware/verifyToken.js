
import jwt from "jsonwebtoken";
import dotenv from "dotenv";

dotenv.config();
const jwtSecret = process.env.JWT_SECRET_KEY;

const verifyToken = async(req,res,next)=>{
    const token = req.cookies.token;

    try{

        if(!token){
            return res.status(401).json({message:"Unauthorized access"})
        }

        if(!jwtSecret){
            return res.status(404).json({message:"JWT secret is missing",success:false})
        }


        const decoded = jwt.verify(token,jwtSecret);

        if(!decoded){
            return res.status(401).json({message:"Unautorized - Invalid token",success:false})
        }

        req.userId = decoded.userId;

        next();

    
        
    }catch(err){
        console.log("Errror in verify token : ",err.message);
        return res.status(200).json({
            message:"failed t verify token",
            success:false
        })
    }
}

export default verifyToken;