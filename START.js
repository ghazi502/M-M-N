#!/usr/bin/env node

/**
 * DÉMARRAGE RAPIDE - CHECKPOINT MONGOOSE
 * =====================================
 * 
 * Ce fichier explique comment démarrer rapidement avec le projet
 */

console.log(`
╔══════════════════════════════════════════════════════════════════════════════╗
║                                                                              ║
║               🚀 DÉMARRAGE RAPIDE - CHECKPOINT MONGOOSE 🚀                   ║
║                                                                              ║
╚══════════════════════════════════════════════════════════════════════════════╝

📂 ÉTAPE 1 : FICHIER PRINCIPAL À SOUMETTRE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

   ⭐ myApp.js

   Ce fichier contient TOUT ce qui est requis :
   • Configuration MongoDB + Mongoose
   • Schéma Person (name, age, favoriteFoods)
   • Modèle Person
   • 10 fonctions CRUD commentées
   • Module.exports avec tous les éléments


📋 ÉTAPE 2 : FICHIERS DE CONFIGURATION REQUIS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

   1️⃣  package.json
       • Contient les dépendances mongoose et dotenv
       • Scripts npm : start, dev
       
   2️⃣  .env
       • MONGO_URI='mongodb+srv://...'
       • À configurer avec vos identifiants MongoDB Atlas
       
   3️⃣  .gitignore
       • Ignore node_modules/ et .env (pour la sécurité)


🔧 ÉTAPE 3 : MISE EN PLACE (À faire une seule fois)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

   1. Installer les dépendances
      $ npm install

   2. Créer un compte MongoDB Atlas (gratuit)
      https://www.mongodb.com/cloud/atlas
      
   3. Créer un cluster gratuit
      
   4. Générer une URI de connexion
      
   5. Éditer le fichier .env
      MONGO_URI='votre_uri_ici'


✅ ÉTAPE 4 : VÉRIFICATION
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

   Exécuter le script de vérification :
   $ node verify.js
   
   Vous devriez voir :
   ✅ Tous les fichiers requis présents
   ✅ Tous les éléments trouvés dans myApp.js
   ✅ Configuration correcte
   ✅ Prêt pour la soumission


🧪 ÉTAPE 5 : TESTER (OPTIONNEL)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

   Pour tester le code :
   $ node test.js
   
   Pour exécuter en mode développement :
   $ npm run dev
   
   Pour exécuter en mode production :
   $ npm start


📚 DOCUMENTATION FOURNIE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

   1. README.md              - Guide complet d'utilisation
   2. INSTRUCTIONS.js        - Guide détaillé étape par étape
   3. STRUCTURE.md           - Vue d'ensemble du projet
   4. RECAP.js               - Résumé de ce qui a été fait
   5. examples.js            - Cas d'usage avancés
   6. myApp-async.js         - Version moderne (async/await)


📂 STRUCTURE COMPLÈTE DU PROJET
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

   mongos/
   ├── myApp.js             ⭐ À SOUMETTRE
   ├── myApp-async.js       (Version async/await)
   ├── test.js              (Tests)
   ├── examples.js          (Exemples avancés)
   ├── INSTRUCTIONS.js      (Guide détaillé)
   ├── README.md            (Documentation)
   ├── STRUCTURE.md         (Vue d'ensemble)
   ├── RECAP.js             (Résumé)
   ├── verify.js            (Script de vérification)
   ├── START.js             (Ce fichier)
   ├── package.json         (Dépendances)
   ├── .env                 (Secrets)
   └── .gitignore           (Exclusions)


🎯 LES 10 FONCTIONS IMPLÉMENTÉES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

   1️⃣  createAndSavePerson()      - Créer et sauvegarder une personne
   2️⃣  createManyPeople()         - Créer plusieurs personnes
   3️⃣  findPeopleByName()         - Rechercher par nom
   4️⃣  findOneByFood()            - Trouver une personne par aliment
   5️⃣  findPersonById()           - Trouver une personne par ID
   6️⃣  findEditThenSave()         - Modifier et sauvegarder
   7️⃣  findAndUpdate()            - Mettre à jour avec option
   8️⃣  findByIdAndRemove()        - Supprimer une personne
   9️⃣  removeManyPeople()         - Supprimer plusieurs personnes
   🔟  queryChain()               - Requête avec chaînage


✨ EXEMPLE D'UTILISATION
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

   const { createAndSavePerson, findAndUpdate } = require('./myApp');

   // Créer une personne
   createAndSavePerson({
     name: 'Alice Martin',
     age: 28,
     favoriteFoods: ['pizza', 'burritos']
   }, (err, person) => {
     if (err) {
       console.error('Erreur:', err);
       return;
     }
     
     console.log('✓ Personne créée:', person);
     
     // Mettre à jour l'âge
     findAndUpdate('Alice Martin', (err, updated) => {
       if (err) {
         console.error('Erreur:', err);
         return;
       }
       
       console.log('✓ Âge mis à jour:', updated.age);
     });
   });


⚠️  POINTS IMPORTANTS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

   1. ✅ L'URI dans .env doit être entre guillemets :
      MONGO_URI='mongodb+srv://...'
      
   2. ✅ Pas d'espaces autour du signe = :
      MONGO_URI='...'    (✓ correct)
      MONGO_URI = '...'  (✗ incorrect)
      
   3. ✅ Le fichier .env ne doit JAMAIS être commité
      C'est pour ça qu'il y a .gitignore
      
   4. ✅ Toutes les fonctions suivent la convention Node.js :
      callback(err, data)
      
   5. ✅ Le code est entièrement commenté en français


❓ QUESTIONS FRÉQUENTES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

   Q: Où trouver mon URI MongoDB ?
   R: Dans MongoDB Atlas > Clusters > Connect > Node.js
   
   Q: Dois-je installer Mongoose manuellement ?
   R: Non, « npm install » le fera automatiquement
   
   Q: Quels fichiers soumettre ?
   R: Au minimum myApp.js + package.json + .env + .gitignore
   
   Q: Puis-je modifier les noms de fonction ?
   R: Non, les noms doivent correspondre exactement aux exigences
   
   Q: Comment tester avant de soumettre ?
   R: $ node verify.js → Vérifie tous les éléments
   
   Q: Quelle version de Node.js utiliser ?
   R: Preferably 14.x ou plus récent


🔗 RESSOURCES UTILES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

   MongoDB Atlas : https://www.mongodb.com/cloud/atlas
   Documentation Mongoose : https://mongoosejs.com/
   Documentation MongoDB : https://docs.mongodb.com/
   Node.js Docs : https://nodejs.org/docs/


📞 SUPPORT
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

   Pour des erreurs ou des questions, consultez :
   • INSTRUCTIONS.js (guide complet)
   • README.md (documentation)
   • examples.js (cas d'usage)


═══════════════════════════════════════════════════════════════════════════════

                         🎉 PRÊT À COMMENCER ? 🎉

                        Exécutez : npm install

═══════════════════════════════════════════════════════════════════════════════
`);
