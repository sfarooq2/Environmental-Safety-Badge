require('dotenv').config()
const express = require("express")
const workoutRoutes = require("./routes/workout")
const mongoose = require('mongoose')
//----------------------Express app----------------------------//
const app = express()

//-------------------Middleware------------------------//

app.use(express.json())
app.use((req, res, next)=> {
    console.log(req.path, req.method)
    next()
})

//---------------------Routes------------------------//
app.use('/api/workouts', workoutRoutes)

mongoose.connect(process.env.MONGO_URI)
.then(()=>{
    // Listen for request
    app.listen(process.env.PORT, () =>{
        console.log("connected to db listening on port 3000")
    })
})
.catch((error)=>{
    console.log(error)
})


