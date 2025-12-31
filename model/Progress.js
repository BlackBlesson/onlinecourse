const mongoose = require('mongoose');

const ProgressSchema= new mongoose.Schema({
    studentId:{
        type:mongoose.Schema.Types.ObjectId,ref:"User"
    },
    lessonId:{
        type:mongoose.Schema.Types.ObjectId,ref:"Lesson"
    },
    percentage:{
        type:Number
    }
})

module.exports=mongoose.model("Progress",ProgressSchema);