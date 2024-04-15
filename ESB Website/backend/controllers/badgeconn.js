const Badge = require('../models/badgemod')
const mongoose = require('mongoose')


// admin badge get 
const getBadge = async (req,res) =>{
    //const badge = req.params.badge
    const data = await Badge.find({})
    res.status(200).json(data)
}

const getRecentBadge = async (req, res) =>{
    const data = await Badge.find()
    res.status(200).json(data.length)
}

// Post new badge
const postBadge = async (req, res) =>{
    const {name} = req.body

    try{
        const badge = await Badge.create({name})
        res.status(200).json(badge)
    }
    catch (error){
        res.status(400).json({error: error.message})
    }
}

module.exports = {
    getBadge,
    postBadge,
    getRecentBadge
}