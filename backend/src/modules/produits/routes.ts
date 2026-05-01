import type { FastifyInstance } from "fastify";
import { z } from "zod";
import { TYPE_CEREALE } from "@prisma/client";
import { prisma } from "../../services/base_de_donnees.js";
import { indexer_produit } from "../../services/recherche.js";
import { authentifier } from "../securite/authentifier.js";

const schema_produit = z.object({
  gie_id: z.string().uuid(),
  nom: z.string().min(2),
  type_cereale: z.nativeEnum(TYPE_CEREALE),
  qualite: z.string().min(2),
  quantite_kg: z.number().positive(),
  prix_kg: z.number().positive(),
  region_stock: z.string().min(2)
});

export async function routes_produits(app: FastifyInstance) {
  app.get("/produits", async (requete) => {
    const query = z.object({ type_cereale: z.nativeEnum(TYPE_CEREALE).optional(), region: z.string().optional() }).parse(requete.query);
    return prisma.produit.findMany({
      where: {
        disponible: true,
        type_cereale: query.type_cereale,
        region_stock: query.region
      },
      include: { gie: true },
      orderBy: { cree_le: "desc" }
    });
  });

  app.post("/produits", { preHandler: authentifier }, async (requete, reponse) => {
    const donnees = schema_produit.parse(requete.body);
    const produit = await prisma.produit.create({ data: donnees, include: { gie: true } });
    await indexer_produit(produit).catch((erreur) => app.log.warn({ erreur }, "indexation_produit_echouee"));
    return reponse.code(201).send(produit);
  });
}

