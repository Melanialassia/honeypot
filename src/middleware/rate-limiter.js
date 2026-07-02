const chalk = require("chalk");
const redisClient = require("../configuration/redis");

module.exports = async (req, res, next) => {
  const ip = req.ip;
  const rateKey = `rate:${ip}`;
  const blacklistKey = `blacklist:${ip}`;
  const violationsKey = `violations:${ip}`;

  try {
    const isBlacklisted = await redisClient.get(blacklistKey);

    if (isBlacklisted) {
      return res.status(403).json({
        error: true,
        message:
          "Forbidden - Su IP ha sido bloqueada temporalmente por actividad maliciosa (1 hora).",
      });
    }

    const requests = await redisClient.incr(rateKey);

    if (requests === 1) {
      await redisClient.expire(rateKey, 10);
    }

    if (requests > 5) {
      console.log(
        chalk.yellow(
          `[RATE LIMIT] IP ${ip} excedió el límite. Petición #${requests}`,
        ),
      );

      const violations = await redisClient.incr(violationsKey);
      if (violations === 1) {
        await redisClient.expire(violationsKey, 30);
      }

      if (violations >= 3) {
        await redisClient.set(blacklistKey, "blocked", { EX: 3600 });
        await redisClient.del(violationsKey);
        console.log(
          chalk.red.bold(
            `[BLACKLIST] IP ${ip} ha sido enviada a la lista negra por 1 hora.`,
          ),
        );
      }

      return res.status(429).json({
        error: true,
        message:
          "Too Many Requests - Has superado el límite de 5 peticiones cada 10 segundos.",
      });
    }
  } catch (error) {
    console.error("Error en el middleware de Redis:", error);
    return next();
  }

  next();
};
