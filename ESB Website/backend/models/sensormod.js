const mongoose = require('mongoose') // allows us to use mangodb easier

const Schema = mongoose.Schema

const SensorSchema = new Schema({
    UserID: { // Username
        type: mongoose.Schema.Types.ObjectId,
        required: true
    },
    BadgeNum: {
        type: Number,
        required: true
    },
    Time:{
        type: Date,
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
}, {timestamps:true})


module.exports = mongoose.model('Data', SensorSchema)