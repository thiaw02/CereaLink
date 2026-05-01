import type { ChargeJwt } from "./modules/securite/jwt.js";

declare module "fastify" {
  interface FastifyRequest {
    utilisateur?: ChargeJwt;
  }
}

