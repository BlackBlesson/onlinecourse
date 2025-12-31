const Course = require("../model/Course");
const Lesson = require("../model/Lesson");
const Progress = require("../model/Progress");

const viewCourse =async(req,res)=>{
    try{
        const courses= await Course.find()
        res.status(200).json({message:"Successfully fetched",courses})
    }catch(err){
        res.status(500).json({error:'failed to fetch courses'})
    }
}

const viewLessons =async(req,res)=>{
    try{
        const lessons =await Lesson.findById(req.params.id)
        const progres = await Progress.findOne({
            studentId:req.user.id,
            lessonId:req.params.id
        })
        res.status(200).json({message:"Successfully fetched",lessons,progres})
    }catch(err){
        res.status(500).json({error:'failed to fetch lessons'})
    }
}

const updateProgress =async(req,res)=>{
    try{
        const updated = await Progress.findOneAndUpdate({
            studentId:req.user.id,
            lessonId:req.params.id
        },{
            percentage:req.body.percentage},
            {new:true,upsert:true})
        res.status(200).json({message:"Successfully updated",updated})

    }catch(err){
        res.status(500).json({error:'failed to update progress'})   
    }
}

module.exports={viewCourse,viewLessons,updateProgress}