import Link from "next/link";
import { ArrowRight, ShieldCheck, WifiLow } from "lucide-react";

export default function Accueil() {
  return (
    <main>
      <section className="bg-agricole text-white">
        <div className="mx-auto grid min-h-[78vh] max-w-6xl content-center gap-8 px-4 py-14 md:grid-cols-[1.1fr_0.9fr] md:items-center">
          <div>
            <h1 className="max-w-3xl text-4xl font-black leading-tight md:text-6xl">CéréaLink Sénégal</h1>
            <p className="mt-5 max-w-2xl text-lg text-white/90">
              Relier GIE, coopératives et entreprises autour d’un marché fiable pour le mil, le maïs, le sorgho, le riz, le fonio et le niébé.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link href="/marche" className="inline-flex min-h-11 items-center gap-2 rounded-md bg-orange px-5 font-bold text-encre">
                Voir le marché <ArrowRight size={19} />
              </Link>
              <Link href="/inscription" className="inline-flex min-h-11 items-center rounded-md border border-white/70 px-5 font-bold">
                Créer un compte
              </Link>
            </div>
          </div>
          <div className="grid gap-3">
            <div className="rounded-md bg-white p-5 text-encre shadow-lg">
              <ShieldCheck className="text-agricole" />
              <h2 className="mt-3 text-xl font-bold">Transactions sécurisées</h2>
              <p className="mt-2 text-sm text-neutral-700">Webhook signé, JWT court, validation stricte et journaux administratifs.</p>
            </div>
            <div className="rounded-md bg-sable p-5 text-encre shadow-lg">
              <WifiLow className="text-orange" />
              <h2 className="mt-3 text-xl font-bold">Pensé faible connexion</h2>
              <p className="mt-2 text-sm text-neutral-700">Écrans légers, actions simples, données métier visibles sans surcharge.</p>
            </div>
          </div>
        </div>
      </section>
      <section className="mx-auto max-w-6xl px-4 py-8">
        <div className="grid gap-3 md:grid-cols-3">
          {["Producteurs", "Coopératives", "Acheteurs"].map((titre) => (
            <article key={titre} className="rounded-md border border-[#ded4bd] bg-white p-4">
              <h2 className="font-bold text-agricole">{titre}</h2>
              <p className="mt-2 text-sm text-neutral-700">Suivi des offres, commandes et notifications en temps réel.</p>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}

