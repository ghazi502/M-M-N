/**
 * @file examples.js
 * @description Exemples avancés d'utilisation de Mongoose avec les opérations CRUD
 * Ce fichier montre comment enchaîner les opérations et gérer les erreurs
 */

// Importer les fonctions du fichier principal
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
// EXEMPLE 1 : Flux complet CRUD
// ==============================

/**
 * Démonstration d'un flux complet :
 * 1. Créer une personne
 * 2. La rechercher
 * 3. La mettre à jour
 * 4. L'afficher
 */
const completeCRUDFlow = () => {
  console.log('\n📋 === EXEMPLE COMPLET CRUD ===\n');
  
  // Étape 1 : Créer une personne
  const newPerson = {
    name: 'Thomas Martin',
    age: 32,
    favoriteFoods: ['pizza', 'burger']
  };
  
  createAndSavePerson(newPerson, (err, person) => {
    if (err) {
      console.error('❌ Erreur lors de la création:', err.message);
      return;
    }
    
    console.log('✅ 1. Personne créée:', person.name);
    
    // Étape 2 : Mettre à jour avec findAndUpdate
    findAndUpdate(person.name, (err, updatedPerson) => {
      if (err) {
        console.error('❌ Erreur lors de la mise à jour:', err.message);
        return;
      }
      
      console.log('✅ 2. Personne mise à jour - Nouvel âge:', updatedPerson.age);
      
      // Étape 3 : Afficher les détails
      console.log('✅ 3. Détails complets:', {
        nom: updatedPerson.name,
        age: updatedPerson.age,
        favoris: updatedPerson.favoriteFoods
      });
    });
  });
};

// ==============================
// EXEMPLE 2 : Ajouter un aliment préféré
// ==============================

/**
 * Démonstration du processus Find → Edit → Save
 * Trouver une personne et ajouter "hamburger" à ses favoris
 */
const addFavoriteFood = (personId) => {
  console.log('\n🍔 === AJOUTER UN ALIMENT PRÉFÉRÉ ===\n');
  
  // Utiliser findEditThenSave qui ajoute automatiquement "hamburger"
  findEditThenSave(personId, (err, person) => {
    if (err) {
      console.error('❌ Erreur:', err.message);
      return;
    }
    
    console.log('✅ Hamburger ajouté aux favoris de', person.name);
    console.log('📝 Aliments préférés:', person.favoriteFoods);
  });
};

// ==============================
// EXEMPLE 3 : Recherche avancée
// ==============================

/**
 * Démonstration des requêtes enchaînées
 * Trouver les amateurs de burritos, triés par nom
 */
const advancedSearch = () => {
  console.log('\n🌯 === RECHERCHE AVANCÉE ===\n');
  
  queryChain((err, people) => {
    if (err) {
      console.error('❌ Erreur lors de la recherche:', err.message);
      return;
    }
    
    if (people.length === 0) {
      console.log('⚠️  Aucune personne trouvée qui aime les burritos');
      return;
    }
    
    console.log(`✅ ${people.length} personne(s) trouvée(s) qui aiment les burritos:\n`);
    people.forEach((person, index) => {
      console.log(`  ${index + 1}. ${person.name}`);
      console.log(`     Aliments préférés: ${person.favoriteFoods.join(', ')}\n`);
    });
  });
};

// ==============================
// EXEMPLE 4 : Gestion des erreurs
// ==============================

/**
 * Démonstration complète avec gestion des erreurs
 * Crée plusieurs personnes et gère les cas d'erreur
 */
const errorHandling = () => {
  console.log('\n⚠️  === GESTION DES ERREURS ===\n');
  
  const people = [
    { name: 'Charlie Brown', age: 40, favoriteFoods: ['steak'] },
    { name: 'Diana Prince', age: 29, favoriteFoods: ['pasta', 'pizza'] },
    { name: 'Edward Norton', age: 45, favoriteFoods: ['sushi', 'burritos'] }
  ];
  
  createManyPeople(people, (err, createdPeople) => {
    if (err) {
      console.error('❌ Erreur lors de la création multiple:', err.message);
      console.error('💡 Vérifiez que votre URI MongoDB est correcte dans .env');
      return;
    }
    
    console.log(`✅ ${createdPeople.length} personnes créées avec succès`);
    
    // Rechercher par nom
    findPeopleByName('Charlie Brown', (err, results) => {
      if (err) {
        console.error('❌ Erreur lors de la recherche:', err.message);
        return;
      }
      
      if (results.length === 0) {
        console.log('⚠️  Aucune personne trouvée avec ce nom');
        return;
      }
      
      console.log(`✅ Personne trouvée: ${results[0].name}, âge: ${results[0].age}`);
    });
  });
};

// ==============================
// EXEMPLE 5 : Suppression en cascade
// ==============================

/**
 * Démonstration de la suppression
 * Supprimer toutes les personnes ayant un nom spécifique
 */
const deleteExample = () => {
  console.log('\n🗑️  === SUPPRESSION ===\n');
  
  removeManyPeople('Test Person', (err, result) => {
    if (err) {
      console.error('❌ Erreur lors de la suppression:', err.message);
      return;
    }
    
    const deletedCount = result.deletedCount || result.n || 0;
    if (deletedCount === 0) {
      console.log('⚠️  Aucune personne trouvée avec ce nom');
    } else {
      console.log(`✅ ${deletedCount} personne(s) supprimée(s) avec succès`);
    }
  });
};

// ==============================
// EXEMPLE 6 : Requête avec opérateur $in
// ==============================

/**
 * Trouvez une personne qui aime un aliment spécifique
 * Cet exemple montre comment utiliser les requêtes MongoDB
 */
const findByMultipleFoods = (foods) => {
  console.log('\n🥗 === RECHERCHER PAR ALIMENTS MULTIPLES ===\n');
  
  // Utiliser le modèle Person directement pour une requête personnalisée
  Person.find({ favoriteFoods: { $in: foods } }, (err, people) => {
    if (err) {
      console.error('❌ Erreur:', err.message);
      return;
    }
    
    if (people.length === 0) {
      console.log(`⚠️  Aucune personne ne mange: ${foods.join(', ')}`);
      return;
    }
    
    console.log(`✅ ${people.length} personne(s) mangent au moins un de ces aliments:\n`);
    people.forEach(person => {
      const commonFoods = person.favoriteFoods.filter(f => foods.includes(f));
      console.log(`  • ${person.name} aime: ${commonFoods.join(', ')}`);
    });
  });
};

// ==============================
// EXEMPLE 7 : Tri et pagination
// ==============================

/**
 * Démonstration du tri et de la pagination
 * Afficher les personnes triées par âge avec limite
 */
const sortAndPaginate = (limit = 5, skip = 0) => {
  console.log(`\n📊 === SORT ET PAGINATION (Limite: ${limit}, Skip: ${skip}) ===\n`);
  
  Person.find()
    .sort({ age: 1 })        // Trier par âge croissant (1) ou décroissant (-1)
    .skip(skip)              // Sauter les N premiers documents
    .limit(limit)            // Limiter à N documents
    .select('name age')      // Afficher seulement name et age
    .exec((err, people) => {
      if (err) {
        console.error('❌ Erreur:', err.message);
        return;
      }
      
      if (people.length === 0) {
        console.log('⚠️  Aucune personne trouvée');
        return;
      }
      
      console.log(`✅ ${people.length} personne(s) trouvée(s):\n`);
      people.forEach((person, index) => {
        console.log(`  ${index + 1}. ${person.name} - ${person.age} ans`);
      });
    });
};

// ==============================
// MENU INTERACTIF
// ==============================

/**
 * Fonction pour lancer les exemples
 * Décommenter celle que vous voulez tester
 */
console.log('📚 === EXEMPLES AVANCÉS MONGOOSE ===\n');
console.log('Décommenter les exemples que vous voulez tester dans ce fichier\n');

// Décommenter pour tester :

// completeCRUDFlow();
// addFavoriteFood('PERSON_ID_HERE');
// advancedSearch();
// errorHandling();
// deleteExample();
// findByMultipleFoods(['pizza', 'burritos']);
// sortAndPaginate(10, 0);

console.log('\n✅ Fichier d\'exemples chargé');
console.log('💡 Modifiez ce fichier pour tester les exemples\n');
