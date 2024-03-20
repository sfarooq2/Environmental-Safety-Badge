const express = require('express')
const {createUser, getUsers, getUser, deleteUser, updateUser} = require('../controllers/userconn')

const User = require('../models/usermod')
const router = express.Router()

router.get('/', getUsers)

router.get('/:id', getUser)

router.post('/', createUser)

router.delete('/:id', deleteUser)

router.patch('/:id', updateUser)

module.exports = router 