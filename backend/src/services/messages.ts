import { environnement } from "../config/environnement.js";

export async function envoyer_sms(telephone: string, message: string) {
  return {
    fournisseur: "twilio",
    pret: environnement.TWILIO_ACCOUNT_SID !== "dev",
    telephone,
    message
  };
}

export async function envoyer_email(email: string, sujet: string, message: string) {
  return {
    fournisseur: "resend",
    pret: environnement.RESEND_API_KEY !== "dev",
    email,
    sujet,
    message
  };
}

