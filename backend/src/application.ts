import Fastify from "fastify";
import cors from "@fastify/cors";
import helmet from "@fastify/helmet";
import rateLimit from "@fastify/rate-limit";
import swagger from "@fastify/swagger";
import swaggerUi from "@fastify/swagger-ui";
import { environnement, est_production } from "./config/environnement.js";
import { routes_authentification } from "./modules/authentification/routes.js";
import { routes_utilisateurs } from "./modules/utilisateurs/routes.js";
import { routes_cooperatives } from "./modules/cooperatives/routes.js";
import { routes_gie } from "./modules/gie/routes.js";
import { routes_entreprises } from "./modules/entreprises/routes.js";
import { routes_produits } from "./modules/produits/routes.js";
import { routes_offres } from "./modules/offres/routes.js";
import { routes_commandes } from "./modules/commandes/routes.js";
import { routes_transactions } from "./modules/transactions/routes.js";
import { routes_notifications } from "./modules/notifications/routes.js";

export async function creer_application() {
  const app = Fastify({
    logger: est_production
      ? true
      : { transport: { target: "pino-pretty", options: { colorize: true, translateTime: "SYS:standard" } } }
  });

  await app.register(helmet, {
    contentSecurityPolicy: est_production
  });
  await app.register(cors, {
    origin: [environnement.URL_FRONTEND, "http://localhost:3000"],
    credentials: true
  });
  await app.register(rateLimit, {
    max: est_production ? 100 : 1000,
    timeWindow: "1 minute"
  });
  await app.register(swagger, {
    openapi: {
      info: { title: "API Cerealink", version: "1.0.0" }
    }
  });
  await app.register(swaggerUi, { routePrefix: "/documentation" });

  app.setErrorHandler((erreur: Error & { issues?: unknown }, requete, reponse) => {
    requete.log.error({ erreur }, "erreur_api");
    if (erreur.issues) {
      return reponse.code(400).send({ message: "Donnees invalides", details: erreur });
    }
    return reponse.code(500).send({ message: est_production ? "Erreur serveur" : erreur.message });
  });

  app.get("/sante", async () => ({ statut: "ok", environnement: environnement.ENVIRONNEMENT }));

  await app.register(routes_authentification, { prefix: "/api" });
  await app.register(routes_utilisateurs, { prefix: "/api" });
  await app.register(routes_cooperatives, { prefix: "/api" });
  await app.register(routes_gie, { prefix: "/api" });
  await app.register(routes_entreprises, { prefix: "/api" });
  await app.register(routes_produits, { prefix: "/api" });
  await app.register(routes_offres, { prefix: "/api" });
  await app.register(routes_commandes, { prefix: "/api" });
  await app.register(routes_transactions, { prefix: "/api" });
  await app.register(routes_notifications, { prefix: "/api" });

  return app;
}
