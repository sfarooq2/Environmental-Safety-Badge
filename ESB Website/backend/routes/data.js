const express = require('express')
const {getData, postData, getDataTime} = require('../controllers/dataconn')
const router = express.Router()


router.get('/', getDataTime)
//router.get('/:sensor&:stime&:etime', getData)

router.post('/', postData)

module.exports = router