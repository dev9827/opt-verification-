const express=require("express")
const {initializeFirebase,getFireStore, getDatabase }=require("./Config/Firebase")

require("dotenv").config();
const app=express();
const PORT=process.env.PORT
const userRouter=require("./Routes/otpSender")


initializeFirebase();
const db=getDatabase();

app.use(express.json());
app.use((error, req, res, next)=>{
    console.log("unhandled error:", error);
    res.status(500).json({
        error:"internal server error",
    })
})
app.listen(PORT,()=>{
    console.log("server is up and running");
})
app.get("/",(req, res)=>{
    return res.status(200).json({
        message:"server is listening on port  3000",
    })
})
app.use("/",userRouter);
module.exports=app;