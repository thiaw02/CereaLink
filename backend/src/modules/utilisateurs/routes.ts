import type { FastifyInstance } from "fastify";
import { prisma } from "../../services/base_de_donnees.js";
import { authentifier } from "../securite/authentifier.js";

export async function routes_utilisateurs(app: FastifyInstance) {
  app.get("/utilisateurs/moi", { preHandler: authentifier }, async (requete) => {
    return prisma.utilisateur.findUnique({
      where: { id: requete.utilisateur!.utilisateur_id },
      select: { id: true, nom: true, telephone: true, email: true, role: true, cooperative: true, gie: true, entreprise: true }
    });
  });
}

