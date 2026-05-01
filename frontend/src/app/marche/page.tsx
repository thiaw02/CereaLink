import { Search, Wheat } from "lucide-react";

const produits = [
  { nom: "Mil sanio trié", region: "Saint-Louis", prix: "325 FCFA/kg", quantite: "2 500 kg" },
  { nom: "Maïs jaune", region: "Kaolack", prix: "290 FCFA/kg", quantite: "4 000 kg" },
  { nom: "Fonio propre", region: "Kédougou", prix: "900 FCFA/kg", quantite: "650 kg" }
];

export default function Marche() {
  return (
    <main className="mx-auto max-w-6xl px-4 py-8">
      <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <h1 className="text-3xl font-black text-agricole">Marché</h1>
          <p className="mt-2 text-neutral-700">Offres céréales locales disponibles.</p>
        </div>
        <label className="relative w-full md:max-w-sm">
          <Search className="absolute left-3 top-3 text-neutral-500" size={18} />
          <input className="champ pl-10" placeholder="Rechercher mil, maïs, région..." />
        </label>
      </div>
      <div className="mt-6 grid gap-3 md:grid-cols-3">
        {produits.map((produit) => (
          <article key={produit.nom} className="rounded-md border border-[#ded4bd] bg-white p-4">
            <Wheat className="text-orange" />
            <h2 className="mt-3 text-xl font-bold">{produit.nom}</h2>
            <p className="mt-1 text-sm text-neutral-600">{produit.region}</p>
            <div className="mt-4 flex items-center justify-between">
              <strong>{produit.prix}</strong>
              <span className="rounded bg-sable px-2 py-1 text-sm">{produit.quantite}</span>
            </div>
          </article>
        ))}
      </div>
    </main>
  );
}

