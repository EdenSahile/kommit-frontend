# kommit-frontend

Frontend du projet Kommit : React 18, TypeScript, Vite. Dépôt indépendant du backend, qui vit dans [kommit-backend](https://github.com/EdenSahile/kommit-backend).

Projet de formation mené ticket par ticket avec Claude Code. Le dispositif agentique du dépôt (règles, skills, agents, hooks) vient du formateur ; la conduite du projet et l'exécution des tickets sont les miennes.

## État actuel

Le socle d'authentification est livré : accueil, inscription, connexion, gestion de session et des erreurs d'API. Le domaine métier de Kommit, les standups et le calendrier, est déclaré dans le contrat d'API (`src/types/apiContract.ts`) et reste à construire.

## Stack

| Couche | Choix |
|---|---|
| Framework | React 18 + Vite 5, TypeScript strict |
| Routage | React Router 7 |
| Données serveur | TanStack Query |
| Interface | shadcn/ui sur Base UI, Tailwind CSS 4, icônes lucide-react |
| Supervision | Sentry |
| Tests | Vitest pour l'unitaire, Playwright pour le bout en bout |
| Gestionnaire de paquets | pnpm |

## Architecture

Le découpage est **par couche technique, pas par écran**, et il est volontairement figé.

```
src/
├── main.tsx          # monte l'app dans le DOM, rien d'autre
├── App.tsx           # providers et routes, aucun morceau d'interface
├── components/
│   ├── ui/           # composants génériques réutilisés par 2 écrans ou plus
│   └── pages/        # un dossier par écran, avec ses morceaux spécifiques
├── logic/            # logique métier pure : ni React, ni DOM, ni réseau
├── lib/api/          # le seul endroit qui connaît le réseau
├── data/             # contenu statique des écrans (libellés, textes)
├── types/            # contrat d'API partagé avec le backend
└── assets/
```

Le sens des dépendances ne s'inverse jamais : `components/` appelle `logic/` et `lib/api/`, jamais l'inverse. `logic/` reste testable sans navigateur ni réseau, et reçoit en paramètre toute donnée venant du serveur.

Le test, quand on hésite sur l'emplacement d'un fichier : **est-ce qu'il décide (`logic/`), est-ce qu'il affiche (`components/`), ou est-ce qu'il parle à l'extérieur (`lib/`) ?**

Treize règles dans `.claude/rules/` fixent les conventions : architecture, nommage dans le code, organisation des fichiers, imports par alias `@/`, commentaires, icônes, boutons, stratégie de test, intégration des maquettes Figma. Elles valent pour les développeurs comme pour les agents.

## Tests

| Suite | Volume | Portée |
|---|---|---|
| Playwright | **34 tests, 11 fichiers** | Parcours réels : accueil, navigation, inscription, connexion, déconnexion, session expirée, unicité des emails insensible à la casse et aux espaces, états désactivés et de chargement des boutons, toasts d'arrivée |
| Vitest | **57 tests, 8 fichiers** | Logique métier pure (validation, état de formulaire, ciblage des erreurs) et client d'API |

La logique métier est testée **sans rendu** par défaut. Un composant n'est rendu que dans deux cas : un comportement inséparable du rendu, ou le câblage d'un flux hors parcours critique. Ce qu'une librairie garantit déjà n'est pas retesté.

Les tests end-to-end tournent aussi contre l'environnement DEV déployé, avec leurs propres scripts (`test:e2e:qa:*`) et des utilitaires de nettoyage des comptes de test.

## Intégration continue

Un workflow GitHub Actions lance, à chaque passage : installation avec lockfile figé, ESLint, build avec typecheck, puis la suite Vitest.

## Démarrer

```bash
pnpm install
cp .env.example .env     # VITE_API_URL vers le backend
pnpm dev
```

Trois fichiers d'environnement modèles sont fournis selon le scénario : `.env.dev.example` (backend local), `.env.prod.example` (backend de production), `.env.qa.example` (tests end-to-end contre l'environnement déployé).

## Commandes

```bash
pnpm dev        # serveur de développement
pnpm build      # tsc -b puis build Vite
pnpm test       # Vitest
pnpm test:e2e   # Playwright
pnpm lint       # ESLint
```

## Méthode

Le projet avance ticket par ticket depuis un board Notion, une branche par ticket, une pull request vers `dev`. Des agents dédiés écrivent les tests unitaires et end-to-end, relisent le code et explorent l'application en recette ; des skills encadrent le cycle, de l'intégration de la maquette jusqu'à la PR. Les maquettes Figma sont extraites par MCP, jamais lues sur une capture d'écran.

## Auteur

Eden Sahilé, [LinkedIn](https://www.linkedin.com/in/edensahile/)
