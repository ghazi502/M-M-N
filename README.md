# Checkpoint MongoDB et Mongoose

Ce projet constitue un checkpoint complet pour apprendre à manipuler et gérer une base de données MongoDB en utilisant Mongoose.

## 📋 Structure du projet

```
mongos/
├── myApp.js          # Fichier principal avec schéma, modèle et fonctions CRUD
├── test.js           # Fichier de test avec exemples d'utilisation
├── .env              # Variables d'environnement (MONGO_URI)
├── package.json      # Dépendances du projet
└── README.md         # Ce fichier
```

## 🚀 Installation et configuration

### 1. Installer les dépendances

```bash
npm install
```

Cela installera :
- **mongoose** : ODM (Object Document Mapper) pour MongoDB
- **dotenv** : Gestion des variables d'environnement
- **nodemon** : Dev dependency pour redémarrer automatiquement l'application

### 2. Configurer MongoDB Atlas

1. Créer un compte sur [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Créer un cluster gratuit
3. Copier l'URI de connexion
4. Modifier le fichier `.env` :

```env
MONGO_URI='mongodb+srv://username:password@cluster.mongodb.net/database?retryWrites=true&w=majority'
```

**Important** :
- Entourer l'URI de guillemets simples ou doubles
- Pas d'espace entre `MONGO_URI`, le `=` et la valeur

## 📚 Description du schéma Person

Le modèle `Person` a la structure suivante :

```javascript
{
  name: String (requis),        // Nom de la personne
  age: Number,                  // Âge (optionnel)
  favoriteFoods: [String]       // Array d'aliments préférés
}
```

## 🛠️ Fonctions implémentées

### 1. **createAndSavePerson(personData, done)**
Crée et sauvegarde une seule personne
```javascript
createAndSavePerson({
  name: 'Alice',
  age: 28,
  favoriteFoods: ['pizza', 'burritos']
}, (err, data) => { /* callback */ });
```

### 2. **createManyPeople(arrayOfPeople, done)**
Crée plusieurs personnes en une seule opération
```javascript
createManyPeople([
  { name: 'Bob', age: 30, favoriteFoods: ['hamburger'] },
  { name: 'Marie', age: 25, favoriteFoods: ['salade'] }
], (err, data) => { /* callback */ });
```

### 3. **findPeopleByName(personName, done)**
Trouve toutes les personnes ayant un nom donné
```javascript
findPeopleByName('Alice', (err, data) => { /* callback */ });
```

### 4. **findOneByFood(food, done)**
Trouve une personne qui aime un aliment spécifique
```javascript
findOneByFood('pizza', (err, data) => { /* callback */ });
```

### 5. **findPersonById(personId, done)**
Trouve une personne par son identifiant MongoDB unique
```javascript
findPersonById('60d5ec49f1b2c72b8c8e4a1a', (err, data) => { /* callback */ });
```

### 6. **findEditThenSave(personId, done)**
Opération classique : Trouver → Modifier → Sauvegarder
- Trouve une personne par ID
- Ajoute "hamburger" à ses aliments préférés
- Sauvegarde les modifications
```javascript
findEditThenSave('60d5ec49f1b2c72b8c8e4a1a', (err, data) => { /* callback */ });
```

### 7. **findAndUpdate(personName, done)**
Utilise `findOneAndUpdate()` pour mettre à jour et retourner le document modifié
- Définit l'âge à 20 ans pour une personne
- Utilise l'option `{ new: true }` pour retourner le document modifié
```javascript
findAndUpdate('Alice', (err, data) => { /* callback */ });
```

### 8. **findByIdAndRemove(personId, done)**
Supprime une personne par son ID
```javascript
findByIdAndRemove('60d5ec49f1b2c72b8c8e4a1a', (err, data) => { /* callback */ });
```

### 9. **removeManyPeople(personName, done)**
Supprime toutes les personnes ayant un nom spécifique
- Utilise `Model.remove()`
- Retourne un objet avec le nombre d'éléments affectés
```javascript
removeManyPeople('Mary', (err, result) => { /* callback */ });
```

### 10. **queryChain(done)**
Chaîne les opérations de recherche :
- **find()** : Trouver les personnes aimant les burritos
- **sort()** : Trier par nom (1 = ascendant)
- **limit()** : Limiter à 2 résultats
- **select()** : Exclure le champ 'age'
- **exec()** : Exécuter la requête

```javascript
queryChain((err, data) => { /* callback */ });
```

## ▶️ Lancer le projet

### Mode développement (avec auto-reload)
```bash
npm run dev
```

### Mode production
```bash
npm start
```

### Lancer les tests
```bash
node test.js
```

## 📝 Notes importantes

1. **Callback Convention** : Toutes les fonctions suivent la convention Node.js `(err, data)`
2. **Marked Modified** : Si vous modifiez un array sans utiliser `.push()`, utilisez `document.markModified('fieldName')`
3. **Option { new: true }** : Les méthodes `findOneAndUpdate()` et similaires retournent l'ancien document par défaut. Utilisez `{ new: true }` pour retourner le document modifié
4. **Variables d'environnement** : Toujours garder `.env` en sécurité et ne jamais le commiter dans Git

## 🔍 Exemple complet d'utilisation

```javascript
const { createAndSavePerson, findAndUpdate } = require('./myApp');

// Créer une personne
createAndSavePerson({
  name: 'Alice Martin',
  age: 28,
  favoriteFoods: ['pizza', 'burritos']
}, (err, person) => {
  if (err) {
    console.error('Erreur lors de la création:', err);
    return;
  }
  
  console.log('Personne créée:', person);
  
  // Mettre à jour son âge
  findAndUpdate('Alice Martin', (err, updatedPerson) => {
    if (err) {
      console.error('Erreur lors de la mise à jour:', err);
      return;
    }
    
    console.log('Personne mise à jour:', updatedPerson);
  });
});
```

## 📚 Ressources

- [Documentation Mongoose](https://mongoosejs.com/)
- [Documentation MongoDB](https://docs.mongodb.com/)
- [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)

## ✅ Checkpoint Complété

Ce projet couvre tous les objectifs du checkpoint :
- ✓ Installation et configuration de Mongoose
- ✓ Création du schéma et modèle Person
- ✓ Opérations Create (créer et sauvegarder)
- ✓ Opérations Read (find, findOne, findById)
- ✓ Opérations Update (save, findOneAndUpdate)
- ✓ Opérations Delete (findByIdAndRemove, remove)
- ✓ Requêtes enchaînées (find, sort, limit, select, exec)
- ✓ Code entièrement commenté

---

**Auteur** : Checkpoint Mongoose  
**Date** : 2026  
**Langue** : JavaScript / Node.js
