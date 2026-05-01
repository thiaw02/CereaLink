import { MeiliSearch } from "meilisearch";
import { environnement } from "../config/environnement.js";

export const recherche = new MeiliSearch({
  host: environnement.MEILI_URL,
  apiKey: environnement.MEILI_MASTER_KEY
});

export async function indexer_produit(produit: Record<string, unknown>) {
  await recherche.index("produits").addDocuments([produit], { primaryKey: "id" });
}

