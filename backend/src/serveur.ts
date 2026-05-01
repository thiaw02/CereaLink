import { creer_application } from "./application.js";
import { environnement } from "./config/environnement.js";
import { creer_temps_reel } from "./services/temps_reel.js";

const app = await creer_application();

await app.listen({ port: environnement.PORT_BACKEND, host: "0.0.0.0" });

const temps_reel = creer_temps_reel(app.server);
temps_reel.on("connection", (socket) => {
  app.log.info({ socket_id: socket.id }, "client_temps_reel_connecte");
  socket.on("rejoindre_utilisateur", (utilisateur_id: string) => socket.join(`utilisateur:${utilisateur_id}`));
});

