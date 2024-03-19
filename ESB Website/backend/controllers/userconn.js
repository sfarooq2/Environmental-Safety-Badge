const User = require('../models/usermod')
const mongoose = require('mongoose')
// get all users
const getUsers = async (req, res) => {
    const users = await User.find({}).sort({createdAt: -1}) // finds all documents and sorts it in descending order

    res.status(200).json(users)
}

// get a single user
const getUser = async (req, res) => {
    const {id} = req.params.id

    if(!mongoose.Types.ObjectId.isValid(id)){
        return res.status(404).json({error: 'No such workout'})
    }

    const user = User.findById(id)

    if(!user){
        return res.status(404).json({error: 'No such user'})
    }
    res.status(200).json(user)

}
// post a user
const createUser = async (req, res) =>{
    const {name, rolename} = req.body
    // add a new user
    try{
        const user = await User.create({name, rolename})
        res.status(200).json(user)
    }
    catch (error){
        res.status(400).json({error: error.message})
    }
}

// update a user


// delete a user

module.exports = {
    createUser,
    getUsers,
    getUser
}