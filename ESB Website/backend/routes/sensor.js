const express = require('express')
const getData = require('../controllers/sensorconn')
const router = express.Router()



router.get('/:sensor&:time', getData)

module.exports = router