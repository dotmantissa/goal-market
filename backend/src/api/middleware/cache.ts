import { type NextFunction, type Request, type Response } from "express";
import { redis } from "../../services/redis.js";

export function withCache(ttlSeconds = 45) {
  return async (req: Request, res: Response, next: NextFunction) => {
    const key = `cache:${req.originalUrl}`;
    const cached = await redis.get(key);
    if (cached) {
      res.setHeader("x-cache", "hit");
      return res.json(JSON.parse(cached));
    }
    const oldJson = res.json.bind(res);
    res.json = ((payload: unknown) => {
      void redis.set(key, JSON.stringify(payload), "EX", ttlSeconds);
      return oldJson(payload);
    }) as typeof res.json;
    return next();
  };
}
