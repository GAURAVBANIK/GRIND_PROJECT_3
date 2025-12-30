const express = require("express");
const { createClient } = require("redis");

const app = express();

/**
 * Environment variables
 * (with safe defaults for local development)
 */
const PORT = process.env.PORT || 3000;
const REDIS_HOST = process.env.REDIS_HOST || "localhost";
const REDIS_PORT = process.env.REDIS_PORT || 6379;
const NODE_ENV = process.env.NODE_ENV || "development";

/**
 * Redis client
 */
const redisClient = createClient({
  url: `redis://${REDIS_HOST}:${REDIS_PORT}`
});

redisClient
  .connect()
  .then(() => console.log("Connected to Redis"))
  .catch((err) => {
    console.error("Redis connection error:", err);
    process.exit(1);
  });

/**
 * Health check
 */
app.get("/health", (req, res) => {
  res.json({
    status: "ok",
    environment: NODE_ENV
  });
});

/**
 * Cache example
 */
app.get("/count", async (req, res) => {
  let count = await redisClient.get("count");

  if (!count) {
    count = 1;
  } else {
    count = parseInt(count, 10) + 1;
  }

  await redisClient.set("count", count);
  res.json({ visits: count });
});

/**
 * SERVER START (THIS IS THE MAGIC LINE)
 */
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
