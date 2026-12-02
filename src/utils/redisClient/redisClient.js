const { createClient } = require('redis');
const { serverConfig } = require('../../config');

const client = createClient({
  username: serverConfig.REDIS_USERNAME,
  password: serverConfig.REDIS_PASSWORD,
  socket: {
    host: serverConfig.REDIS_HOST,
    port: Number(serverConfig.REDIS_PORT),
  },
});

client.on('error', (err) => console.error('Redis Client Error', err));

async function connectRedis() {
  if (!client.isOpen) await client.connect();
  console.log('Connected to Redis Cloud');
}

module.exports = { client, connectRedis };