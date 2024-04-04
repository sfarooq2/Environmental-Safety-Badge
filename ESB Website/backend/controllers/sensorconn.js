const Data = require('../models/sensormod')
const mongoose = require('mongoose')


// admin user Get
const getUserData = async (req, res) =>{
    const sensor = req.params.sensor
    const stime = new Date("2024-03-22T20:15:21.420Z") // new Date(year,month,day,hours,minutes,seconds,ms)
    const etime = new Date("2024-03-22T21:18:21.420Z")
    const emp = req.params.emp
    const badge = req.params.badge
    console.log(stime)
    console.log(etime)
    const data = await Data.find({
        Time: {
            $gte: stime,
            $lte: etime
        },
        SensorType: sensor,
        UserID: emp,
        BadgeNum: badge
    }).sort({createdAt: -1})
    //const data = await Data.find({sen})
    res.status(200).json(data)
}


// Regular user Get
const getDataTime = async (req, res) =>{
    const sensor = req.params.sensor
    const stime = new Date("2024-03-22T20:15:21.420Z") // new Date(year,month,day,hours,minutes,seconds,ms)
    const etime = new Date("2024-03-22T21:18:21.420Z")
    console.log(stime)
    console.log(etime)
    const data = await Data.find({
        Time: {
            $gte: stime,
            $lte: etime
        },
        SensorType: "Rad"
    }).sort({createdAt: -1})
    //const data = await Data.find({sen})
    res.status(200).json(data)
}

// Find all documents (TEST)
const getData = async (req, res)=>{
    const data = await Data.find({}).sort({createdAt: -1})
    res.status(200).json(data)
}

// Insert Fake Data
const postData = async (req, res) =>{
    const Time = new Date('2024-03-22T20:18:21.420Z')
    const UserID = 1 // Username 
    const BadgeNum = 1
    const SensorType = "Rad"
    const Reading = '20'
    try{
        const data = await Data.create({UserID, BadgeNum, Time, SensorType, Reading})
        res.status(200).json(data)
    } catch (error){
        res.status(400).json({error: error.message})
    }
}

module.exports = {
    getData,
    postData,
    getDataTime
}