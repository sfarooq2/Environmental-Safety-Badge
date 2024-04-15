const express = require('express')

const Badge = require('../models/badgemod')
const { getBadge, getRecentBadge ,postBadge } = require('../controllers/badgeconn')
const router = express.Router()

// Get all badges
router.get('/', getBadge)

router.get('/len', getRecentBadge)

router.post('/', postBadge)

module.exports = router