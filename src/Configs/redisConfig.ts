import {createClient} from 'redis';
import { REDIS_LOCAL_URL, REDIS_URL} from './serverConfig';

export const redisClient = createClient({
    url: REDIS_URL || REDIS_LOCAL_URL || 'redis://127.0.0.1:6379'
});

redisClient.on("error", (err) => console.error("Redis Client Error:", err));

export const connectRedis = async () => {
  try{
  if (!redisClient.isOpen) {
    await redisClient.connect();
    console.log("✅ Redis connected");
  }
}
catch(err){
  console.error("❌ Redis connection failed:", err);
}
};