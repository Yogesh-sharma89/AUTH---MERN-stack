import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import cookieParser from "cookie-parser";
import ConnectDb from "./src/config/db.js";
import authRouter from "./src/routes/auth.route.js";

dotenv.configDotenv();

const app = express();

const port = process.env.PORT || 5000;

app.use(express.json());
app.use(express.urlencoded({extended:true}))
app.use(cors({
  origin:["http://localhost:5173"],
  methods:["GET","POST","PUT","PATCH"],
  credentials:true,
}));
app.use(cookieParser());


app.use("/api/auth",authRouter);

app.get("/", (req, res) => {
  res.json({ message: "Server is up ad running ", success: true });
});

const IntializeConnection = async () => {
  try {
    await ConnectDb();

    app.listen(port, () => {
      console.log(`Server is listening at port ${port}`);
    });

  } catch (err) {
    console.log(`Error in intialize connection ${err.message}`)
    process.exit(1)
  }
};

IntializeConnection();
