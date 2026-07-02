const express = require("express");
const morgan = require("morgan");
const chalk = require("chalk");
const redisClient = require("./src/configuration/redis");
const apiRoutes = require("./src/routes/api");
const adminRoutes = require("./src/routes/admin");

const app = express();

app.set("view engine", "ejs");

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(
  morgan((tokens, req, res) => {
    const status = tokens.status(req, res);
    const color =
      status >= 500
        ? chalk.red.bold
        : status >= 400
          ? chalk.yellow
          : chalk.green;

    return [
      chalk.gray(`[${tokens.date(req, res, "iso")}]`),
      chalk.blue.bold(tokens.method(req, res)),
      color(status),
      tokens.url(req, res),
      chalk.magenta(tokens["response-time"](req, res) + " ms"),
    ].join(" ");
  }),
);
app.use(apiRoutes);
app.use(adminRoutes);
app.get("/reset", async (req, res) => {
  await redisClient.flushAll();
  res.json({ message: "Redis reseteado" });
});

// errores globales
app.use((err, req, res, next) => {
  console.error(err.message);

  res.status(err.status || 500).json({
    error: true,
    message: err.message,
  });
});
//arranca el servidor
app.listen(4000, () => {
  console.log("Servidor corriendo en puerto 4000");
});
