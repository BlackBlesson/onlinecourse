const mongoose = require('mongoose')

const LessonSchema = new mongoose.Schema({
    courseId:{type:mongoose.Schema.Types.ObjectId,ref:"Course"},
    title:{
        type:String
    },
    description:{
        type:String
    },
    fileUrl:String
}
)

module.exports=mongoose.model("Lesson",LessonSchema)