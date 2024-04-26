const Sensor = require('../models/sensormod')
const mongoose = require('mongoose')

// Get all sensors
const getSensors = async (req, res) =>{
    const sensor = await Sensor.find({}).sort({createdAt: -1})
    res.status(200).json(sensor)
}

const getSensor = async (req, res) =>{
    const {id} = req.params
    if (!mongoose.Types.ObjectId.isValid(id)) {
        return res.status(404).json({error: 'No such user'})
      }
    
      const sensor = await Sensor.findById(id)
    
      if (!sensor) {
        return res.status(404).json({error: 'No such user'})
      }
    
      res.status(200).json(sensor)
}

// Post a Sensor
const postSensor = async (req, res) =>{
    const name = req.body.sensor
    const threshold = req.body.threshold
    let newsen = {name, threshold}
    if(req.body.thresholdOp){
        if(req.body.thresholdOp.trim() != ''){
            const thresholdOp = req.body.thresholdOp
            newsen = {name, threshold, thresholdOp}
        }
    }
    
    try{
        const sensor = await Sensor.create(newsen)
        res.status(200).json(sensor)
    }
    catch (error){
        res.status(400).json({error: error.message})
    }
    
}
const updateSensor = async (req, res) =>{
    const {id} = req.params
    if (!mongoose.Types.ObjectId.isValid(id)) {
        return res.status(404).json({error: 'No such sensor'})
    }
    const sensor = await Sensor.findOneAndUpdate({_id: id}, {...req.body})

    if(!sensor){
        return res.status(400).json({error: 'No such sensor'})
    }

    res.status(200).json(sensor)
}
module.exports = {
    getSensors,
    postSensor,
    updateSensor,
    getSensor
}