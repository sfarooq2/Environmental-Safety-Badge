//-----------Config------------//
// npm install dotenv 
require('dotenv').config() // Enables us to use variables in the .env file

//------------Modules---------------//
const express = require('express') // npm install express
const mongoose = require('mongoose') // npm install mongoose
const dataRoutes = require('./routes/data')
const userRoutes = require('./routes/users')
const roleRoutes = require('./routes/roles')
const sensorRoutes = require('./routes/sensor')
const badgeRoutes = require('./routes/badge')
//--------------------Express app---------------//
const app = express() 

//--------------Middleware------------------//

app.use(express.json()) // allows body to go into the req object

app.use((req,res,next)=>{
    console.log(req.path, req.method)
    next() // Allows the program to move on
})


//---------------Routes-------------------//
app.use('/api/sensor', sensorRoutes)
app.use('/api/role', roleRoutes)
app.use('/api/user', userRoutes)
app.use('/api/data', dataRoutes)
app.use('/api/badge', badgeRoutes)
// connect to db
mongoose.connect(process.env.MONG_URI) // asynchronous
.then(()=>{
    //-----------------Listening for requests-----------------//
app.listen(process.env.PORT, ()=> {
    // Terminal Command to run backend folder is npm run dev
    console.log('listening on port '+process.env.PORT) 
    var datetime = new Date('2024-03-22T23:18:21.420Z')
    console.log(datetime)
}) 
})
.catch((error)=>{
    console.log(error)
})
