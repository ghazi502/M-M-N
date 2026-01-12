/**
 * GUIDE DÉTAILLÉ - CHECKPOINT MONGOOSE
 * =====================================
 * 
 * Ce fichier contient toutes les instructions pour compléter le checkpoint
 * Mongoose en manipulant et gérant une base de données MongoDB.
 */

// ==============================
// ÉTAPE 1 : INSTALLATION
// ==============================

/**
 * 1.1 Initialiser le projet Node.js
 * 
 * Commandes à exécuter :
 * $ npm init -y
 * $ npm install mongoose dotenv
 * $ npm install --save-dev nodemon
 */

// ==============================
// ÉTAPE 2 : CONFIGURATION .ENV
// ==============================

/**
 * 2.1 Créer le fichier .env
 * 
 * Contenu :
 * MONGO_URI='mongodb+srv://username:password@cluster.mongodb.net/database?retryWrites=true&w=majority'
 * 
 * IMPORTANT :
 * - Entourer l'URI avec des guillemets simples OU doubles
 * - PAS d'espaces autour du signe =
 * - Remlacer username, password et cluster par vos données MongoDB Atlas
 */

// ==============================
// ÉTAPE 3 : CONNEXION MONGOOSE
// ==============================

/**
 * 3.1 Code de connexion
 * 
 * require('dotenv').config();
 * const mongoose = require('mongoose');
 * 
 * const MONGO_URI = process.env.MONGO_URI;
 * const options = {
 *   useNewUrlParser: true,
 *   useUnifiedTopology: true
 * };
 * 
 * mongoose.connect(MONGO_URI, options)
 *   .then(() => console.log('Connexion réussie'))
 *   .catch((err) => console.error('Erreur:', err));
 */

// ==============================
// ÉTAPE 4 : CRÉER LE SCHÉMA PERSON
// ==============================

/**
 * 4.1 Prototype Person
 * 
 * - name : string [required]
 * - age : number
 * - favoriteFoods : array of strings
 * 
 * 4.2 Code du schéma
 * 
 * const personSchema = new mongoose.Schema({
 *   name: {
 *     type: String,
 *     required: true
 *   },
 *   age: Number,
 *   favoriteFoods: [String]
 * });
 * 
 * 4.3 Créer le modèle
 * 
 * const Person = mongoose.model('Person', personSchema);
 */

// ==============================
// ÉTAPE 5 : CRÉER ET SAUVEGARDER
// ==============================

/**
 * 5.1 Créer une instance et la sauvegarder
 * 
 * const createAndSavePerson = (personData, done) => {
 *   const person = new Person(personData);
 *   
 *   person.save((err, data) => {
 *     if (err) return done(err);
 *     return done(null, data);
 *   });
 * };
 * 
 * 5.2 Utilisation
 * 
 * const newPerson = {
 *   name: 'Alice',
 *   age: 28,
 *   favoriteFoods: ['pizza', 'burritos']
 * };
 * 
 * createAndSavePerson(newPerson, (err, data) => {
 *   if (err) console.error(err);
 *   else console.log('Personne créée:', data);
 * });
 */

// ==============================
// ÉTAPE 6 : CRÉER PLUSIEURS ENREGISTREMENTS
// ==============================

/**
 * 6.1 Utiliser Model.create()
 * 
 * const createManyPeople = (arrayOfPeople, done) => {
 *   Person.create(arrayOfPeople, (err, data) => {
 *     if (err) return done(err);
 *     return done(null, data);
 *   });
 * };
 * 
 * 6.2 Utilisation
 * 
 * const people = [
 *   { name: 'Bob', age: 30, favoriteFoods: ['burger'] },
 *   { name: 'Marie', age: 25, favoriteFoods: ['salade'] }
 * ];
 * 
 * createManyPeople(people, (err, data) => {
 *   // Traiter les résultats
 * });
 */

// ==============================
// ÉTAPE 7 : RECHERCHER AVEC find()
// ==============================

/**
 * 7.1 Trouver toutes les personnes avec un nom donné
 * 
 * const findPeopleByName = (personName, done) => {
 *   Person.find({ name: personName }, (err, data) => {
 *     if (err) return done(err);
 *     return done(null, data);
 *   });
 * };
 * 
 * 7.2 Utilisation
 * 
 * findPeopleByName('Alice', (err, data) => {
 *   // data est un tableau de documents
 * });
 */

// ==============================
// ÉTAPE 8 : RECHERCHER AVEC findOne()
// ==============================

/**
 * 8.1 Trouver une personne par aliment préféré
 * 
 * const findOneByFood = (food, done) => {
 *   Person.findOne({ favoriteFoods: food }, (err, data) => {
 *     if (err) return done(err);
 *     return done(null, data);
 *   });
 * };
 * 
 * 8.2 Utilisation
 * 
 * findOneByFood('pizza', (err, person) => {
 *   // person est un seul document ou null
 * });
 */

// ==============================
// ÉTAPE 9 : RECHERCHER AVEC findById()
// ==============================

/**
 * 9.1 Trouver une personne par son _id unique
 * 
 * const findPersonById = (personId, done) => {
 *   Person.findById(personId, (err, data) => {
 *     if (err) return done(err);
 *     return done(null, data);
 *   });
 * };
 * 
 * 9.2 Utilisation
 * 
 * findPersonById('60d5ec49f1b2c72b8c8e4a1a', (err, person) => {
 *   // Retourne la personne avec cet ID
 * });
 * 
 * 9.3 Comment obtenir un ID
 * 
 * // Après créer une personne :
 * createAndSavePerson(data, (err, person) => {
 *   console.log(person._id); // Ceci est l'ID unique
 * });
 */

// ==============================
// ÉTAPE 10 : METTRE À JOUR (Find, Edit, Save)
// ==============================

/**
 * 10.1 Opération classique de mise à jour
 * 
 * const findEditThenSave = (personId, done) => {
 *   Person.findById(personId, (err, person) => {
 *     if (err) return done(err);
 *     
 *     // Modifier l'aliment préféré
 *     person.favoriteFoods.push('hamburger');
 *     
 *     // Sauvegarder
 *     person.save((err, updatedPerson) => {
 *       if (err) return done(err);
 *       return done(null, updatedPerson);
 *     });
 *   });
 * };
 * 
 * 10.2 Important : markModified()
 * 
 * // Si vous déclarez favoriteFoods comme [String], MongoDB le reconnaît
 * // Mais si vous avez des problèmes, utilisez:
 * person.markModified('favoriteFoods');
 * person.save(...);
 */

// ==============================
// ÉTAPE 11 : METTRE À JOUR AVEC findOneAndUpdate()
// ==============================

/**
 * 11.1 Utiliser findOneAndUpdate()
 * 
 * const findAndUpdate = (personName, done) => {
 *   Person.findOneAndUpdate(
 *     { name: personName },      // Critère
 *     { age: 20 },               // Modification
 *     { new: true },             // Options (new: true = retourner le doc modifié)
 *     (err, updatedPerson) => {
 *       if (err) return done(err);
 *       return done(null, updatedPerson);
 *     }
 *   );
 * };
 * 
 * 11.2 L'option { new: true }
 * 
 * // Sans { new: true } : retourne l'ancien document
 * // Avec { new: true } : retourne le nouveau document
 * 
 * 11.3 Utilisation
 * 
 * findAndUpdate('Alice', (err, person) => {
 *   console.log(person.age); // 20
 * });
 */

// ==============================
// ÉTAPE 12 : SUPPRIMER AVEC findByIdAndRemove()
// ==============================

/**
 * 12.1 Supprimer une personne par ID
 * 
 * const findByIdAndRemove = (personId, done) => {
 *   Person.findByIdAndRemove(personId, (err, removedPerson) => {
 *     if (err) return done(err);
 *     return done(null, removedPerson);
 *   });
 * };
 * 
 * 12.2 Alternatives
 * 
 * // Pour les nouvelles versions de Mongoose, utiliser :
 * Person.findByIdAndDelete() // Au lieu de findByIdAndRemove()
 * 
 * // Ou :
 * Person.findOneAndRemove({ _id: personId })
 * 
 * 12.3 Utilisation
 * 
 * findByIdAndRemove(personId, (err, person) => {
 *   if (err) console.error('Erreur:', err);
 *   else console.log('Personne supprimée:', person.name);
 * });
 */

// ==============================
// ÉTAPE 13 : SUPPRIMER PLUSIEURS ENREGISTREMENTS
// ==============================

/**
 * 13.1 Utiliser Model.remove()
 * 
 * const removeManyPeople = (personName, done) => {
 *   Person.remove({ name: personName }, (err, result) => {
 *     if (err) return done(err);
 *     return done(null, result);
 *   });
 * };
 * 
 * 13.2 Résultat de remove()
 * 
 * result = {
 *   n: 2,              // Nombre de documents affectés
 *   ok: 1,             // 1 = succès, 0 = erreur
 *   deletedCount: 2    // Nombre de documents supprimés
 * }
 * 
 * 13.3 Utilisation
 * 
 * removeManyPeople('Mary', (err, result) => {
 *   if (err) console.error(err);
 *   else console.log(`${result.deletedCount} personnes supprimées`);
 * });
 */

// ==============================
// ÉTAPE 14 : CHAÎNER LES REQUÊTES
// ==============================

/**
 * 14.1 Utiliser find(), sort(), limit(), select(), exec()
 * 
 * const queryChain = (done) => {
 *   Person.find({ favoriteFoods: 'burritos' })
 *     .sort({ name: 1 })        // Trier par nom (1=ascendant, -1=descendant)
 *     .limit(2)                 // Limiter à 2 documents
 *     .select('-age')           // Exclure le champ 'age'
 *     .exec((err, data) => {
 *       if (err) return done(err);
 *       return done(null, data);
 *     });
 * };
 * 
 * 14.2 Explication des méthodes
 * 
 * .find()     - Filtre les documents
 * .sort()     - Trie les résultats
 * .limit()    - Limite le nombre de résultats
 * .select()   - Choisit les champs à afficher/masquer
 * .exec()     - Exécute la requête avec un callback
 * 
 * 14.3 Syntaxe select()
 * 
 * .select('name age')        // Afficher seulement name et age
 * .select('-age')            // Exclure age (afficher tous les autres)
 * 
 * 14.4 Utilisation
 * 
 * queryChain((err, people) => {
 *   // people = personnes qui aiment les burritos, triées par nom, max 2
 * });
 */

// ==============================
// MÉTHODES SUPPLÉMENTAIRES UTILES
// ==============================

/**
 * 15.1 Compter les documents
 * 
 * Person.countDocuments({ age: { $gte: 30 } }, (err, count) => {
 *   console.log(`${count} personnes ont 30 ans ou plus`);
 * });
 * 
 * 15.2 Mettre à jour plusieurs documents
 * 
 * Person.updateMany(
 *   { age: { $lt: 25 } },      // Critère
 *   { $push: { favoriteFoods: 'salad' } },  // Modification
 *   (err, result) => { }
 * );
 * 
 * 15.3 Utiliser les opérateurs MongoDB
 * 
 * $gt        - Greater than (>)
 * $gte       - Greater than or equal (>=)
 * $lt        - Less than (<)
 * $lte       - Less than or equal (<=)
 * $eq        - Equal (==)
 * $ne        - Not equal (!=)
 * $in        - Inclus dans un tableau
 * $push      - Ajouter à un tableau
 * 
 * Exemples :
 * { age: { $gte: 25 } }              // age >= 25
 * { favoriteFoods: { $in: ['pizza'] } }  // pizza dans favoriteFoods
 */

// ==============================
// STRUCTURE COMPLÈTE DE FICHIER
// ==============================

/**
 * Un fichier myApp.js complet doit contenir :
 * 
 * 1. require('dotenv').config()
 * 2. const mongoose = require('mongoose')
 * 3. Connexion à MongoDB
 * 4. Définition du schéma
 * 5. Création du modèle
 * 6. Toutes les fonctions CRUD
 * 7. module.exports = { Person, fonction1, fonction2, ... }
 * 
 * Structure recommandée :
 * 
 * // CONFIG
 * // SCHÉMA & MODÈLE
 * // FONCTION 1 : createAndSavePerson
 * // FONCTION 2 : createManyPeople
 * // FONCTION 3 : findPeopleByName
 * // FONCTION 4 : findOneByFood
 * // FONCTION 5 : findPersonById
 * // FONCTION 6 : findEditThenSave
 * // FONCTION 7 : findAndUpdate
 * // FONCTION 8 : findByIdAndRemove
 * // FONCTION 9 : removeManyPeople
 * // FONCTION 10 : queryChain
 * // EXPORTS
 */

// ==============================
// VÉRIFICATION DU CODE
// ==============================

/**
 * Checklist avant de soumettre :
 * 
 * □ package.json avec mongoose et dotenv
 * □ .env avec MONGO_URI entre guillemets
 * □ myApp.js avec :
 *   □ require('dotenv').config()
 *   □ mongoose.connect() avec les bonnes options
 *   □ personSchema avec name (required), age, favoriteFoods
 *   □ Modèle Person
 *   □ 10 fonctions implémentées et commentées
 *   □ module.exports avec Person et toutes les fonctions
 * □ Tout le code est commenté en français ou anglais
 * □ Les callbacks suivent la convention Node : (err, data)
 * □ Les options { new: true } sont utilisées où nécessaire
 */

// ==============================
// ERREURS COMMUNES
// ==============================

/**
 * ❌ Erreur : "Cannot read property 'connect' of undefined"
 * ✓ Solution : Vérifier que mongoose est importé
 * const mongoose = require('mongoose');
 * 
 * ❌ Erreur : "MONGO_URI is undefined"
 * ✓ Solution : Vérifier que .env existe et que dotenv est chargé
 * require('dotenv').config();
 * 
 * ❌ Erreur : "Unexpected character in variable name"
 * ✓ Solution : L'URI dans .env doit être entre guillemets
 * MONGO_URI='mongodb+srv://...'
 * 
 * ❌ Erreur : "favoriteFoods is not an array"
 * ✓ Solution : S'assurer que favoriteFoods est déclaré comme [String]
 * favoriteFoods: [String]
 * 
 * ❌ Erreur : "No documents updated"
 * ✓ Solution : Utiliser { new: true } pour retourner le document modifié
 * Person.findOneAndUpdate(..., { new: true }, callback)
 */

console.log('✅ Guide détaillé du checkpoint Mongoose');
console.log('📚 Consultez ce fichier pour les instructions complètes');
