# Documentation API - Gestione utente_fe

## 🔧 Configuration

### Variables d'environnement

Fichier `.env` :
```env
VITE_API_BASE_URL=http://localhost:3000
```

### Fichier de configuration

[src/config/api.js](src/config/api.js)

```javascript
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:3000';

export const API_ENDPOINTS = {
  USERS: `${API_BASE_URL}/api/users`,
  USER_BY_ID: (id) => `${API_BASE_URL}/api/users/${id}`,
};
```

## 📡 Endpoints API

### 1. GET /api/users
**Récupérer tous les utilisateurs**

**Usage dans l'app :**
- Page de gestion des utilisateurs (UserManagement.jsx)
- Fonction de login pour vérifier les credentials

**Exemple de réponse attendue :**
```json
[
  {
    "id": 1,
    "firstname": "John",
    "lastname": "Doe",
    "email": "john@example.com",
    "password": "hashedpassword"
  }
]
```

**Code :**
```javascript
import { getAllUsers } from '../services/userService';

const users = await getAllUsers();
```

---

### 2. GET /api/users/{id}
**Récupérer un utilisateur spécifique par ID**

**Usage dans l'app :**
- Récupération des détails d'un utilisateur spécifique

**Exemple de réponse attendue :**
```json
{
  "id": 1,
  "firstname": "John",
  "lastname": "Doe",
  "email": "john@example.com"
}
```

**Code :**
```javascript
import { getUserById } from '../services/userService';

const user = await getUserById(1);
```

---

### 3. POST /api/users
**Créer un nouvel utilisateur (inscription)**

**Usage dans l'app :**
- Formulaire d'inscription (Auth.jsx)

**Payload requis :**
```json
{
  "firstname": "John",
  "lastname": "Doe",
  "email": "john@example.com",
  "password": "securepassword123"
}
```

**Réponse attendue :**
```json
{
  "id": 1,
  "firstname": "John",
  "lastname": "Doe",
  "email": "john@example.com",
  "password": "hashedpassword"
}
```

**Code :**
```javascript
import { createUser } from '../services/userService';

const newUser = await createUser({
  firstname: "John",
  lastname: "Doe",
  email: "john@example.com",
  password: "securepassword123"
});
```

---

### 4. PUT /api/users/{id}
**Mettre à jour un utilisateur existant**

**Usage dans l'app :**
- Page de gestion (UserManagement.jsx) - édition en ligne

**Payload requis :**
```json
{
  "firstname": "Jane",
  "lastname": "Doe",
  "email": "jane@example.com"
}
```

**Réponse attendue :**
```json
{
  "id": 1,
  "firstname": "Jane",
  "lastname": "Doe",
  "email": "jane@example.com"
}
```

**Code :**
```javascript
import { updateUser } from '../services/userService';

const updated = await updateUser(1, {
  firstname: "Jane",
  lastname: "Doe",
  email: "jane@example.com"
});
```

---

### 5. DELETE /api/users/{id}
**Supprimer un utilisateur**

**Usage dans l'app :**
- Page de gestion (UserManagement.jsx) - bouton supprimer

**Réponse attendue :**
```json
{
  "success": true,
  "message": "Utilisateur supprimé"
}
```

**Code :**
```javascript
import { deleteUser } from '../services/userService';

await deleteUser(1);
```

---

## 🔄 Gestion des erreurs

Le service `userService.js` inclut une fonction `handleResponse` qui gère automatiquement les erreurs :

```javascript
const handleResponse = async (response) => {
  if (!response.ok) {
    const error = await response.json().catch(() => ({ 
      message: 'Erreur serveur' 
    }));
    throw new Error(error.message || 'Une erreur est survenue');
  }
  return response.json();
};
```

### Gestion dans les composants

```javascript
try {
  const users = await getAllUsers();
  // Traiter les données
} catch (error) {
  setError(error.message);
  console.error('Erreur:', error);
}
```

## 🔐 Authentification

### Flux de connexion (Login)

1. L'utilisateur soumet email + mot de passe
2. `getAllUsers()` récupère tous les utilisateurs
3. Recherche d'un utilisateur correspondant
4. Si trouvé : session créée et stockée dans localStorage
5. Redirection vers `/home`

**Note :** En production, utilisez un endpoint `/api/login` dédié avec JWT

### Flux d'inscription (Register)

1. L'utilisateur soumet le formulaire complet
2. `createUser()` appelle `POST /api/users`
3. Connexion automatique après création
4. Session stockée dans localStorage
5. Redirection vers `/home`

## 💾 Persistance de session

Les données utilisateur sont stockées dans `localStorage` :

```javascript
// Sauvegarder
localStorage.setItem('user', JSON.stringify(userWithoutPassword));

// Récupérer
const savedUser = localStorage.getItem('user');
if (savedUser) {
  setUser(JSON.parse(savedUser));
}

// Supprimer
localStorage.removeItem('user');
```

## 🛡️ Recommandations de sécurité pour le backend

### Endpoints à implémenter côté serveur

1. **Hash des mots de passe**
   ```javascript
   // Backend (exemple avec bcrypt)
   const hashedPassword = await bcrypt.hash(password, 10);
   ```

2. **Authentication endpoint**
   ```
   POST /api/auth/login
   POST /api/auth/register
   POST /api/auth/logout
   ```

3. **JWT Tokens**
   ```javascript
   // Backend
   const token = jwt.sign({ userId: user.id }, SECRET_KEY);
   
   // Frontend - ajouter dans les headers
   headers: {
     'Authorization': `Bearer ${token}`
   }
   ```

4. **Validation des données**
   - Validation côté serveur pour tous les champs
   - Vérification unicité email
   - Force du mot de passe

5. **Rate limiting**
   - Limiter les tentatives de connexion
   - Protection contre le brute force

## 📋 Checklist pour la production

- [ ] Implémenter JWT pour l'authentification
- [ ] Hashing des mots de passe (bcrypt, argon2)
- [ ] Validation côté serveur
- [ ] Protection CSRF
- [ ] HTTPS obligatoire
- [ ] Rate limiting
- [ ] Logs des actions sensibles
- [ ] Vérification email
- [ ] Récupération de mot de passe
- [ ] 2FA (optionnel)
- [ ] Middleware d'authentification
- [ ] Cors configuré correctement
- [ ] Headers de sécurité (helmet.js)

## 🧪 Tests API recommandés

### Avec curl

```bash
# GET tous les utilisateurs
curl http://localhost:3000/api/users

# GET un utilisateur
curl http://localhost:3000/api/users/1

# POST créer un utilisateur
curl -X POST http://localhost:3000/api/users \
  -H "Content-Type: application/json" \
  -d '{"firstname":"John","lastname":"Doe","email":"john@example.com","password":"pass123"}'

# PUT modifier un utilisateur
curl -X PUT http://localhost:3000/api/users/1 \
  -H "Content-Type: application/json" \
  -d '{"firstname":"Jane","lastname":"Doe","email":"jane@example.com"}'

# DELETE supprimer un utilisateur
curl -X DELETE http://localhost:3000/api/users/1
```

### Avec Postman/Insomnia

Importer la collection avec les 5 endpoints listés ci-dessus.
