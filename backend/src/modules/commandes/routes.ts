import type { FastifyInstance } from "fastify";
import { z } from "zod";
import { prisma } from "../../services/base_de_donnees.js";
import { authentifier } from "../securite/authentifier.js";

const schema_commande = z.object({
  offre_id: z.string().uuid()
});

export async function routes_commandes(app: FastifyInstance) {
  app.get("/commandes", { preHandler: authentifier }, async () => prisma.commande.findMany({ include: { offre: true, transaction: true } }));
  app.post("/commandes", { preHandler: authentifier }, async (requete, reponse) => {
    const { offre_id } = schema_commande.parse(requete.body);
    const offre = await prisma.offre.findUniqueOrThrow({ where: { id: offre_id } });
    const montant_total = Number(offre.quantite_kg) * Number(offre.prix_propose_kg);
    const commande = await prisma.commande.create({
      data: {
        offre_id,
        reference: `CMD-${Date.now()}`,
        montant_total
      }
    });
    return reponse.code(201).send(commande);
  });
}

