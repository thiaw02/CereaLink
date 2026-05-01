import { describe, expect, it } from "vitest";
import { creer_application } from "../application.js";

describe("sante", () => {
  it("retourne ok", async () => {
    const app = await creer_application();
    const reponse = await app.inject({ method: "GET", url: "/sante" });
    expect(reponse.statusCode).toBe(200);
    expect(reponse.json().statut).toBe("ok");
  });
});

