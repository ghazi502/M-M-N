/**
 * @file myApp.js
 * @description Checkpoint MongoDB et Mongoose - Manipulation et gestion de base de données
 * Ce fichier contient :
 * - Configuration de la connexion MongoDB avec Mongoose
 * - Schéma et modèle Person
 * - Opérations CRUD (Create, Read, Update, Delete)
 * - Fonctions de recherche et chaînage de requêtes
 */

// Charger les variables d'environnement depuis le fichier .env
require('dotenv').config();
// Importer Mongoose pour la manipulation de la base de données
const mongoose = require('mongoose');

// ==============================
// CONFIGURATION DE LA CONNEXION
// ==============================

/**
 * URI de la base de données MongoDB Atlas
 * Format : mongodb+srv://username:password@cluster.mongodb.net/database
 * La variable MONGO_URI est stockée dans le fichier .env
 */
const MONGO_URI = process.env.MONGO_URI;

/**
 * Options de connexion recommandées par Mongoose
 * - useNewUrlParser: utilise le nouveau parser d'URI
 * - useUnifiedTopology: utilise la nouvelle gestion des connexions
 */
const options = {
  useNewUrlParser: true,
  useUnifiedTopology: true
};

/**
 * Établir la connexion avec MongoDB Atlas
 * En cas d'erreur, afficher un message d'erreur
 * En cas de succès, afficher un message de confirmation
 */
mongoose.connect(MONGO_URI, options)
  .then(() => console.log('✓ Connexion à MongoDB réussie!'))
  .catch((err) => console.error('✗ Erreur de connexion à MongoDB:', err));

// ==============================
// DÉFINITION DU SCHÉMA PERSON
// ==============================

/**
 * Schéma Person avec les champs suivants :
 * - name: string (requis) - Le nom de la personne
 * - age: number - L'âge de la personne
 * - favoriteFoods: array de strings - Liste des aliments préférés
 */
const personSchema = new mongoose.Schema({
  // Nom requis et unique
  name: {
    type: String,
    required: true
  },
  // Âge optionnel (type number par défaut)
  age: Number,
  // Array de strings pour les aliments préférés
  favoriteFoods: [String]
});

// ==============================
// CRÉATION DU MODÈLE
// ==============================

/**
 * Modèle Person créé à partir du schéma personSchema
 * Ce modèle sera utilisé pour toutes les opérations sur la collection Person
 */
const Person = mongoose.model('Person', personSchema);

// ==============================
// FONCTIONS CRUD
// ==============================

/**
 * 1. Créer et sauvegarder une personne
 * @param {Object} personData - Objet contenant { name, age, favoriteFoods }
 * @param {Function} done - Callback avec (err, data)
 */
const createAndSavePerson = (personData, done) => {
  // Créer une nouvelle instance de Person
  const person = new Person(personData);
  
  // Sauvegarder le document dans la base de données
  person.save((err, data) => {
    if (err) return done(err);
    return done(null, data);
  });
};

/**
 * 2. Créer plusieurs personnes à la fois avec Model.create()
 * @param {Array} arrayOfPeople - Tableau d'objets personne
 * @param {Function} done - Callback avec (err, data)
 */
const createManyPeople = (arrayOfPeople, done) => {
  // Model.create() accepte un tableau et crée tous les documents en une seule opération
  Person.create(arrayOfPeople, (err, data) => {
    if (err) return done(err);
    return done(null, data);
  });
};

/**
 * 3. Rechercher toutes les personnes ayant un nom donné
 * @param {String} personName - Le nom à rechercher
 * @param {Function} done - Callback avec (err, data)
 */
const findPeopleByName = (personName, done) => {
  // Model.find() retourne un tableau de documents correspondant
  Person.find({ name: personName }, (err, data) => {
    if (err) return done(err);
    return done(null, data);
  });
};

/**
 * 4. Trouver une seule personne ayant un aliment dans ses favoris
 * @param {String} food - L'aliment à rechercher dans favoriteFoods
 * @param {Function} done - Callback avec (err, data)
 */
const findOneByFood = (food, done) => {
  // Model.findOne() retourne un seul document correspondant
  // $in vérifie si l'aliment est dans le tableau favoriteFoods
  Person.findOne({ favoriteFoods: food }, (err, data) => {
    if (err) return done(err);
    return done(null, data);
  });
};

/**
 * 5. Trouver une personne par son _id (identifiant unique)
 * @param {String} personId - L'ID MongoDB unique de la personne
 * @param {Function} done - Callback avec (err, data)
 */
const findPersonById = (personId, done) => {
  // Model.findById() est un raccourci pour find({ _id: id })
  Person.findById(personId, (err, data) => {
    if (err) return done(err);
    return done(null, data);
  });
};

/**
 * 6. Mettre à jour une personne (Find, Edit, Save)
 * Trouver une personne par _id, ajouter "hamburger" à ses aliments préférés,
 * puis sauvegarder les modifications.
 * @param {String} personId - L'ID de la personne à mettre à jour
 * @param {Function} done - Callback avec (err, data)
 */
const findEditThenSave = (personId, done) => {
  // Étape 1 : Trouver la personne par ID
  Person.findById(personId, (err, person) => {
    if (err) return done(err);
    
    // Étape 2 : Ajouter "hamburger" aux aliments préférés
    person.favoriteFoods.push('hamburger');
    
    // Étape 3 : Sauvegarder la personne modifiée
    person.save((err, updatedPerson) => {
      if (err) return done(err);
      return done(null, updatedPerson);
    });
  });
};

/**
 * 7. Mettre à jour une personne avec findOneAndUpdate()
 * Trouver une personne par nom et définir son âge à 20 ans.
 * @param {String} personName - Le nom de la personne à mettre à jour
 * @param {Function} done - Callback avec (err, data)
 */
const findAndUpdate = (personName, done) => {
  // Model.findOneAndUpdate() met à jour et retourne le document
  // L'option { new: true } retourne le document modifié (pas l'ancien)
  Person.findOneAndUpdate(
    { name: personName },      // Critère de recherche
    { age: 20 },               // Mise à jour à appliquer
    { new: true },             // Option : retourner le document modifié
    (err, updatedPerson) => {
      if (err) return done(err);
      return done(null, updatedPerson);
    }
  );
};

/**
 * 8. Supprimer une personne par son _id
 * @param {String} personId - L'ID de la personne à supprimer
 * @param {Function} done - Callback avec (err, data)
 */
const findByIdAndRemove = (personId, done) => {
  // Model.findByIdAndRemove() ou findOneAndRemove() supprime et retourne le document
  Person.findByIdAndRemove(personId, (err, removedPerson) => {
    if (err) return done(err);
    return done(null, removedPerson);
  });
};

/**
 * 9. Supprimer toutes les personnes ayant un nom donné
 * @param {String} personName - Le nom des personnes à supprimer
 * @param {Function} done - Callback avec (err, data)
 */
const removeManyPeople = (personName, done) => {
  // Model.remove() supprime tous les documents correspondant à la requête
  // Retourne un objet avec le résultat de l'opération et le nombre d'éléments affectés
  Person.remove({ name: personName }, (err, result) => {
    if (err) return done(err);
    return done(null, result);
  });
};

/**
 * 10. Chaîner les recherches avec find(), sort(), limit(), select(), exec()
 * Trouver les personnes qui aiment les burritos, les trier par nom,
 * limiter à 2 résultats, et masquer le champ 'age'
 * @param {Function} done - Callback avec (err, data)
 */
const queryChain = (done) => {
  // Chaîner les méthodes de recherche :
  // - find() : filtrer les personnes aimant les burritos
  // - sort() : trier par nom (1 = ascendant, -1 = descendant)
  // - limit() : limiter à 2 résultats
  // - select() : exclure le champ 'age' avec le signe '-'
  // - exec() : exécuter la requête avec le callback
  Person.find({ favoriteFoods: 'burritos' })
    .sort({ name: 1 })        // Trier par nom en ordre ascendant
    .limit(2)                 // Limiter à 2 documents
    .select('-age')           // Exclure le champ 'age'
    .exec((err, data) => {
      if (err) return done(err);
      return done(null, data);
    });
};

// ==============================
// EXPORTATION DES FONCTIONS
// ==============================

/**
 * Exporter le modèle Person et toutes les fonctions CRUD
 * pour les utiliser dans d'autres fichiers ou tests
 */
module.exports = {
  Person,
  createAndSavePerson,
  createManyPeople,
  findPeopleByName,
  findOneByFood,
  findPersonById,
  findEditThenSave,
  findAndUpdate,
  findByIdAndRemove,
  removeManyPeople,
  queryChain
};

// ==============================
// EXEMPLE D'UTILISATION
// ==============================

/**
 * Exemple : Créer une personne
 * 
 * const person = {
 *   name: 'Jean Dupont',
 *   age: 25,
 *   favoriteFoods: ['pizza', 'pasta']
 * };
 * 
 * createAndSavePerson(person, (err, data) => {
 *   if (err) console.error('Erreur:', err);
 *   else console.log('Personne créée:', data);
 * });
 */
