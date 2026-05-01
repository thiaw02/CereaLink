"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { UserPlus } from "lucide-react";
import { api } from "@/lib/api";
import { utiliser_session } from "@/lib/session";
import { Bouton } from "@/composants/bouton";

export default function Inscription() {
  const routeur = useRouter();
  const definir_session = utiliser_session((etat) => etat.definir_session);
  const [formulaire, set_formulaire] = useState({ nom: "", telephone: "+22177", mot_de_passe: "", role: "GIE" });

  async function soumettre() {
    const { data } = await api.post("/authentification/inscription", formulaire);
    definir_session(data.utilisateur, data.access_token, data.refresh_token);
    routeur.push("/dashboard");
  }

  return (
    <main className="mx-auto max-w-md px-4 py-10">
      <h1 className="text-3xl font-black text-agricole">Inscription</h1>
      <div className="mt-6 grid gap-4 rounded-md border border-[#ded4bd] bg-white p-4">
        <input className="champ" placeholder="Nom complet" onChange={(e) => set_formulaire({ ...formulaire, nom: e.target.value })} />
        <input className="champ" value={formulaire.telephone} onChange={(e) => set_formulaire({ ...formulaire, telephone: e.target.value })} />
        <select className="champ" value={formulaire.role} onChange={(e) => set_formulaire({ ...formulaire, role: e.target.value })}>
          <option value="GIE">GIE</option>
          <option value="COOPERATIVE">Coopérative</option>
          <option value="ENTREPRISE">Entreprise</option>
        </select>
        <input className="champ" type="password" placeholder="Mot de passe fort" onChange={(e) => set_formulaire({ ...formulaire, mot_de_passe: e.target.value })} />
        <Bouton onClick={soumettre}><UserPlus size={18} /> Créer le compte</Bouton>
      </div>
    </main>
  );
}

