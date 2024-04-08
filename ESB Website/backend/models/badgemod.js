const mongoose = require('mongoose') // allows us to use mangodb easier

const Schema = mongoose.Schema

const BadgeSchema = new Schema({
    name:{
        type: String,
        required: true
    }
}, {timestamps:true})


module.exports = mongoose.model('Badge', BadgeSchema)