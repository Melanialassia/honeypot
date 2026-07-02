const express = require("express");
const router = express.Router();
const redisController = require("../controllers/redis");

router.get("/reset", redisController.resetRedis);

module.exports = router;
