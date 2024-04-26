const Data = require('../models/datamod')
const mongoose = require('mongoose')


// admin user Get
const getUserData = async (req, res) =>{
    const sensor = req.params.sensor
    const stime = new Date("2024-03-22T20:15:21.420Z") // new Date(year,month,day,hours,minutes,seconds,ms)
    const etime = new Date("2024-03-22T21:18:21.420Z")
    const user = req.params.user
    const badge = req.params.badge
    console.log(stime)
    console.log(etime)
    const data = await Data.find({
        Time: {
            $gte: stime,
            $lte: etime
        },
        SensorType: sensor,
        UserID: user,
        BadgeNum: badge
    }).sort({createdAt: -1})
    //const data = await Data.find({sen})
    res.status(200).json(data)
}


// Regular user Get
const getDataTime = async (req, res) =>{
    const sensor = req.params.sensor
    //const stime = new Date("2024-03-22T20:15:21.420Z") // new Date(year,month,day,hours,minutes,seconds,ms)
    const etime = new Date(req.params.etime)
    const stime = new Date(req.params.stime)
    const user = req.params.user
    const badge = req.params.badge
    //const etime = new Date(req.params.etime)
    console.log("Stime is: "+stime)
    //console.log(etime)
    const data = await Data.find({
        Time: {
            $gte: stime,
            $lte: etime
        },
        SensorType: sensor,
        UserID: user,
        BadgeNum: badge
    }).sort({Time: 1})
    //const data = await Data.find({sen})
    res.status(200).json(data)
    // res.status(200).json({
    //     user: user, 
    //     badge: badge, 
    //     sensor: sensor,
    //     stime: stime,
    //     etime: etime
    // })
}

// Find all documents (TEST)
const getData = async (req, res)=>{
    const data = await Data.find({}).sort({Time: 1})
    res.status(200).json(data)
}

// Insert Fake Data
const postData = async (req, res) =>{
    const {user, sensor, badge, time, reading} = req.body
    const Time = new Date(time)
    const UserID = user // Username 
    const BadgeNum = badge
    const SensorType = sensor
    const Reading = reading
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