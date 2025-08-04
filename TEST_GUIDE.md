# Guide de Test - Interface FastCleaning Admin

## 🧪 Tests à effectuer

### 1. **Authentification**
- [ ] Connexion avec un compte administrateur
- [ ] Vérification de la redirection vers le dashboard
- [ ] Test de déconnexion
- [ ] Test d'accès aux pages sans authentification (doit rediriger vers login)

### 2. **Dashboard**
- [ ] Affichage des statistiques
- [ ] Affichage des graphiques
- [ ] Affichage de l'activité récente
- [ ] Navigation vers les autres pages

### 3. **Gestion des Collectes**
- [ ] Affichage de la liste des collectes
- [ ] Filtrage par statut
- [ ] Filtrage par période
- [ ] Création d'une nouvelle collecte
- [ ] Modification d'une collecte existante
- [ ] Actions : Démarrer, Terminer, Annuler
- [ ] Affichage des détails d'une collecte

### 4. **Gestion des Tournées**
- [ ] Affichage de la liste des tournées
- [ ] Filtrage par agent et statut
- [ ] Création d'une nouvelle tournée
- [ ] Modification d'une tournée existante
- [ ] Actions : Démarrer, Terminer, Annuler
- [ ] Assignation d'un agent
- [ ] Sélection des points de collecte

### 5. **Gestion des Notifications**
- [ ] Affichage de la liste des notifications
- [ ] Filtrage par type et statut
- [ ] Création d'une nouvelle notification
- [ ] Marquage comme lu
- [ ] Marquage de toutes comme lues
- [ ] Suppression d'une notification
- [ ] Test des différents types de destinataires (tous, agents, spécifiques)

### 6. **Gestion des Réclamations**
- [ ] Affichage de la liste des réclamations
- [ ] Filtrage par type, statut et priorité
- [ ] Création d'une nouvelle réclamation
- [ ] Affichage des détails d'une réclamation
- [ ] Actions : Résoudre, Fermer
- [ ] Gestion des priorités

### 7. **Gestion des Points de Collecte**
- [ ] Affichage de la liste des points
- [ ] Création d'un nouveau point
- [ ] Modification d'un point existant
- [ ] Activation/désactivation

### 8. **Gestion des Utilisateurs**
- [ ] Affichage de la liste des utilisateurs
- [ ] Création d'un nouvel utilisateur
- [ ] Modification d'un utilisateur existant
- [ ] Gestion des rôles

### 9. **Interface et Navigation**
- [ ] Responsive design (mobile, tablette, desktop)
- [ ] Navigation dans le sidebar
- [ ] Affichage des icônes
- [ ] Thème et couleurs
- [ ] Messages d'erreur et de succès

## 🚀 Démarrage des tests

### 1. **Démarrer le backend**
```bash
cd FASTCLEANING_PROJET
mvn spring-boot:run
```

### 2. **Démarrer le frontend**
```bash
cd FASTCLEANING_ADMIN
npm run dev
```

### 3. **Accéder à l'interface**
- URL : http://localhost:5173
- Compte admin : admin@fastcleaning.com / password

## 📋 Checklist de validation

### ✅ Fonctionnalités Backend
- [ ] API Collectes fonctionnelle
- [ ] API Tournées fonctionnelle
- [ ] API Notifications fonctionnelle
- [ ] API Réclamations fonctionnelle
- [ ] Authentification JWT
- [ ] Gestion des rôles

### ✅ Fonctionnalités Frontend
- [ ] Interface responsive
- [ ] Navigation fluide
- [ ] Modaux fonctionnels
- [ ] Filtres opérationnels
- [ ] Actions CRUD complètes
- [ ] Messages d'erreur/succès

### ✅ Intégration
- [ ] Communication Backend-Frontend
- [ ] Gestion des erreurs
- [ ] Validation des données
- [ ] Performance acceptable

## 🐛 Problèmes connus à vérifier

1. **Sidebar** : Vérifier que la sidebar s'affiche correctement
2. **Modaux** : Vérifier que les modaux se ferment correctement
3. **Filtres** : Vérifier que les filtres fonctionnent avec les vraies données
4. **Actions** : Vérifier que les actions (démarrer, terminer, etc.) fonctionnent
5. **Responsive** : Tester sur différentes tailles d'écran

## 📊 Métriques de performance

- [ ] Temps de chargement des pages < 2s
- [ ] Temps de réponse des API < 1s
- [ ] Interface fluide (60 FPS)
- [ ] Pas d'erreurs dans la console

## 🔧 Correction des problèmes

### Si la sidebar ne s'affiche pas :
- Vérifier les classes CSS dans AdminLayout.vue
- Vérifier que le state `sidebarOpen` est à `true`

### Si les modaux ne fonctionnent pas :
- Vérifier les imports des composants
- Vérifier les props et emits

### Si les API ne répondent pas :
- Vérifier que le backend est démarré
- Vérifier les URLs dans api.js
- Vérifier les tokens JWT

## 🎯 Objectifs de test

- **Couverture** : 100% des fonctionnalités principales
- **Stabilité** : Aucun crash de l'application
- **UX** : Interface intuitive et responsive
- **Performance** : Temps de réponse acceptables
- **Sécurité** : Authentification et autorisation fonctionnelles 