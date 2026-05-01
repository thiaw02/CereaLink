"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { LogIn } from "lucide-react";
import { api } from "@/lib/api";
import { utiliser_session } from "@/lib/session";
import { Bouton } from "@/composants/bouton";

export default function Connexion() {
  const routeur = useRouter();
  const definir_session = utiliser_session((etat) => etat.definir_session);
  const [telephone, set_telephone] = useState("+221770000001");
  const [mot_de_passe, set_mot_de_passe] = useState("MotDePasseDev123!");
  const [erreur, set_erreur] = useState("");

  async function soumettre() {
    set_erreur("");
    try {
      const { data } = await api.post("/authentification/connexion", { telephone, mot_de_passe });
      definir_session(data.utilisateur, data.access_token, data.refresh_token);
      routeur.push("/dashboard");
    } catch {
      set_erreur("Connexion impossible avec ces identifiants.");
    }
  }

  return (
    <main className="mx-auto max-w-md px-4 py-10">
      <h1 className="text-3xl font-black text-agricole">Connexion</h1>
      <div className="mt-6 grid gap-4 rounded-md border border-[#ded4bd] bg-white p-4">
        <input className="champ" value={telephone} onChange={(e) => set_telephone(e.target.value)} placeholder="Téléphone" />
        <input className="champ" value={mot_de_passe} onChange={(e) => set_mot_de_passe(e.target.value)} type="password" placeholder="Mot de passe" />
        {erreur && <p className="text-sm text-red-700">{erreur}</p>}
        <Bouton onClick={soumettre}><LogIn size={18} /> Connexion</Bouton>
      </div>
    </main>
  );
}

