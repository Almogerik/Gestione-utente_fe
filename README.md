# Gestione utente_fe

Application React de gestion des utilisateurs avec authentification et CRUD complet.

## 🚀 Fonctionnalités

### Authentification
- **Formulaire de connexion** avec email et mot de passe
- **Formulaire d'inscription** avec :
  - Prénom
  - Nom
  - Email
  - Mot de passe
  - Confirmation du mot de passe
- **Redirection automatique** après connexion/inscription réussie
- **Persistance de session** avec localStorage

### Gestion des utilisateurs (CRUD)
- **Liste des utilisateurs** avec tableau interactif
- **Modification** en ligne des utilisateurs
- **Suppression** avec confirmation
- **Création** via le formulaire d'inscription

### Interface
- **Page d'accueil** personnalisée avec :
  - Navbar avec "Auth" à gauche
  - Profil utilisateur et boutons de navigation à droite
  - Message de bienvenue : "Bienvenue {Prénom} {Nom}"
- **Page de gestion** avec tableau CRUD complet

## 📡 API Endpoints Intégrés

L'application utilise les endpoints REST suivants :

- `GET /api/users` - Récupérer tous les utilisateurs
- `GET /api/users/{id}` - Récupérer un utilisateur par ID
- `POST /api/users` - Créer un nouvel utilisateur (inscription)
- `PUT /api/users/{id}` - Mettre à jour un utilisateur
- `DELETE /api/users/{id}` - Supprimer un utilisateur

## 📦 Installation

```bash
cd "Gestione utente_fe"
npm install
```

## ⚙️ Configuration

1. Copiez le fichier `.env.example` vers `.env` :
```bash
cp .env.example .env
```

2. Modifiez l'URL de l'API dans `.env` :
```env
VITE_API_BASE_URL=http://localhost:3000
```

## 🏃‍♂️ Démarrage

```bash
npm run dev
```

L'application sera accessible sur : **http://localhost:5173/**

## 🏗️ Structure du projet

```
src/
├── components/
│   ├── Auth.jsx              # Formulaire de connexion/inscription
│   ├── Auth.css              # Styles pour l'authentification
│   ├── Home.jsx              # Page d'accueil avec navbar
│   ├── Home.css              # Styles pour la page d'accueil
│   ├── UserManagement.jsx    # Page de gestion CRUD des utilisateurs
│   └── UserManagement.css    # Styles pour la gestion
├── context/
│   └── AuthContext.jsx       # Gestion de l'état d'authentification
├── services/
│   └── userService.js        # Service API pour les utilisateurs
├── config/
│   └── api.js                # Configuration des endpoints API
├── App.jsx                   # Configuration du routing
├── App.css                   # Styles globaux
└── main.jsx                  # Point d'entrée de l'application
```

## 🎨 Technologies utilisées

- **React 18** - Bibliothèque UI
- **Vite** - Build tool et dev server
- **React Router Dom** - Navigation et routing
- **Context API** - Gestion de l'état global
- **Fetch API** - Appels HTTP vers le backend

## 📝 Utilisation

### Inscription
1. Ouvrez l'application dans votre navigateur
2. Cliquez sur "Créer un compte"
3. Remplissez le formulaire (prénom, nom, email, mot de passe)
4. Validez - vous serez automatiquement connecté et redirigé

### Connexion
1. Entrez votre email et mot de passe
2. Cliquez sur "Se connecter"
3. Accédez à la page d'accueil

### Gestion des utilisateurs
1. Sur la page d'accueil, cliquez sur "Gérer utilisateurs"
2. Consultez la liste de tous les utilisateurs
3. Modifiez un utilisateur en cliquant sur "Modifier"
4. Supprimez un utilisateur en cliquant sur "Supprimer"

## 🔐 Sécurité

**Important** : Cette application est prête pour l'intégration avec une API backend. Points à considérer :

- ⚠️ Les mots de passe ne sont pas hashés côté frontend (doit être fait côté backend)
- ⚠️ Aucun token JWT n'est utilisé (à ajouter pour une vraie authentification)
- ⚠️ Les sessions sont stockées en localStorage (utiliser des cookies HTTP-only en production)
- ⚠️ Pas de protection CSRF (à implémenter côté backend)

## 🚀 Prochaines étapes

Pour une application de production :
- Implémenter l'authentification JWT
- Ajouter le hashing des mots de passe côté backend
- Utiliser HTTPS
- Ajouter une validation côté serveur
- Implémenter le rate limiting
- Ajouter des tests unitaires et d'intégration

## 📄 License

MIT
