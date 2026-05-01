import type { FastifyInstance } from "fastify";
import { z } from "zod";
import { prisma } from "../../services/base_de_donnees.js";
import { authentifier } from "../securite/authentifier.js";

const schema_gie = z.object({
  nom: z.string().min(2),
  region: z.string().min(2),
  commune: z.string().min(2),
  cooperative_id: z.string().uuid().optional()
});

export async function routes_gie(app: FastifyInstance) {
  app.get("/gie", async () => prisma.gie.findMany({ include: { cooperative: true } }));
  app.post("/gie", { preHandler: authentifier }, async (requete, reponse) => {
    const gie = await prisma.gie.create({ data: schema_gie.parse(requete.body) });
    return reponse.code(201).send(gie);
  });
}

