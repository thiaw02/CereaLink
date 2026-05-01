import type { FastifyReply, FastifyRequest } from "fastify";
import { verifier_access_token } from "./jwt.js";

export async function authentifier(requete: FastifyRequest, reponse: FastifyReply) {
  const entete = requete.headers.authorization;
  if (!entete?.startsWith("Bearer ")) {
    return reponse.code(401).send({ message: "Jeton manquant" });
  }

  try {
    const utilisateur = verifier_access_token(entete.slice(7));
    requete.utilisateur = utilisateur;
  } catch {
    return reponse.code(401).send({ message: "Jeton invalide" });
  }
}

