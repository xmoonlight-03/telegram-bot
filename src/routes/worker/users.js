const express = require('express')
const router = express.Router()
const controller = require('../../controllers/worker/user-controller.js')

router.get('/:id', controller.findOne)

module.exports = router