const Data = require('../models/sensormod')
const mongoose = require('mongoose')

// get a object
const getData = async (req, res) =>{
    const sensor = req.params.sensor
    const time = req.params.time
    console.log(sensor)
    const data = await Data.find({sen})
    res.status(200).json(sensor)
}

module.exports = getData