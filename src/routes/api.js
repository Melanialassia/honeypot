const express = require('express');
const router = express.Router();
const rateLimiter = require('../middleware/rate-limiter');
const apiController = require('../controllers/api');

router.post('/api/data', rateLimiter, apiController.createData);

module.exports = router;