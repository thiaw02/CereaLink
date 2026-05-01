import type { Metadata } from "next";
import "../styles/globals.css";
import { Navigation } from "@/composants/navigation";

export const metadata: Metadata = {
  title: "CéréaLink Sénégal",
  description: "Marché numérique des céréales locales sénégalaises"
};

export default function Racine({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr">
      <body>
        <Navigation />
        {children}
      </body>
    </html>
  );
}

