import type { FastifyInstance } from "fastify";
import { z } from "zod";
import { prisma } from "../../services/base_de_donnees.js";
import { authentifier } from "../securite/authentifier.js";

const schema_entreprise = z.object({
  nom: z.string().min(2),
  nif: z.string().optional(),
  region: z.string().min(2),
  telephone: z.string().min(9)
});

export async function routes_entreprises(app: FastifyInstance) {
  app.get("/entreprises", { preHandler: authentifier }, async () => prisma.entreprise.findMany());
  app.post("/entreprises", { preHandler: authentifier }, async (requete, reponse) => {
    const entreprise = await prisma.entreprise.create({ data: schema_entreprise.parse(requete.body) });
    return reponse.code(201).send(entreprise);
  });
}

