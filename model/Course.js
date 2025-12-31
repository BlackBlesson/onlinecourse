const mongoose = require('mongoose')

const CourseSchema= new mongoose.Schema({
    title:{type:String},
    description:{type:String},
    teacherId:{type:mongoose.Schema.Types.ObjectId,ref:"User"}
})

mongoose.exports=mongoose.model("Course",CourseSchema)