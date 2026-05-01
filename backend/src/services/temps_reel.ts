import type { Server as ServeurHttp } from "node:http";
import { Server } from "socket.io";
import { environnement } from "../config/environnement.js";

export function creer_temps_reel(serveur_http: ServeurHttp) {
  return new Server(serveur_http, {
    cors: {
      origin: environnement.URL_FRONTEND,
      credentials: true
    }
  });
}

