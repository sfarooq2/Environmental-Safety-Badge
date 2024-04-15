const Role = require('../models/rolemod')
const mongoose = require('mongoose')

// GET all roles
const getRoles = async (req, res) =>{
    const roles = await Role.find({}).sort({createdAt: -1})
    res.status(200).json(roles)

}   

// GET a single role
const getRole = async (req, res) =>{
    const { id } = req.params

  if (!mongoose.Types.ObjectId.isValid(id)) {
    return res.status(404).json({error: 'No such role'})
  }

  const role = await Role.findById(id)

  if (!role) {
    return res.status(404).json({error: 'No such role'})
  }

  res.status(200).json(role)
}

// POST a role
const createRole = async (req, res) =>{
    const {name, power} = req.body

    let emptyFields = []

    if(!name) {
      emptyFields.push('name')
    }
    if(!power) {
      emptyFields.push('power')
    }
    if(emptyFields.length > 0) {
      return res.status(400).json({ error: 'Please fill in all the fields', emptyFields })
    }

    // add to the database
    try {
      const role = await Role.create({ name, power })
      res.status(200).json(role)
    } catch (error) {
      res.status(400).json({ error: error.message })
    }
}

// DELETE a role
const deleteRole = async (req, res) =>{
    const {id} = req.params

    if (!mongoose.Types.ObjectId.isValid(id)) {
        return res.status(404).json({error: 'No such role'})
      }

    const role = await Role.findOneAndDelete({_id: id})

    if(!role){
        return res.status(400).json({error: 'No such role'})
    }

    res.status(200).json(role)
}

// UPDATE a role
const updateRole = async (req, res) =>{
    const {id} = req.params

    if (!mongoose.Types.ObjectId.isValid(id)) {
        return res.status(404).json({error: 'No such role'})
    }


    const role = await Role.findOneAndUpdate({_id: id}, {...req.body})

    if(!role){
        return res.status(400).json({error: 'No such role'})
    }

    res.status(200).json(role)
}

module.exports = {
    getRoles,
    getRole,
    createRole,
    deleteRole,
    updateRole
}