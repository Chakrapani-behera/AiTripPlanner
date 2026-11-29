import redis from "./config/redis.js";

await redis.set("test", "hello");

const value = await redis.get("test");

console.log(value);