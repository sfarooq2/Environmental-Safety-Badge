const mongoose = require("mongoose")

const Schema = mongoose.Schema
//-----IF trying to make the collection already apart of an existing database then add the collection name after mangodb.net/collection -----------------------------------↓
//MONGO_URI=mongodb+srv://Jacob:something@capstone-cluster.plhg9yw.mongodb.net/Test?retryWrites=true&w=majority&appName=Capstone-Cluster 
const workoutSchema = new Schema({ 
    title: {
        type: String,
        requried: true
    },
    reps:{
        type: Number,
        required: true
    },
    load:{
        type: Number,
        required: true
    },
    user_id : {
        type: String,
        required: true
    }
}, {timestamps: true})

module.exports = mongoose.model("Workout", workoutSchema)