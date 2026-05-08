// On importe les bibliothèques installées
const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');

// On charge le fichier .env
dotenv.config();

// On crée l'application Express
const app = express();

// On configure les middlewares
app.use(cors());           // Autorise le frontend à communiquer
app.use(express.json());   // Permet de lire les données JSON

// Route de test — pour vérifier que le serveur fonctionne
app.get('/', (req, res) => {
  res.json({ 
    message: '✅ Serveur Gestion des Stocks opérationnel !',
    version: '1.0.0'
  });
});

// On exporte l'app pour l'utiliser ailleurs
module.exports = app;