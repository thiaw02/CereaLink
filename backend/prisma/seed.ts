import bcrypt from "bcrypt";
import { PrismaClient, ROLE_UTILISATEUR, TYPE_CEREALE } from "@prisma/client";

const prisma = new PrismaClient();

async function principal() {
  const mot_de_passe_hash = await bcrypt.hash("MotDePasseDev123!", 12);

  const cooperative = await prisma.cooperative.upsert({
    where: { nom: "Cooperative Niani Walo" },
    update: {},
    create: {
      nom: "Cooperative Niani Walo",
      region: "Saint-Louis",
      departement: "Dagana",
      telephone: "+221771112233"
    }
  });

  const gie = await prisma.gie.upsert({
    where: { nom_commune: { nom: "GIE Jambaar Cereal", commune: "Richard-Toll" } },
    update: {},
    create: {
      nom: "GIE Jambaar Cereal",
      region: "Saint-Louis",
      commune: "Richard-Toll",
      cooperative_id: cooperative.id
    }
  });

  const entreprise = await prisma.entreprise.upsert({
    where: { nom: "Agro Dakar Distribution" },
    update: {},
    create: {
      nom: "Agro Dakar Distribution",
      nif: "SN-DEV-001",
      region: "Dakar",
      telephone: "+221772223344"
    }
  });

  await prisma.utilisateur.upsert({
    where: { telephone: "+221770000001" },
    update: {},
    create: {
      nom: "Admin Cerealink",
      telephone: "+221770000001",
      email: "admin@cerealink.sn",
      mot_de_passe_hash,
      role: ROLE_UTILISATEUR.ADMIN
    }
  });

  await prisma.utilisateur.upsert({
    where: { telephone: "+221770000002" },
    update: {},
    create: {
      nom: "Awa Productrice",
      telephone: "+221770000002",
      mot_de_passe_hash,
      role: ROLE_UTILISATEUR.GIE,
      gie_id: gie.id
    }
  });

  const produit = await prisma.produit.create({
    data: {
      gie_id: gie.id,
      nom: "Mil sanio trie",
      type_cereale: TYPE_CEREALE.MIL,
      qualite: "Sec, calibre homogene",
      quantite_kg: 2500,
      prix_kg: 325,
      region_stock: "Saint-Louis"
    }
  });

  await prisma.offre.create({
    data: {
      entreprise_id: entreprise.id,
      produit_id: produit.id,
      quantite_kg: 1000,
      prix_propose_kg: 330
    }
  });
}

principal()
  .finally(async () => {
    await prisma.$disconnect();
  });

