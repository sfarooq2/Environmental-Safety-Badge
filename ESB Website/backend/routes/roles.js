const express = require("express")
const { getRoles, getRole, createRole, deleteRole, updateRole } = require("../controllers/roleconn")

const Role = require('../models/rolemod')
const router = express.Router()

// GET all roles
router.get('/', getRoles)

// GET a single role
router.get('/:id', getRole)
// POST a role
router.post('/', createRole)
// DELETE a role
router.delete('/:id', deleteRole)
// UPDATE a role
router.patch('/:id', updateRole)

module.exports = router 