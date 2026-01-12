# 📦 STRUCTURE DU PROJET - CHECKPOINT MONGOOSE

## 📁 Fichiers du projet

```
mongos/
├── myApp.js                 ⭐ FICHIER PRINCIPAL (à soumettre)
│   ├── Configuration MongoDB
│   ├── Schéma & Modèle Person
│   └── 10 fonctions CRUD commentées
│
├── myApp-async.js           📝 Version moderne avec async/await
│   └── Alternative au code callback
│
├── test.js                  🧪 Exemples de test
│   └── Démonstration de chaque fonction
│
├── examples.js              💡 Exemples avancés
│   ├── Flux CRUD complet
│   ├── Gestion des erreurs
│   ├── Requêtes complexes
│   └── Pagination et tri
│
├── package.json             📦 Dépendances Node.js
│   ├── mongoose
│   ├── dotenv
│   └── nodemon (dev)
│
├── .env                     🔐 Variables d'environnement
│   └── MONGO_URI=...
│
├── .gitignore               🚫 Fichiers à ignorer
│   ├── node_modules/
│   ├── .env
│   └── logs/
│
├── README.md                📖 Documentation complète
│   ├── Installation
│   ├── Configuration
│   ├── Description des fonctions
│   └── Exemples d'utilisation
│
├── INSTRUCTIONS.js          📋 Guide détaillé des étapes
│   ├── Chaque étape expliquée
│   ├── Code d'exemple
│   ├── Méthodes supplémentaires
│   └── Erreurs communes
│
└── STRUCTURE.md             📐 Ce fichier

```

## 🎯 FONCTIONS IMPLÉMENTÉES (10 obligatoires)

| # | Fonction | Description | Modèle Mongoose |
|---|----------|-------------|-----------------|
| 1️⃣ | `createAndSavePerson()` | Créer et sauvegarder une personne | `Model.save()` |
| 2️⃣ | `createManyPeople()` | Créer plusieurs personnes | `Model.create()` |
| 3️⃣ | `findPeopleByName()` | Chercher par nom | `Model.find()` |
| 4️⃣ | `findOneByFood()` | Chercher par aliment | `Model.findOne()` |
| 5️⃣ | `findPersonById()` | Chercher par ID | `Model.findById()` |
| 6️⃣ | `findEditThenSave()` | Modifier puis sauvegarder | `save()` |
| 7️⃣ | `findAndUpdate()` | Mettre à jour avec option | `findOneAndUpdate()` |
| 8️⃣ | `findByIdAndRemove()` | Supprimer par ID | `findByIdAndRemove()` |
| 9️⃣ | `removeManyPeople()` | Supprimer plusieurs | `Model.remove()` |
| 🔟 | `queryChain()` | Requête enchaînée | `.find().sort().limit().select().exec()` |

## 🔑 SCHÉMA PERSON

```javascript
{
  _id: ObjectId,                    // MongoDB ID automatique
  name: String (requis),            // Obligatoire
  age: Number,                      // Optionnel
  favoriteFoods: [String]          // Array d'aliments
}
```

## 📖 COMMENT UTILISER

### 1️⃣ Installation

```bash
npm install
```

### 2️⃣ Configurer .env

```
MONGO_URI='mongodb+srv://user:pass@cluster.mongodb.net/db?retryWrites=true&w=majority'
```

### 3️⃣ Exécuter le code

```bash
# Mode développement
npm run dev

# Mode production
npm start

# Tester
node test.js
```

### 4️⃣ Importer et utiliser

```javascript
const { Person, createAndSavePerson } = require('./myApp');

createAndSavePerson({
  name: 'Alice',
  age: 28,
  favoriteFoods: ['pizza']
}, (err, data) => {
  if (err) console.error(err);
  else console.log('✓ Créé:', data);
});
```

## ✅ CHECKLIST DE SOUMISSION

- [ ] **myApp.js** contient :
  - [ ] `require('dotenv').config()`
  - [ ] `mongoose.connect()` avec les options
  - [ ] Schéma `personSchema` complet
  - [ ] Modèle `Person`
  - [ ] 10 fonctions CRUD
  - [ ] `module.exports` avec tous les éléments
  - [ ] Tous les commentaires en place

- [ ] **Fichiers de configuration** :
  - [ ] `package.json` avec dependencies
  - [ ] `.env` avec `MONGO_URI`
  - [ ] `.gitignore` configuré

- [ ] **Documentation** :
  - [ ] `README.md` avec instructions
  - [ ] Code entièrement commenté
  - [ ] Chaque fonction a des commentaires

- [ ] **Qualité** :
  - [ ] Code syntaxiquement correct
  - [ ] Pas de dépendances manquantes
  - [ ] Gestion d'erreurs présente
  - [ ] Convention Node.js respectée `(err, data)`

## 📚 FICHIERS DE RÉFÉRENCE

| Fichier | Objectif | Utilité |
|---------|----------|---------|
| `myApp.js` | **À SOUMETTRE** | Code principal avec callbacks |
| `myApp-async.js` | Référence | Version moderne avec async/await |
| `test.js` | Tests | Exemples d'utilisation |
| `examples.js` | Approfondissement | Cas d'usage avancés |
| `INSTRUCTIONS.js` | Guide | Détail de chaque étape |
| `README.md` | Documentation | Manuel complet |

## 🚀 RAPPELS IMPORTANTS

1. **URI MongoDB** : Entre guillemets dans `.env`
   ```
   ✓ MONGO_URI='mongodb+srv://...'
   ✗ MONGO_URI=mongodb+srv://...
   ```

2. **Callbacks** : Convention Node.js
   ```javascript
   fonction(params, (err, data) => {
     if (err) return done(err);
     return done(null, data);
   });
   ```

3. **{ new: true }** : Pour retourner le document modifié
   ```javascript
   Person.findOneAndUpdate(
     { name: 'Alice' },
     { age: 20 },
     { new: true },  // ← Important !
     callback
   );
   ```

4. **Commentaires** : Code entièrement documenté
   ```javascript
   // Chaque fonction doit avoir :
   // - Description de ce qu'elle fait
   // - Description des paramètres
   // - Description du retour
   ```

## 🎓 CONCEPTS CLÉS

- **Schéma** : Structure des données
- **Modèle** : Interface pour la base de données
- **Callbacks** : Gestion asynchrone
- **CRUD** : Create, Read, Update, Delete
- **Opérateurs** : `$in`, `$gt`, `$push`, etc.

## 🔗 RESSOURCES

- [Mongoose Docs](https://mongoosejs.com/)
- [MongoDB Operators](https://docs.mongodb.com/manual/reference/operator/query/)
- [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)

---

✅ **Prêt à soumettre votre checkpoint !**
