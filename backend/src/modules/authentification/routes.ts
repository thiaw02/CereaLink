import bcrypt from "bcrypt";
import type { FastifyInstance } from "fastify";
import { z } from "zod";
import { ROLE_UTILISATEUR } from "@prisma/client";
import { prisma } from "../../services/base_de_donnees.js";
import { creer_access_token, creer_refresh_token } from "../securite/jwt.js";

const schema_inscription = z.object({
  nom: z.string().min(2).max(120),
  telephone: z.string().regex(/^\+221[0-9]{9}$/),
  email: z.string().email().optional(),
  mot_de_passe: z.string().min(12).max(120),
  role: z.nativeEnum(ROLE_UTILISATEUR).default(ROLE_UTILISATEUR.GIE)
});

const schema_connexion = z.object({
  telephone: z.string().regex(/^\+221[0-9]{9}$/),
  mot_de_passe: z.string().min(8)
});

export async function routes_authentification(app: FastifyInstance) {
  app.post("/authentification/inscription", async (requete, reponse) => {
    const donnees = schema_inscription.parse(requete.body);
    const mot_de_passe_hash = await bcrypt.hash(donnees.mot_de_passe, 12);
    const utilisateur = await prisma.utilisateur.create({
      data: {
        nom: donnees.nom,
        telephone: donnees.telephone,
        email: donnees.email,
        role: donnees.role,
        mot_de_passe_hash
      },
      select: { id: true, nom: true, telephone: true, role: true }
    });

    return reponse.code(201).send({
      utilisateur,
      access_token: creer_access_token({ utilisateur_id: utilisateur.id, role: utilisateur.role }),
      refresh_token: creer_refresh_token({ utilisateur_id: utilisateur.id, role: utilisateur.role })
    });
  });

  app.post("/authentification/connexion", async (requete, reponse) => {
    const donnees = schema_connexion.parse(requete.body);
    const utilisateur = await prisma.utilisateur.findUnique({ where: { telephone: donnees.telephone } });

    if (!utilisateur || !utilisateur.actif) {
      return reponse.code(401).send({ message: "Identifiants incorrects" });
    }

    const mot_de_passe_valide = await bcrypt.compare(donnees.mot_de_passe, utilisateur.mot_de_passe_hash);
    if (!mot_de_passe_valide) {
      requete.log.warn({ telephone: donnees.telephone }, "tentative_connexion_echouee");
      return reponse.code(401).send({ message: "Identifiants incorrects" });
    }

    return {
      utilisateur: { id: utilisateur.id, nom: utilisateur.nom, telephone: utilisateur.telephone, role: utilisateur.role },
      access_token: creer_access_token({ utilisateur_id: utilisateur.id, role: utilisateur.role }),
      refresh_token: creer_refresh_token({ utilisateur_id: utilisateur.id, role: utilisateur.role })
    };
  });
}

