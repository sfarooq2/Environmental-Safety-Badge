const mongoose = require('mongoose') // allows us to use mangodb easier

const Schema = mongoose.Schema

const SensorSchema = new Schema({
    name:{
        type: String,
        required: true
    },
    threshold:{
        type: Number,
        required: true
    },
    thresholdOp:{
        type: Number
    }
}, {timestamps:true})


module.exports = mongoose.model('Sensor', SensorSchema)