const express = require('express')
const router=express.Router()
const Course= require('../model/Course')
const Lesson =require('../model/Lesson')

const createCourse =async(req,res)=>{
    try{
        const course =await Course.create({
            title:req.body.title,
            description:req.body.description,
            teacherId:req.user.id
        })
        res.status(200).json({message:"Successfully created",course})
    }catch(err){
        res.status(500).json({error:'failed to post course'})
    }
}

const updateCourse=(req,res)=>{
    try{
        const update = Course.findByIdAndUpdate(req.params.id,req.body,{new:true})
        res.status(200).json({message:"Successfully updated",update})
    }catch(err){
        res.status(500).json({error:'failed to update course'})
    }
}

const deleteCourse=async(req,res)=>{
    try{
        const deletes = await Course.findByIdAndDelete(req.params.id)
        res.status(200).json({message:"Successfully deleted",deletes})
    }catch(err){
        res.status(500).json({error:'failed to delete course'})
    }
}

const createLessons =async(req,res)=>{
    try{
        const addingLesson = await Lesson.create({
            courseId:req.body.courseId,
            title:req.body.title,
            description:req.body.description,
            fileUrl:req.body.fileUrl
        })
        res.status(200).json({message:"Successfully added lesson",addingLesson})    
    }catch(err){
        res.status(500).json({error:'failed to add lesson'})
    }
}


module.exports={createCourse,updateCourse,deleteCourse,createLessons}