import { Redis } from "ioredis";
import { environnement } from "../config/environnement.js";

export const redis = new Redis(environnement.REDIS_URL, {
  maxRetriesPerRequest: 3,
  enableReadyCheck: true
});
