# CéréaLink Sénégal

Plateforme numérique de structuration du marché des céréales locales au Sénégal.

## Démarrage développement

```powershell
copy .env.dev .env
docker compose -f docker-compose.dev.yml up --build
```

Services:

- Frontend: http://localhost:3000
- Backend: http://localhost:4000
- Prisma Studio: `cmd /c npm --prefix backend run prisma:studio`
- Meilisearch: http://localhost:7700
- MinIO: http://localhost:9001
- Grafana: http://localhost:3001

## Démarrage production

```powershell
copy .env.prod.exemple .env.prod
docker compose -f docker-compose.prod.yml --env-file .env.prod up --build -d
```

Avant production, changer tous les secrets, renseigner le domaine, les clés de paiement et les clés d'envoi.

## Commandes utiles

```powershell
cmd /c npm --prefix backend run dev
cmd /c npm --prefix backend run test
cmd /c npm --prefix frontend run dev
cmd /c npm --prefix frontend run build
```

## Architecture

```mermaid
flowchart LR
  utilisateur[Utilisateur mobile/web] --> caddy[Caddy HTTPS]
  caddy --> frontend[Frontend Next.js]
  caddy --> api[API Fastify]
  api --> postgres[(PostgreSQL)]
  api --> redis[(Redis)]
  api --> meili[(Meilisearch)]
  api --> minio[(MinIO)]
  api --> socket[Socket.io]
  api --> paiements[CinetPay / Paystack]
  api --> messages[Twilio / Resend]
  grafana[Grafana] --> prometheus[Prometheus]
  prometheus --> api
```

## Flux utilisateurs

```mermaid
sequenceDiagram
  participant U as Utilisateur
  participant F as Frontend
  participant A as API
  participant B as Base
  U->>F: Inscription ou connexion
  F->>A: Donnees validees
  A->>B: Creation / lecture utilisateur
  A-->>F: JWT access + refresh
  F-->>U: Dashboard selon role
```

## Flux marketplace

```mermaid
sequenceDiagram
  participant G as GIE
  participant A as API
  participant M as Meilisearch
  participant E as Entreprise
  G->>A: Publie produit
  A->>M: Indexe produit
  E->>A: Recherche offres
  A->>M: Matching cereale, prix, region
  A-->>E: Offres classees
```

## Flux paiement

```mermaid
sequenceDiagram
  participant E as Entreprise
  participant A as API
  participant P as CinetPay/Paystack
  participant B as Base
  E->>A: Demande paiement commande
  A->>P: Initialisation securisee
  P-->>E: Page paiement
  P->>A: Webhook signe
  A->>B: Transaction confirmee
  A-->>E: Notification temps reel
```

## ERD

```mermaid
erDiagram
  UTILISATEUR ||--o| COOPERATIVE : appartient
  UTILISATEUR ||--o| GIE : appartient
  UTILISATEUR ||--o| ENTREPRISE : appartient
  COOPERATIVE ||--o{ GIE : regroupe
  GIE ||--o{ PRODUIT : publie
  ENTREPRISE ||--o{ OFFRE : cree
  PRODUIT ||--o{ OFFRE : concerne
  OFFRE ||--o{ COMMANDE : genere
  COMMANDE ||--o| TRANSACTION : regle
  UTILISATEUR ||--o{ NOTIFICATION : recoit
  UTILISATEUR ||--o{ JOURNAL_ADMIN : trace
```

