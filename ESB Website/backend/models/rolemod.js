const mongoose = require('mongoose') // allows us to use mangodb easier

const Schema = mongoose.Schema

const RoleSchema = new Schema({
    name:{
        type: String,
        required: true
    },
    power:{
        type: Number,
        required: true
    }
}, {timestamps:true})


module.exports = mongoose.model('Role', RoleSchema)