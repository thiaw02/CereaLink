import type { FastifyInstance } from "fastify";
import { prisma } from "../../services/base_de_donnees.js";
import { authentifier } from "../securite/authentifier.js";

export async function routes_notifications(app: FastifyInstance) {
  app.get("/notifications", { preHandler: authentifier }, async (requete) => {
    return prisma.notification.findMany({
      where: { utilisateur_id: requete.utilisateur!.utilisateur_id },
      orderBy: { cree_le: "desc" }
    });
  });
}

