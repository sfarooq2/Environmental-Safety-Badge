const mongoose = require('mongoose') // allows us to use mangodb easier

const Schema = mongoose.Schema

const sensorSchema = new Schema({
    UserID: {
        type: Number,
        required: true
    },
    BadgeNum: {
        type: Number,
        required: true
    },
    Time:{
        type: String,
        required: true
    },
    SensorType:{
        type: String,
        required:true
    },
    Reading:{
        type: String,
        required: true
    }
})