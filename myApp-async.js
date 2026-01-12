/**
 * @file myApp-async.js
 * @description Version moderne du myApp.js utilisant async/await au lieu de callbacks
 * Cette version est plus lisible et suit les bonnes pratiques modernes de Node.js
 */

// Charger les variables d'environnement
require('dotenv').config();
const mongoose = require('mongoose');

// ==============================
// CONFIGURATION DE LA CONNEXION
// ==============================

/**
 * URI de la base de données MongoDB Atlas
 */
const MONGO_URI = process.env.MONGO_URI;

/**
 * Options de connexion
 */
const options = {
  useNewUrlParser: true,
  useUnifiedTopology: true
};

/**
 * Connexion à MongoDB avec gestion des erreurs
 */
mongoose.connect(MONGO_URI, options)
  .then(() => console.log('✓ Connexion à MongoDB réussie (async version)!'))
  .catch((err) => console.error('✗ Erreur de connexion:', err));

// ==============================
// SCHÉMA ET MODÈLE
// ==============================

/**
 * Schéma Person
 */
const personSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },
  age: Number,
  favoriteFoods: [String]
});

/**
 * Modèle Person
 */
const Person = mongoose.model('Person', personSchema);

// ==============================
// FONCTIONS ASYNC/AWAIT
// ==============================

/**
 * Créer et sauvegarder une personne
 * @param {Object} personData - Données de la personne
 * @returns {Promise<Object>} La personne créée
 */
const createAndSavePerson = async (personData) => {
  try {
    const person = new Person(personData);
    const savedPerson = await person.save();
    return savedPerson;
  } catch (error) {
    throw new Error(`Erreur lors de la création: ${error.message}`);
  }
};

/**
 * Créer plusieurs personnes
 * @param {Array} arrayOfPeople - Tableau de données
 * @returns {Promise<Array>} Les personnes créées
 */
const createManyPeople = async (arrayOfPeople) => {
  try {
    const people = await Person.create(arrayOfPeople);
    return people;
  } catch (error) {
    throw new Error(`Erreur lors de la création multiple: ${error.message}`);
  }
};

/**
 * Trouver toutes les personnes avec un nom donné
 * @param {String} personName - Le nom à rechercher
 * @returns {Promise<Array>} Tableau de personnes
 */
const findPeopleByName = async (personName) => {
  try {
    const people = await Person.find({ name: personName });
    return people;
  } catch (error) {
    throw new Error(`Erreur lors de la recherche: ${error.message}`);
  }
};

/**
 * Trouver une personne par aliment préféré
 * @param {String} food - L'aliment à rechercher
 * @returns {Promise<Object>} La personne trouvée
 */
const findOneByFood = async (food) => {
  try {
    const person = await Person.findOne({ favoriteFoods: food });
    return person;
  } catch (error) {
    throw new Error(`Erreur lors de la recherche: ${error.message}`);
  }
};

/**
 * Trouver une personne par ID
 * @param {String} personId - L'ID MongoDB
 * @returns {Promise<Object>} La personne trouvée
 */
const findPersonById = async (personId) => {
  try {
    const person = await Person.findById(personId);
    return person;
  } catch (error) {
    throw new Error(`Erreur lors de la recherche: ${error.message}`);
  }
};

/**
 * Opération Find, Edit, Save
 * @param {String} personId - L'ID de la personne
 * @returns {Promise<Object>} La personne mise à jour
 */
const findEditThenSave = async (personId) => {
  try {
    const person = await Person.findById(personId);
    
    if (!person) {
      throw new Error('Personne non trouvée');
    }
    
    // Ajouter "hamburger" aux favoris
    person.favoriteFoods.push('hamburger');
    
    // Sauvegarder
    const updatedPerson = await person.save();
    return updatedPerson;
  } catch (error) {
    throw new Error(`Erreur: ${error.message}`);
  }
};

/**
 * Mettre à jour avec findOneAndUpdate
 * @param {String} personName - Le nom de la personne
 * @returns {Promise<Object>} La personne mise à jour
 */
const findAndUpdate = async (personName) => {
  try {
    const updatedPerson = await Person.findOneAndUpdate(
      { name: personName },
      { age: 20 },
      { new: true }
    );
    return updatedPerson;
  } catch (error) {
    throw new Error(`Erreur lors de la mise à jour: ${error.message}`);
  }
};

/**
 * Supprimer une personne par ID
 * @param {String} personId - L'ID de la personne
 * @returns {Promise<Object>} La personne supprimée
 */
const findByIdAndRemove = async (personId) => {
  try {
    const removedPerson = await Person.findByIdAndRemove(personId);
    return removedPerson;
  } catch (error) {
    throw new Error(`Erreur lors de la suppression: ${error.message}`);
  }
};

/**
 * Supprimer plusieurs personnes
 * @param {String} personName - Le nom des personnes à supprimer
 * @returns {Promise<Object>} Résultat de l'opération
 */
const removeManyPeople = async (personName) => {
  try {
    const result = await Person.remove({ name: personName });
    return result;
  } catch (error) {
    throw new Error(`Erreur lors de la suppression: ${error.message}`);
  }
};

/**
 * Chaîner les opérations de recherche
 * @returns {Promise<Array>} Les personnes filtrées
 */
const queryChain = async () => {
  try {
    const people = await Person.find({ favoriteFoods: 'burritos' })
      .sort({ name: 1 })
      .limit(2)
      .select('-age')
      .exec();
    return people;
  } catch (error) {
    throw new Error(`Erreur lors de la chaîne de requête: ${error.message}`);
  }
};

// ==============================
// EXEMPLES D'UTILISATION
// ==============================

/**
 * Fonction principale pour tester les opérations
 */
const main = async () => {
  try {
    console.log('\n=== TESTS AVEC ASYNC/AWAIT ===\n');
    
    // Créer une personne
    const person = await createAndSavePerson({
      name: 'Alice Async',
      age: 28,
      favoriteFoods: ['pizza', 'burritos']
    });
    console.log('✓ Personne créée:', person.name);
    
    // Créer plusieurs personnes
    const people = await createManyPeople([
      { name: 'Bob Async', age: 30, favoriteFoods: ['burger'] },
      { name: 'Marie Async', age: 25, favoriteFoods: ['salade', 'burritos'] }
    ]);
    console.log(`✓ ${people.length} personnes créées`);
    
    // Rechercher par nom
    const found = await findPeopleByName('Alice Async');
    console.log(`✓ ${found.length} personne(s) trouvée(s) avec le nom "Alice Async"`);
    
    // Rechercher par aliment
    const foodLover = await findOneByFood('burritos');
    if (foodLover) {
      console.log(`✓ Personne trouvée qui aime les burritos: ${foodLover.name}`);
    }
    
    // Chaîner les opérations
    const burritoLovers = await queryChain();
    console.log(`✓ ${burritoLovers.length} amateur(s) de burritos trouvé(s)`);
    
    console.log('\n=== TOUS LES TESTS RÉUSSIS ===\n');
    
  } catch (error) {
    console.error('❌ Erreur:', error.message);
  } finally {
    // Fermer la connexion à la base de données
    await mongoose.connection.close();
    console.log('Connexion fermée');
  }
};

// ==============================
// EXPORTATION
// ==============================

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
  queryChain,
  main
};

/**
 * Si ce fichier est exécuté directement
 * lancer la fonction main()
 */
if (require.main === module) {
  main();
}
