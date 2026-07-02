const { createClient } = require("redis");

const client = createClient();

client.on("error", (err) => console.log("Redis Error:", err));

client
  .connect()
  .then(() => console.log("Redis conectado"))
  .catch(console.error);

module.exports = client;
