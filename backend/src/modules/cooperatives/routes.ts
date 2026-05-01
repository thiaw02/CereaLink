import type { FastifyInstance } from "fastify";
import { z } from "zod";
import { prisma } from "../../services/base_de_donnees.js";
import { authentifier } from "../securite/authentifier.js";

const schema_cooperative = z.object({
  nom: z.string().min(2),
  region: z.string().min(2),
  departement: z.string().min(2),
  telephone: z.string().min(9)
});

export async function routes_cooperatives(app: FastifyInstance) {
  app.get("/cooperatives", async () => prisma.cooperative.findMany({ include: { gie: true } }));
  app.post("/cooperatives", { preHandler: authentifier }, async (requete, reponse) => {
    const donnees = schema_cooperative.parse(requete.body);
    const cooperative = await prisma.cooperative.create({ data: donnees });
    return reponse.code(201).send(cooperative);
  });
}

