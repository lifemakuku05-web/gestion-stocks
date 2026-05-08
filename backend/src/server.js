const app = require('./app');
const dotenv = require('dotenv');

dotenv.config();

// On récupère le port depuis le fichier .env
const PORT = process.env.PORT || 3000;

// On démarre le serveur
app.listen(PORT, () => {
  console.log(`🚀 Serveur démarré sur http://localhost:${PORT}`);
  console.log(`📦 Application Gestion des Stocks`);
  console.log(`🗓️  ${new Date().toLocaleDateString()}`);
});