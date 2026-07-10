import mongoose, { mongo } from "mongoose";
import { configDotenv } from "dotenv";

configDotenv()

const db_url = process.env.DB_URL;

const ConnectDb = async()=>{

    try{

        if(!db_url){
            throw new Error("Missing db connection string")
        }

        await mongoose.connect(db_url);
        console.log(`Database connected successfully `)

    }catch(err){
       console.log(`Error connecting to db : ${err.message}`)
    }
   
}

export default ConnectDb;