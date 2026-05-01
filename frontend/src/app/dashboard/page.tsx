import Link from "next/link";
import { Bell, PackageCheck, ShoppingCart } from "lucide-react";

export default function Dashboard() {
  return (
    <main className="mx-auto max-w-6xl px-4 py-8">
      <h1 className="text-3xl font-black text-agricole">Dashboard</h1>
      <div className="mt-6 grid gap-3 md:grid-cols-3">
        <article className="rounded-md bg-white p-4 shadow-sm">
          <PackageCheck className="text-agricole" />
          <p className="mt-3 text-sm text-neutral-600">Produits disponibles</p>
          <strong className="text-3xl">2 500 kg</strong>
        </article>
        <article className="rounded-md bg-white p-4 shadow-sm">
          <ShoppingCart className="text-orange" />
          <p className="mt-3 text-sm text-neutral-600">Commandes actives</p>
          <strong className="text-3xl">4</strong>
        </article>
        <article className="rounded-md bg-white p-4 shadow-sm">
          <Bell className="text-agricole" />
          <p className="mt-3 text-sm text-neutral-600">Notifications</p>
          <strong className="text-3xl">7</strong>
        </article>
      </div>
      <Link href="/dashboard/commandes" className="mt-6 inline-flex rounded-md bg-agricole px-4 py-3 font-bold text-white">Suivre les commandes</Link>
    </main>
  );
}

