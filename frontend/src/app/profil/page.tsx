import { ShieldCheck } from "lucide-react";

export default function Profil() {
  return (
    <main className="mx-auto max-w-3xl px-4 py-8">
      <h1 className="text-3xl font-black text-agricole">Profil</h1>
      <section className="mt-6 rounded-md border border-[#ded4bd] bg-white p-4">
        <ShieldCheck className="text-agricole" />
        <h2 className="mt-3 text-xl font-bold">Compte vérifié</h2>
        <p className="mt-2 text-neutral-700">Les informations de coopérative, GIE ou entreprise sont reliées au compte utilisateur.</p>
      </section>
    </main>
  );
}

