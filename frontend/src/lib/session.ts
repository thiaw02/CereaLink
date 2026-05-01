"use client";

import { create } from "zustand";

type Utilisateur = {
  id: string;
  nom: string;
  telephone: string;
  role: string;
};

type EtatSession = {
  utilisateur?: Utilisateur;
  definir_session: (utilisateur: Utilisateur, access_token: string, refresh_token: string) => void;
  deconnexion: () => void;
};

export const utiliser_session = create<EtatSession>((set) => ({
  definir_session: (utilisateur, access_token, refresh_token) => {
    localStorage.setItem("access_token", access_token);
    localStorage.setItem("refresh_token", refresh_token);
    set({ utilisateur });
  },
  deconnexion: () => {
    localStorage.removeItem("access_token");
    localStorage.removeItem("refresh_token");
    set({ utilisateur: undefined });
  }
}));

