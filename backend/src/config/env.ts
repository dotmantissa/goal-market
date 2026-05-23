import dotenv from "dotenv";
import { z } from "zod";

dotenv.config();

const EnvSchema = z.object({
  DATABASE_URL: z.string().default("postgresql://postgres:postgres@localhost:5432/goalmarket"),
  REDIS_URL: z.string().url().default("redis://127.0.0.1:6379"),
  FOOTBALL_API_KEY: z.string().default("demo-football-key"),
  ORACLE_PRIVATE_KEY: z.string().default("0x59c6995e998f97a5a0044966f0945389dc9e86dae88c7a8412f6f6dc6f8f9f34"),
  AGENT_PRIVATE_KEY: z.string().min(1).optional(),
  ANTHROPIC_API_KEY: z.string().optional(),
  OPENAI_API_KEY: z.string().optional(),
  PINATA_JWT: z.string().optional(),
  CONTRACT_CORE: z.string().optional(),
  CONTRACT_LEADERBOARD: z.string().optional(),
  CONTRACT_AGENT: z.string().optional(),
  XLAYER_RPC: z.string().url().default("https://testrpc.xlayer.tech"),
  PORT: z.coerce.number().default(3001),
  ORACLE_INTERNAL_TOKEN: z.string().default("goalmarket-internal-token")
});

export const env = EnvSchema.parse(process.env);
