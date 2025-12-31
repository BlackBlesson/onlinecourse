const express = require('express')
const app = express()
const cors = require('cors')
PORT = 3000

app.use(cors())

app.use('/teacher',require('./routes/teacher'))
app.use('/student',require('./routes/student'))

app.listen(PORT,()=>{
    console.log('Server is running on port ',PORT)
})