const fs = require('fs');
const os = require('os');
const path = require('path');

// Les articles et leurs photos sont gardés HORS du dossier de l'application :
// Hostinger peut remplacer ce dossier à chaque mise à jour du site.
// DATA_DIR ou DATABASE_PATH permettent de choisir un autre emplacement.
const oldDb = path.join(__dirname, '../database.db');
const oldUploads = path.join(__dirname, '../uploads');

function externalDir() {
  const dir = process.env.DATA_DIR || path.join(os.homedir(), 'globalreno-data');
  try {
    fs.mkdirSync(path.join(dir, 'uploads'), { recursive: true });
    fs.accessSync(dir, fs.constants.W_OK);
    return dir;
  } catch (err) {
    console.warn('⚠️ Dossier de données externe indisponible, données gardées dans l’application :', err.message);
    return null;
  }
}

const dir = externalDir();
const dbFile = process.env.DATABASE_PATH || (dir ? path.join(dir, 'database.db') : oldDb);
const uploadsDir = dir ? path.join(dir, 'uploads') : oldUploads;

// Premier démarrage avec le nouveau dossier : on reprend les données existantes.
if (dir && !process.env.DATABASE_PATH && !fs.existsSync(dbFile)) {
  for (const suffix of ['-wal', '-shm', '']) {
    if (fs.existsSync(oldDb + suffix)) fs.copyFileSync(oldDb + suffix, dbFile + suffix);
  }
}
if (dir && fs.existsSync(oldUploads)) {
  fs.cpSync(oldUploads, uploadsDir, { recursive: true, force: false });
}
fs.mkdirSync(uploadsDir, { recursive: true });

module.exports = { dbFile, uploadsDir };
