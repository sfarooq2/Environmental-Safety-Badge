const express = require("express")

const Sensor = require('../models/sensormod')
const { getSensors, postSensor } = require("../controllers/sensorconn")
const router = express.Router()

// Get all Sensors name
router.get('/', getSensors)

// Post a new Sensor
router.post('/', postSensor)

module.exports = router