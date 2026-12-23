const express= require("express");
const app=express();
app.get("/",(req,res)=>{
    res.send("Institution tracker backend");
});

app.get("/api/health",(req,res)=>{
    res.status(200).json({
        success: true,
        message: "Backend is running"
    });
});

module.exports=app;