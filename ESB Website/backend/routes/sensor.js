const express = require("express")

const Sensor = require('../models/sensormod')
const { getSensors, getSensor ,postSensor, updateSensor } = require("../controllers/sensorconn")
const router = express.Router()

// Get all Sensors name
router.get('/', getSensors)

router.get('/:id', getSensor)

// Post a new Sensor
router.post('/', postSensor)

// Update a sensor
router.patch('/:id', updateSensor)

module.exports = router