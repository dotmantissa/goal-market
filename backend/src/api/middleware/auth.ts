import { type NextFunction, type Request, type Response } from "express";
import { env } from "../../config/env.js";

export function requireInternalAuth(req: Request, res: Response, next: NextFunction) {
  const token = req.headers["x-internal-token"];
  if (token !== env.ORACLE_INTERNAL_TOKEN) {
    return res.status(401).json({ error: "Unauthorized" });
  }
  return next();
}
