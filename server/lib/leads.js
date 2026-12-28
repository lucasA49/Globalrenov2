const { randomUUID } = require('crypto');
const db = require('../config/db');

// Demandes reçues par le formulaire : enregistrées avant l'envoi de l'email,
// pour n'en perdre aucune si cet envoi échoue.
const LIMITS = { nom: 120, email: 200, telephone: 30, ville: 120, sujet: 100, message: 5000 };
const FIELDS = Object.keys(LIMITS);

async function saveLead(body) {
  const lead = Object.fromEntries(
    FIELDS.map((f) => [f, typeof body?.[f] === 'string' ? body[f].trim().slice(0, LIMITS[f]) : ''])
  );
  if (!lead.nom || !lead.sujet || !(lead.telephone || lead.email)) return null;
  const id = randomUUID();
  await db.run(
    `INSERT INTO leads (id, ${FIELDS.join(', ')}) VALUES (?, ${FIELDS.map(() => '?').join(', ')})`,
    id, ...FIELDS.map((f) => lead[f])
  );
  return id;
}

const markEmailSent = (id) => db.run('UPDATE leads SET email_sent = 1 WHERE id = ?', id);

const listLeads = () => db.all('SELECT * FROM leads ORDER BY done, created_at DESC LIMIT 200');
const setDone = (id, done) => db.run('UPDATE leads SET done = ? WHERE id = ?', done ? 1 : 0, id);
const deleteLead = (id) => db.run('DELETE FROM leads WHERE id = ?', id);

// Durée annoncée dans les mentions légales (repère de la CNIL pour les prospects).
const purgeOldLeads = () => db.run("DELETE FROM leads WHERE created_at < datetime('now', '-3 years')");

module.exports = { saveLead, markEmailSent, listLeads, setDone, deleteLead, purgeOldLeads };
