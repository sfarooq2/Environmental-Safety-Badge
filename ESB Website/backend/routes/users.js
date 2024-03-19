const express = require('express')
const {createUser, getUser, getUsers} = require('../controllers/userconn')

const User = require('../models/usermod')
const router = express.Router()

router.get('/', getUsers)

router.get('/:id', getUser)

router.post('/', createUser)

router.delete('/:id', ()=>{})

router.patch(':id', ()=> {})

module.exports = router 