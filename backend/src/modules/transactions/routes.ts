import crypto from "node:crypto";
import type { FastifyInstance } from "fastify";
import { z } from "zod";
import { prisma } from "../../services/base_de_donnees.js";
import { environnement } from "../../config/environnement.js";
import { authentifier } from "../securite/authentifier.js";

const schema_paiement = z.object({
  commande_id: z.string().uuid(),
  fournisseur_paiement: z.enum(["CINETPAY", "PAYSTACK"])
});

export async function routes_transactions(app: FastifyInstance) {
  app.post("/transactions/initialiser", { preHandler: authentifier }, async (requete, reponse) => {
    const donnees = schema_paiement.parse(requete.body);
    const commande = await prisma.commande.findUniqueOrThrow({ where: { id: donnees.commande_id } });
    const transaction = await prisma.transaction.create({
      data: {
        commande_id: commande.id,
        fournisseur_paiement: donnees.fournisseur_paiement,
        reference_externe: `PAY-${crypto.randomUUID()}`,
        montant: commande.montant_total
      }
    });

    return reponse.code(201).send({
      transaction,
      url_paiement: `/paiement/${transaction.reference_externe}`
    });
  });

  app.post("/transactions/webhook", async (requete, reponse) => {
    const signature = requete.headers["x-cerealink-signature"];
    const brut = JSON.stringify(requete.body ?? {});
    const attendu = crypto.createHmac("sha256", environnement.WEBHOOK_SECRET).update(brut).digest("hex");
    if (signature !== attendu) {
      return reponse.code(401).send({ message: "Signature webhook invalide" });
    }

    const corps = z.object({ reference_externe: z.string(), statut: z.enum(["REUSSIE", "ECHOUEE"]) }).parse(requete.body);
    const transaction = await prisma.transaction.update({
      where: { reference_externe: corps.reference_externe },
      data: { statut: corps.statut, signature_webhook: String(signature) }
    });
    if (corps.statut === "REUSSIE") {
      await prisma.commande.update({ where: { id: transaction.commande_id }, data: { statut: "PAYEE" } });
    }
    return { recu: true };
  });
}

