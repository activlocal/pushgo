# 🌺 PushGo — Pokhawai Montpellier

Prototype SaaS marketing gamifié pour restaurants.  
Client : **Pokhawai Montpellier**

---

## Stack technique

| Couche       | Techno                                     |
|--------------|--------------------------------------------|
| Frontend     | Next.js 14 (App Router) · React · TypeScript |
| Styles       | Tailwind CSS · Framer Motion               |
| Backend      | Next.js API Routes                         |
| BDD          | PostgreSQL · Prisma ORM                    |
| Déploiement  | Vercel (recommandé)                        |

---

## Installation rapide

```bash
# 1. Cloner / dézipper le projet
cd pushgo

# 2. Installer les dépendances
npm install

# 3. Configurer la BDD
cp .env.example .env
# Remplir DATABASE_URL dans .env

# 4. Pousser le schéma Prisma
npm run db:push

# 5. Seeder les données Pokhawai
npm run db:seed

# 6. Lancer le serveur de développement
npm run dev
# → http://localhost:3000/pokhawai-montpellier
```

---

## Parcours utilisateur

```
/pokhawai-montpellier          → Landing page
/pokhawai-montpellier/google-step  → Étape avis Google
/pokhawai-montpellier/play         → Roulette
/pokhawai-montpellier/result       → Résultat + confettis
/pokhawai-montpellier/result/form  → Formulaire lead
/pokhawai-montpellier/coupon       → Coupon + timer 24h
```

---

## API Routes

### `POST /api/spin`
Tirage pondéré côté serveur.

**Body :**
```json
{ "campaignId": "..." }
```

**Response :**
```json
{ "playId": "...", "rewardId": "...", "rewardName": "Coca-Cola 33cl" }
```

---

### `POST /api/coupon`
Création participant + coupon avec anti-abus.

**Body :**
```json
{
  "firstName": "Marie",
  "phone": "0612345678",
  "email": "marie@example.com",
  "optin": false,
  "playId": "..."
}
```

**Response :**
```json
{
  "code": "PGO-POK-A3Z9K",
  "availableAt": "2025-07-02T14:30:00.000Z",
  "rewardName": "Tiramisu Mangue"
}
```

---

### `POST /api/track`
Tracking événement (fire-and-forget).

**Body :**
```json
{ "type": "GOOGLE_REVIEW_CLICKED", "campaignSlug": "pokhawai-montpellier" }
```

---

## Anti-abus

- 1 participation / téléphone / 24h
- 1 participation / email / 24h
- IP loggée (sans blocage Wi-Fi restaurant)
- Chaque `playId` ne peut générer qu'un seul coupon

---

## Ajouter un nouveau restaurant

```bash
# Dans prisma/seed.ts, dupliquer le bloc restaurant + campaign
# Puis relancer :
npm run db:seed
```

Ou via Prisma Studio :
```bash
npm run db:studio
```

---

## Modifier les probabilités des lots

Via Prisma Studio → table `Reward` → colonne `probability`.  
Les probabilités sont relatives (pas besoin que la somme = 100).

---

## Déploiement Vercel

```bash
npm i -g vercel
vercel
# Configurer DATABASE_URL dans les variables d'environnement Vercel
```

Utiliser **Neon** ou **Supabase** pour PostgreSQL en production (free tiers disponibles).

---

## Structure du projet

```
pushgo/
├── app/
│   ├── layout.tsx
│   ├── page.tsx                      → Redirect vers /pokhawai-montpellier
│   ├── not-found.tsx
│   ├── globals.css
│   ├── [slug]/
│   │   ├── layout.tsx                → GameProvider + vérif campagne
│   │   ├── page.tsx                  → Landing
│   │   ├── LandingClient.tsx
│   │   ├── google-step/
│   │   │   ├── page.tsx
│   │   │   └── GoogleStepClient.tsx
│   │   ├── play/
│   │   │   ├── page.tsx
│   │   │   └── WheelGame.tsx
│   │   ├── result/
│   │   │   ├── page.tsx
│   │   │   └── form/page.tsx
│   │   └── coupon/
│   │       └── page.tsx
│   └── api/
│       ├── spin/route.ts
│       ├── coupon/route.ts
│       └── track/route.ts
├── components/
│   ├── GameProvider.tsx              → Context partagé
│   ├── RewardWheel.tsx               → Canvas wheel + animation
│   ├── ConfettiEffect.tsx
│   ├── CountdownTimer.tsx
│   ├── LeadForm.tsx
│   └── CouponCard.tsx
├── lib/
│   ├── prisma.ts                     → Client singleton
│   ├── wheel.ts                      → Tirage pondéré + génération code
│   ├── tracking.ts                   → Événements analytics
│   └── antiabuse.ts                  → Rate limiting
├── prisma/
│   ├── schema.prisma
│   └── seed.ts
├── .env.example
├── tailwind.config.js
├── next.config.js
└── package.json
```

---

## Scalabilité — ajouter un client

1. Créer un `Restaurant` + `Campaign` + `Reward[]` en BDD
2. Le slug devient automatiquement l'URL : `/nouveau-restaurant-ville`
3. Zéro code à modifier

---

Fait avec ❤️ par **PushGo** · [pushgo.io](https://pushgo.io)
