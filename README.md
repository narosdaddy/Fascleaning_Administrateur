# 🗑️ FastCleaning Admin - Interface d'Administration

Interface d'administration moderne pour la gestion intelligente des déchets, développée avec Vue.js 3, Pinia, et Tailwind CSS.

## 🚀 Fonctionnalités

### ✅ Authentification et Sécurité
- **Système JWT** : Authentification sécurisée avec tokens
- **Gestion des rôles** : ADMIN, AGENT, CLIENT avec permissions granulaires
- **Stockage local** : Persistance de session dans localStorage
- **Protection des routes** : Navigation guards basés sur les rôles

### 📊 Tableau de Bord
- **Statistiques en temps réel** : Utilisateurs, points de collecte, collectes, tournées
- **Graphiques interactifs** : Évolution des collectes, répartition par type
- **Activité récente** : Historique des actions système
- **Métriques clés** : KPIs essentiels pour la gestion

### 👥 Gestion des Utilisateurs
- **CRUD complet** : Création, lecture, mise à jour, suppression
- **Filtres avancés** : Recherche, filtrage par rôle et statut
- **Gestion des rôles** : Attribution et modification des permissions
- **Activation/désactivation** : Contrôle du statut des comptes

### 🗺️ Points de Collecte
- **Gestion géographique** : Coordonnées GPS et adresses
- **Types de déchets** : Ordures ménagères, recyclage, verre, organique, dangereux
- **Suivi du remplissage** : Niveaux en temps réel
- **Vue carte/tableau** : Interface flexible pour la visualisation

### 🚛 Tournées
- **Planification** : Création et gestion des tournées
- **Assignation d'agents** : Attribution des ressources
- **Suivi des statuts** : Planifiée, en cours, terminée, annulée
- **Statistiques** : Performance et efficacité

### 📈 Statistiques Avancées
- **Graphiques multiples** : Ligne, secteur, barres
- **Périodes configurables** : 7 jours, 30 jours, 3 mois, 1 an
- **Métriques détaillées** : Tonnage, efficacité, performance
- **Export de données** : Rapports personnalisables

### 🔔 Notifications
- **Système de notifications** : Temps réel et historiques
- **Types multiples** : Tournées, problèmes, rappels, système
- **Gestion des statuts** : Lu/non lu
- **Filtres et recherche** : Navigation facilitée

## 🛠️ Technologies Utilisées

### Frontend
- **Vue.js 3** : Framework progressif avec Composition API
- **Vue Router 4** : Routage côté client avec protection
- **Pinia** : Gestion d'état moderne et type-safe
- **Tailwind CSS** : Framework CSS utilitaire
- **Axios** : Client HTTP avec intercepteurs JWT
- **Chart.js** : Graphiques interactifs et responsifs
- **Heroicons** : Icônes SVG modernes
- **Vue Toastification** : Notifications utilisateur

### Outils de Développement
- **Vite** : Build tool ultra-rapide
- **ESLint** : Linting du code
- **Prettier** : Formatage automatique
- **PostCSS** : Traitement CSS avancé

## 📦 Installation

### Prérequis
- **Node.js** : Version 16+ recommandée
- **npm** ou **yarn** : Gestionnaire de paquets
- **API Backend** : Spring Boot FastCleaning en cours d'exécution

### Étapes d'installation

1. **Cloner le projet**
```bash
cd FASTCLEANING_ADMIN
```

2. **Installer les dépendances**
```bash
npm install
# ou
yarn install
```

3. **Configuration de l'environnement**
```bash
# L'API backend doit être accessible sur http://localhost:8080
# Le proxy est configuré dans vite.config.js
```

4. **Lancer le serveur de développement**
```bash
npm run dev
# ou
yarn dev
```

5. **Accéder à l'application**
```
http://localhost:3000
```

## 🔧 Configuration

### Variables d'environnement
Créez un fichier `.env` à la racine du projet :

```env
VITE_API_BASE_URL=http://localhost:8080/api
VITE_APP_TITLE=FastCleaning Admin
```

### Configuration Vite
Le fichier `vite.config.js` contient :
- **Proxy API** : Redirection automatique vers le backend
- **Alias** : `@` pointe vers `src/`
- **Port** : 3000 par défaut

### Configuration Tailwind
Le fichier `tailwind.config.js` définit :
- **Thème personnalisé** : Couleurs FastCleaning
- **Composants** : Classes utilitaires réutilisables
- **Responsive** : Breakpoints adaptés

## 🚀 Utilisation

### Comptes de Test
L'application inclut des comptes de test préconfigurés :

| Utilisateur | Mot de passe | Rôle |
|-------------|--------------|------|
| `admin` | `password` | Administrateur |
| `agent1` | `password` | Agent |
| `client1` | `password` | Client |

### Navigation
1. **Connexion** : Utilisez les identifiants de test
2. **Tableau de bord** : Vue d'ensemble du système
3. **Gestion** : Utilisateurs, points de collecte, tournées
4. **Analyses** : Statistiques et rapports
5. **Profil** : Gestion des informations personnelles

### Fonctionnalités Administrateur
- **Gestion complète** : Tous les modules accessibles
- **Création d'utilisateurs** : Attribution des rôles
- **Configuration système** : Paramètres globaux
- **Supervision** : Monitoring de l'activité

## 📁 Structure du Projet

```
FASTCLEANING_ADMIN/
├── src/
│   ├── components/          # Composants réutilisables
│   │   ├── UserModal.vue
│   │   ├── PointCollecteModal.vue
│   │   └── ChangePasswordModal.vue
│   ├── layouts/             # Layouts de pages
│   │   ├── AuthLayout.vue
│   │   └── AdminLayout.vue
│   ├── router/              # Configuration des routes
│   │   └── index.js
│   ├── services/            # Services API
│   │   └── api.js
│   ├── stores/              # Stores Pinia
│   │   └── auth.js
│   ├── views/               # Pages de l'application
│   │   ├── auth/            # Pages d'authentification
│   │   └── admin/           # Pages d'administration
│   ├── App.vue              # Composant racine
│   ├── main.js              # Point d'entrée
│   └── style.css            # Styles globaux
├── public/                  # Assets statiques
├── index.html               # Template HTML
├── package.json             # Dépendances
├── vite.config.js           # Configuration Vite
├── tailwind.config.js       # Configuration Tailwind
└── README.md                # Documentation
```

## 🔌 Intégration API

### Endpoints Principaux
L'application consomme l'API REST Spring Boot :

- **Authentification** : `/api/auth/*`
- **Utilisateurs** : `/api/utilisateurs/*`
- **Points de collecte** : `/api/points-collecte/*`
- **Tournées** : `/api/tournees/*`
- **Collectes** : `/api/collectes/*`
- **Notifications** : `/api/notifications/*`

### Gestion des Erreurs
- **Intercepteurs Axios** : Gestion automatique des erreurs
- **Tokens expirés** : Redirection automatique vers login
- **Messages utilisateur** : Notifications toast informatives

## 🎨 Design System

### Couleurs
- **Primary** : Bleu FastCleaning (#0ea5e9)
- **Success** : Vert (#22c55e)
- **Warning** : Orange (#f59e0b)
- **Danger** : Rouge (#ef4444)

### Composants
- **Cards** : `.card` - Conteneurs avec ombre
- **Boutons** : `.btn-primary`, `.btn-secondary`, `.btn-danger`
- **Formulaires** : `.input-field` - Champs stylisés
- **Tableaux** : `.table-header`, `.table-cell` - Structure cohérente

## 🚀 Déploiement

### Build de Production
```bash
npm run build
# ou
yarn build
```

### Serveur de Production
```bash
npm run preview
# ou
yarn preview
```

### Déploiement
L'application peut être déployée sur :
- **Netlify** : Drag & drop du dossier `dist/`
- **Vercel** : Intégration Git automatique
- **Serveur statique** : Apache, Nginx, etc.

## 🔧 Développement

### Scripts Disponibles
```bash
npm run dev          # Serveur de développement
npm run build        # Build de production
npm run preview      # Prévisualisation du build
npm run lint         # Linting du code
```

### Conventions de Code
- **Composition API** : Utilisation de `<script setup>`
- **TypeScript** : Support complet (optionnel)
- **ESLint** : Règles de qualité du code
- **Prettier** : Formatage automatique

## 🤝 Contribution

### Workflow de Développement
1. **Fork** du projet
2. **Feature branch** : `git checkout -b feature/nouvelle-fonctionnalite`
3. **Commit** : Messages descriptifs
4. **Push** : `git push origin feature/nouvelle-fonctionnalite`
5. **Pull Request** : Description détaillée

### Standards de Code
- **Vue 3** : Composition API recommandée
- **Tailwind** : Classes utilitaires
- **ESLint** : Respect des règles
- **Tests** : Couverture recommandée

## 📞 Support

### Documentation
- **Vue.js** : https://vuejs.org/
- **Pinia** : https://pinia.vuejs.org/
- **Tailwind CSS** : https://tailwindcss.com/
- **Vite** : https://vitejs.dev/

### Contact
Pour toute question ou support :
- **Issues GitHub** : Rapport de bugs et demandes
- **Documentation API** : Intégration backend
- **Communauté** : Support technique

---

**FastCleaning Admin** - Gestion intelligente des déchets 🗑️✨ 