import type { FastifyInstance } from "fastify";
import { z } from "zod";
import { prisma } from "../../services/base_de_donnees.js";
import { authentifier } from "../securite/authentifier.js";

const schema_offre = z.object({
  entreprise_id: z.string().uuid(),
  produit_id: z.string().uuid(),
  quantite_kg: z.number().positive(),
  prix_propose_kg: z.number().positive()
});

export async function routes_offres(app: FastifyInstance) {
  app.get("/offres", async () => prisma.offre.findMany({ include: { entreprise: true, produit: { include: { gie: true } } } }));
  app.post("/offres", { preHandler: authentifier }, async (requete, reponse) => {
    const offre = await prisma.offre.create({ data: schema_offre.parse(requete.body) });
    return reponse.code(201).send(offre);
  });
}

