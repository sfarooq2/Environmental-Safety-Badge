//-----------Config------------//
// npm install dotenv 
require('dotenv').config() // Enables us to use variables in the .env file

//------------Modules---------------//
const express = require('express')

//--------------------Express app---------------//
const app = express() 

//--------------Middleware------------------//
app.use((req,res,next)=>{
    console.log(req.path, req.method)
    next() // Allows the program to move on
})


//---------------Routes-------------------//
app.get('/', (req, res)=>{
    console.log('Connected')
    res.json({message: "Connected"}) // Display information to the user
})

//-----------------Listening for requests-----------------//
app.listen(process.env.PORT, ()=> {
    // Terminal Command to run backend folder is npm run dev
    console.log('listening on port '+process.env.PORT) 
})