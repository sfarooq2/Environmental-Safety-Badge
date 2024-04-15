const mongoose = require('mongoose') // allows us to use mangodb easier

const Schema = mongoose.Schema

const UserSchema = new Schema({
    name:{
        type: String,
        required: true
    },
    password:{
        type: String,
        required: true
    },
    rolename:{
        type: String,
        required: true
    }
}, {timestamps:true})


module.exports = mongoose.model('User', UserSchema)