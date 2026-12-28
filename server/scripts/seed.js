// Crée l'admin ou applique ADMIN_PASSWORD (le serveur le fait aussi à chaque démarrage).
require('dotenv').config({ path: require('path').join(__dirname, '../.env') });
const db = require('../config/db');
const { syncAdmin } = require('../lib/admin');

db.ready.then(syncAdmin).then(() => process.exit(0));
