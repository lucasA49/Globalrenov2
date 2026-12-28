import { useEffect, useState } from 'react';
import { useAuth } from '../../contexts/AuthAdminContext';

const CHIFFRES = [
  { event: 'visite', label: 'Visites' },
  { event: 'appel', label: 'Clics pour appeler' },
  { event: 'devis', label: 'Demandes de devis' },
  { event: 'formulaire', label: 'Formulaires commencés' },
];

const SOURCES = {
  google: 'Google', bing: 'Bing', ia: 'ChatGPT et autres IA', facebook: 'Facebook', instagram: 'Instagram',
  direct: 'Accès direct', interne: 'Autre page du site', autre: 'Autres sites',
};

function Tableau({ titre, lignes, nom }) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm">
        <thead>
          <tr className="text-left text-gray-500">
            <th className="py-2 font-semibold text-gray-900">{titre}</th>
            <th className="py-2 px-2 font-medium text-right">Visites</th>
            <th className="py-2 px-2 font-medium text-right">Appels</th>
            <th className="py-2 pl-2 font-medium text-right">Devis</th>
          </tr>
        </thead>
        <tbody>
          {lignes.map((l) => (
            <tr key={l.name} className="border-t border-gray-100">
              <td className="py-2 text-gray-700 break-all">{nom(l.name)}</td>
              <td className="py-2 px-2 text-right tabular-nums">{l.visites}</td>
              <td className="py-2 px-2 text-right tabular-nums">{l.appels}</td>
              <td className="py-2 pl-2 text-right tabular-nums">{l.devis}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default function ContactStats() {
  const { authAxios } = useAuth();
  const [days, setDays] = useState(30);
  const [stats, setStats] = useState(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    let current = true;
    authAxios.get('/admin/stats', { params: { days } })
      .then((res) => { if (current) { setStats(res.data); setFailed(false); } })
      .catch(() => { if (current) setFailed(true); });
    return () => { current = false; };
  }, [authAxios, days]);

  return (
    <section className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 mb-8">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="font-semibold text-gray-900">Appels et demandes de devis</h2>
        <select
          aria-label="Période"
          value={days}
          onChange={(e) => setDays(Number(e.target.value))}
          className="border border-gray-300 rounded-lg px-3 py-2 text-sm"
        >
          <option value={7}>7 derniers jours</option>
          <option value={30}>30 derniers jours</option>
          <option value={90}>90 derniers jours</option>
        </select>
      </div>

      {failed && <p role="alert" className="mt-4 text-sm text-red-700">Chiffres indisponibles. Rechargez la page.</p>}

      {stats && (
        <>
          <dl className="mt-6 grid grid-cols-2 lg:grid-cols-4 gap-4">
            {CHIFFRES.map(({ event, label }) => (
              <div key={event} className="bg-gray-50 rounded-xl p-4">
                <dt className="text-sm text-gray-600">{label}</dt>
                <dd className="mt-1 text-3xl font-bold text-gray-900">{stats.current[event] || 0}</dd>
                <dd className="text-xs text-gray-500">{stats.previous[event] || 0} sur la période précédente</dd>
              </div>
            ))}
          </dl>
          {stats.current.echec > 0 && (
            <p role="alert" className="mt-4 text-sm font-medium text-red-700">
              Envois du formulaire en échec : {stats.current.echec}. À vérifier si cela se répète.
            </p>
          )}
          {stats.sources.length > 0 && (
            <div className="mt-6 grid lg:grid-cols-2 gap-8">
              <Tableau titre="D'où viennent les visiteurs" lignes={stats.sources} nom={(n) => SOURCES[n] || n} />
              <Tableau titre="Page" lignes={stats.pages} nom={(n) => (n === '/' ? 'Accueil' : n === 'autre' ? 'Autre page' : n)} />
            </div>
          )}
          <p className="mt-6 text-xs text-gray-500">
            {stats.since ? `Compté depuis le ${new Date(stats.since).toLocaleDateString('fr-FR')}. ` : 'Aucune visite comptée pour le moment. '}
            Un clic pour appeler ne veut pas toujours dire que l'appel a abouti.
          </p>
        </>
      )}
    </section>
  );
}
