/**
 * @file test.js
 * @description Fichier de test pour démontrer l'utilisation de toutes les fonctions CRUD Mongoose
 * Ce fichier teste chaque opération avec des exemples concrets
 */

// Importer le modèle Person et toutes les fonctions du fichier principal
const {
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
} = require('./myApp');

// ==============================
// DÉMONSTRATION DES OPÉRATIONS
// ==============================

/**
 * Exemple 1 : Créer et sauvegarder une personne
 */
console.log('\n=== EXEMPLE 1 : Créer et sauvegarder une personne ===');
const newPerson = {
  name: 'Alice Martin',
  age: 28,
  favoriteFoods: ['pizza', 'burritos', 'sushi']
};

createAndSavePerson(newPerson, (err, data) => {
  if (err) console.error('✗ Erreur:', err);
  else console.log('✓ Personne créée avec succès:', data);
});

/**
 * Exemple 2 : Créer plusieurs personnes à la fois
 */
console.log('\n=== EXEMPLE 2 : Créer plusieurs personnes ===');
const multiplePersons = [
  { name: 'Bob Johnson', age: 30, favoriteFoods: ['hamburger', 'frites'] },
  { name: 'Marie Leblanc', age: 25, favoriteFoods: ['salade', 'burritos'] },
  { name: 'Jean Dupont', age: 35, favoriteFoods: ['pizza', 'pasta', 'burritos'] }
];

createManyPeople(multiplePersons, (err, data) => {
  if (err) console.error('✗ Erreur:', err);
  else console.log('✓ Personnes créées avec succès:', data.length, 'documents');
});

/**
 * Exemple 3 : Rechercher toutes les personnes ayant un nom donné
 */
console.log('\n=== EXEMPLE 3 : Rechercher par nom ===');
findPeopleByName('Jean Dupont', (err, data) => {
  if (err) console.error('✗ Erreur:', err);
  else console.log('✓ Personnes trouvées:', data);
});

/**
 * Exemple 4 : Trouver une personne ayant un aliment dans ses favoris
 */
console.log('\n=== EXEMPLE 4 : Trouver une personne par aliment préféré ===');
findOneByFood('burritos', (err, data) => {
  if (err) console.error('✗ Erreur:', err);
  else console.log('✓ Personne trouvée:', data?.name, 'aime les burritos');
});

/**
 * Exemple 5 : Trouver une personne par son ID
 * Note : Remplacer 'PERSON_ID' par un vrai ID MongoDB après la création
 */
console.log('\n=== EXEMPLE 5 : Trouver une personne par ID ===');
// findPersonById('PERSON_ID_HERE', (err, data) => {
//   if (err) console.error('✗ Erreur:', err);
//   else console.log('✓ Personne trouvée:', data);
// });

/**
 * Exemple 6 : Mettre à jour une personne (Find, Edit, Save)
 * Ajouter "hamburger" aux aliments préférés
 */
console.log('\n=== EXEMPLE 6 : Mettre à jour une personne (Find, Edit, Save) ===');
// findEditThenSave('PERSON_ID_HERE', (err, data) => {
//   if (err) console.error('✗ Erreur:', err);
//   else console.log('✓ Personne mise à jour:', data);
// });

/**
 * Exemple 7 : Mettre à jour avec findOneAndUpdate()
 * Définir l'âge à 20 pour une personne spécifique
 */
console.log('\n=== EXEMPLE 7 : Mettre à jour avec findOneAndUpdate() ===');
findAndUpdate('Jean Dupont', (err, data) => {
  if (err) console.error('✗ Erreur:', err);
  else console.log('✓ Personne mise à jour - Nouvel âge:', data?.age);
});

/**
 * Exemple 8 : Supprimer une personne par ID
 */
console.log('\n=== EXEMPLE 8 : Supprimer une personne par ID ===');
// findByIdAndRemove('PERSON_ID_HERE', (err, data) => {
//   if (err) console.error('✗ Erreur:', err);
//   else console.log('✓ Personne supprimée:', data?.name);
// });

/**
 * Exemple 9 : Supprimer plusieurs personnes
 */
console.log('\n=== EXEMPLE 9 : Supprimer plusieurs personnes ===');
removeManyPeople('Mary', (err, result) => {
  if (err) console.error('✗ Erreur:', err);
  else console.log('✓ Opération terminée - Documents affectés:', result?.deletedCount || 0);
});

/**
 * Exemple 10 : Chaîner les recherches
 * Trouver les personnes aimant les burritos, triées par nom, limité à 2, sans afficher l'âge
 */
console.log('\n=== EXEMPLE 10 : Chaîner les recherches (find, sort, limit, select, exec) ===');
queryChain((err, data) => {
  if (err) console.error('✗ Erreur:', err);
  else {
    console.log('✓ Résultats chainés:');
    data.forEach(person => {
      console.log(`  - ${person.name} aime les burritos`);
    });
  }
});

// ==============================
// FIN DES TESTS
// ==============================

console.log('\n=== Tests terminés ===\n');
