const bcrypt = require('bcryptjs');
const { randomBytes } = require('crypto');
const db = require('../config/db');

// Mots de passe déjà publiés dans le dépôt : ils ne doivent plus jamais ouvrir l'admin.
const PUBLIC_PASSWORDS = ['GlobalReno2024!', 'MotDePasseSecurise123!'];

const adminPassword = () => {
  const password = (process.env.ADMIN_PASSWORD || '').trim();
  return password && !PUBLIC_PASSWORDS.includes(password) ? password : null;
};

async function setPassword(id, password) {
  await db.run('UPDATE users SET password = ? WHERE id = ?', bcrypt.hashSync(password, 12), id);
  // Nouvelle clé de session : toutes les connexions ouvertes sont fermées.
  await db.run("DELETE FROM settings WHERE key = 'jwt_secret'");
}

// ADMIN_PASSWORD (variables d'environnement Hostinger) fait foi : pour changer
// de mot de passe, modifier la variable puis redémarrer le site.
async function syncAdmin() {
  await db.run('CREATE TABLE IF NOT EXISTS settings (key TEXT PRIMARY KEY, value TEXT NOT NULL)');

  for (const user of await db.all('SELECT id, password FROM users')) {
    if (PUBLIC_PASSWORDS.some((p) => bcrypt.compareSync(p, user.password))) {
      await setPassword(user.id, randomBytes(32).toString('hex'));
      console.warn('🔒 Mot de passe public désactivé sur un compte admin');
    }
  }

  const password = adminPassword();
  if (!password) {
    console.warn('⚠️ ADMIN_PASSWORD absent (ou public) : ajoutez-le pour ouvrir l’admin');
    return;
  }

  const email = (process.env.ADMIN_EMAIL || 'admin@globalreno.fr').toLowerCase().trim();
  const user = await db.get('SELECT id, password FROM users WHERE email = ?', email);
  if (!user) {
    await db.run('INSERT INTO users (email, password, name) VALUES (?, ?, ?)', email, bcrypt.hashSync(password, 12), 'Admin Global Réno');
    console.log('✅ Admin créé :', email);
  } else if (!bcrypt.compareSync(password, user.password)) {
    await setPassword(user.id, password);
    console.log('✅ Mot de passe admin mis à jour :', email);
  }
}

module.exports = { syncAdmin, adminPassword };
