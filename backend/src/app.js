
const express=require("express");
const multer=require("multer")
const cores=require("cors");
const uploadFile=require("./services/storage.services");
const postmodel = require("./models/post.model");
const upload=multer({storage:multer.memoryStorage()})
const app=express();
app.use(cors());
app.use(express.json());
app.post('/create-post', upload.single("image") ,async(req,res)=>{
    console.log(req.body)
    console.log(req.file);
    const result=await uploadFile(req.file.buffer)
    console.log(result);
    const post=await postmodel.create({
        image:result.url,
        caption:req.body.caption

    })
    return res.status(201).json({
        message:"post created successsfully",
        post
    })
})
app.get("/posts",async(req,res)=>{
    const posts=await postmodel.find()
    return res.status(200).json({
        message:"post fetched successsfully",
        posts
    })
})
module.exports=app;