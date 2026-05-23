import Redis from "ioredis";
import { env } from "../config/env.js";

const RedisCtor = Redis as unknown as any;

export const redis = new RedisCtor(env.REDIS_URL, {
  maxRetriesPerRequest: null
});
