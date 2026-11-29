import {createClient} from "redis";
const redisClient=createClient({
    url:process.env.REDIS_URL
})
redisClient.on("error",(err)=>{
    console.log("Redis Client Error",err)
})
await redisClient.connect()
console.log("✅ Redis Connected");
const publisher=redisClient.duplicate()
const subscriber=redisClient.duplicate()
await publisher.connect()
await subscriber.connect()
console.log("✅ Redis Publisher Connected");
console.log("✅ Redis Subscriber Connected");
export { redisClient, publisher, subscriber }
