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
    res.json({message: "GET all documents"}) // Display information to the user
})
app.get('/:id', (req, res)=>{
    id = req.params.id
    res.json({message: "GET a single document "+id}) // Display information to the user
})
app.post('/', (req,res)=>{
    res.json({message: "POST a new document"})
})
app.delete('/:id', (req,res)=>{
    id = req.params.id
    res.json({message: "DELETE a document "+id})
})
// app.put
//-----------------Listening for requests-----------------//
app.listen(process.env.PORT, ()=> {
    // Terminal Command to run backend folder is npm run dev
    console.log('listening on port '+process.env.PORT) 
})