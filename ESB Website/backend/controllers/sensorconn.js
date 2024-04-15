const Sensor = require('../models/sensormod')
const mongoose = require('mongoose')

// Get all sensors
const getSensors = async (req, res) =>{
    const sensor = await Sensor.find({}).sort({createdAt: -1})
    res.status(200).json(sensor)
}

// Post a Sensor
const postSensor = async (req, res) =>{
    const name = req.body.sensor


    try{
        const sensor = await Sensor.create({name})
        res.status(200).json(sensor)
    }
    catch (error){
        res.status(400).json({error: error.message})
    }
    
}

module.exports = {
    getSensors,
    postSensor
}