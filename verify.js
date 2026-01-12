#!/usr/bin/env node

/**
 * verify.js - Script de vérification du checkpoint
 * 
 * Exécuter avec : node verify.js
 */

const fs = require('fs');
const path = require('path');

console.log('\n🔍 === VÉRIFICATION DU CHECKPOINT MONGOOSE ===\n');

// Fichiers à vérifier
const requiredFiles = {
  'myApp.js': '⭐ Fichier principal avec les 10 fonctions',
  'package.json': '📦 Dépendances (mongoose, dotenv)',
  '.env': '🔐 Variable MONGO_URI',
  'README.md': '📖 Documentation complète',
  '.gitignore': '🚫 Fichiers à ignorer'
};

// Fichiers optionnels
const optionalFiles = {
  'myApp-async.js': '📝 Version async/await',
  'test.js': '🧪 Tests et exemples',
  'examples.js': '💡 Cas d\'usage avancés',
  'INSTRUCTIONS.js': '📋 Guide détaillé',
  'STRUCTURE.md': '📐 Vue d\'ensemble',
  'RECAP.js': '✅ Résumé complet'
};

// Vérifier les fichiers requis
console.log('📋 FICHIERS REQUIS:\n');
let requiredCount = 0;
for (const [file, desc] of Object.entries(requiredFiles)) {
  const exists = fs.existsSync(path.join(__dirname, file));
  const status = exists ? '✅' : '❌';
  console.log(`${status} ${file.padEnd(20)} - ${desc}`);
  if (exists) requiredCount++;
}

// Vérifier les fichiers optionnels
console.log('\n📚 FICHIERS ADDITIONNELS:\n');
let optionalCount = 0;
for (const [file, desc] of Object.entries(optionalFiles)) {
  const exists = fs.existsSync(path.join(__dirname, file));
  const status = exists ? '✅' : '⚪';
  console.log(`${status} ${file.padEnd(20)} - ${desc}`);
  if (exists) optionalCount++;
}

// Vérifier le contenu de myApp.js
console.log('\n📋 VÉRIFICATION DE myApp.js:\n');
try {
  const myAppContent = fs.readFileSync(path.join(__dirname, 'myApp.js'), 'utf8');
  
  const checks = {
    "require('dotenv').config()": "Configuration dotenv",
    'mongoose.connect': 'Connexion MongoDB',
    'personSchema': 'Schéma Person',
    'new mongoose.Schema': 'Schéma mongoose',
    'mongoose.model': 'Modèle Person',
    'createAndSavePerson': 'Fonction 1: create & save',
    'createManyPeople': 'Fonction 2: create many',
    'findPeopleByName': 'Fonction 3: find by name',
    'findOneByFood': 'Fonction 4: find one by food',
    'findPersonById': 'Fonction 5: find by ID',
    'findEditThenSave': 'Fonction 6: edit & save',
    'findAndUpdate': 'Fonction 7: find & update',
    'findByIdAndRemove': 'Fonction 8: find & remove',
    'removeManyPeople': 'Fonction 9: remove many',
    'queryChain': 'Fonction 10: query chain',
    'module.exports': 'Exports des fonctions'
  };
  
  let checkCount = 0;
  for (const [search, desc] of Object.entries(checks)) {
    const found = myAppContent.includes(search);
    const status = found ? '✅' : '❌';
    console.log(`${status} ${desc}`);
    if (found) checkCount++;
  }
  
  console.log(`\n📊 Éléments trouvés: ${checkCount}/${Object.keys(checks).length}`);
  
} catch (error) {
  console.error('❌ Erreur lors de la lecture de myApp.js:', error.message);
}

// Vérifier le contenu de package.json
console.log('\n📦 VÉRIFICATION DE package.json:\n');
try {
  const packageJson = JSON.parse(fs.readFileSync(path.join(__dirname, 'package.json'), 'utf8'));
  
  const hasMongooose = !!packageJson.dependencies?.mongoose;
  const hasDotenv = !!packageJson.dependencies?.dotenv;
  const hasStart = !!packageJson.scripts?.start;
  
  console.log(`${hasMongooose ? '✅' : '❌'} mongoose dans dependencies`);
  console.log(`${hasDotenv ? '✅' : '❌'} dotenv dans dependencies`);
  console.log(`${hasStart ? '✅' : '❌'} script "start" défini`);
  
} catch (error) {
  console.error('❌ Erreur lors de la lecture de package.json:', error.message);
}

// Vérifier le contenu de .env
console.log('\n🔐 VÉRIFICATION DE .env:\n');
try {
  const envContent = fs.readFileSync(path.join(__dirname, '.env'), 'utf8');
  
  const hasMongoUri = envContent.includes('MONGO_URI');
  const hasQuotes = envContent.includes("'") || envContent.includes('"');
  
  console.log(`${hasMongoUri ? '✅' : '❌'} MONGO_URI définie`);
  console.log(`${hasQuotes ? '✅' : '❌'} URI entre guillemets`);
  
  if (hasMongoUri && envContent.includes('mongodb+srv://')) {
    console.log(`✅ Format URI MongoDB Atlas correct`);
  } else {
    console.log(`⚠️  Vérifiez le format de MONGO_URI`);
  }
  
} catch (error) {
  console.error('⚠️  Erreur lors de la lecture de .env');
}

// Résumé
console.log('\n' + '='.repeat(50));
console.log('\n📊 RÉSUMÉ:\n');
console.log(`Fichiers requis: ${requiredCount}/${Object.keys(requiredFiles).length}`);
console.log(`Fichiers additionnels: ${optionalCount}/${Object.keys(optionalFiles).length}`);

if (requiredCount === Object.keys(requiredFiles).length) {
  console.log('\n✅ CHECKPOINT COMPLÉTÉ ET PRÊT POUR SOUMISSION');
} else {
  console.log('\n⚠️  ÉLÉMENTS MANQUANTS - À CORRIGER AVANT SOUMISSION');
}

console.log('\n💡 Aide:');
console.log('   - Installer dépendances: npm install');
console.log('   - Configurer .env avec votre URI MongoDB');
console.log('   - Tester: npm start ou node test.js');
console.log('\n');
