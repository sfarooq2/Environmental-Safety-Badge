const mongoose = require('mongoose') // allows us to use mangodb easier

const Schema = mongoose.Schema

const SensorSchema = new Schema({
    name:{
        type: String,
        required: true
    }
}, {timestamps:true})


module.exports = mongoose.model('Sensor', SensorSchema)