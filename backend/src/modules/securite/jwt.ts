import jwt from "jsonwebtoken";
import { environnement } from "../../config/environnement.js";

export type ChargeJwt = {
  utilisateur_id: string;
  role: string;
};

export function creer_access_token(charge: ChargeJwt) {
  return jwt.sign(charge, environnement.JWT_SECRET_ACCESS, { expiresIn: "15m" });
}

export function creer_refresh_token(charge: ChargeJwt) {
  return jwt.sign(charge, environnement.JWT_SECRET_REFRESH, { expiresIn: "30d" });
}

export function verifier_access_token(token: string) {
  return jwt.verify(token, environnement.JWT_SECRET_ACCESS) as ChargeJwt;
}

