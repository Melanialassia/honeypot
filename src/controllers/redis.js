const redisClient = require("./../configuration/redis");

exports.resetRedis = async (req, res) => {
  await redisClient.flushAll();
  res.json({ message: "Redis reseteado" });
};
