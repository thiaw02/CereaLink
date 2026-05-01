import Link from "next/link";
import { BarChart3, Store, UserRound } from "lucide-react";

export function Navigation() {
  return (
    <nav className="sticky top-0 z-20 border-b border-[#ded4bd] bg-mil/95 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        <Link href="/" className="text-lg font-black text-agricole">CéréaLink</Link>
        <div className="flex items-center gap-1">
          <Link className="rounded-md p-2 hover:bg-sable" href="/marche" title="Marché">
            <Store size={21} />
          </Link>
          <Link className="rounded-md p-2 hover:bg-sable" href="/dashboard" title="Dashboard">
            <BarChart3 size={21} />
          </Link>
          <Link className="rounded-md p-2 hover:bg-sable" href="/profil" title="Profil">
            <UserRound size={21} />
          </Link>
        </div>
      </div>
    </nav>
  );
}

