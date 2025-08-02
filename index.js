const express = require("express");;
const app = express();
const router = require("./routes/route.js");
const mongoose = require("mongoose")
const dotenv = require("dotenv");
dotenv.config();


app.use(express.json());
app.use("/v1",router);

mongoose.connect(process.env.MONGO_URL).then(()=>{
    console.log("Database connected successfully");
}).catch((err)=>{
    console.error("Database connection failed:", err);
})


app.listen(8080 , ()=>{
    console.log("server started");
})