import { useEffect, useState } from 'react';
import { useAuth } from '../../contexts/AuthAdminContext';

// Dates SQLite en UTC, sans fuseau : on l'ajoute avant de convertir à l'heure locale.
const formatDate = (d) =>
  new Date(`${d.replace(' ', 'T')}Z`).toLocaleString('fr-FR', { dateStyle: 'short', timeStyle: 'short' });

export default function Demandes() {
  const { authAxios } = useAuth();
  const [leads, setLeads] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    authAxios.get('/admin/leads')
      .then((res) => setLeads(res.data))
      .catch(() => setError('Demandes indisponibles. Rechargez la page.'));
  }, [authAxios]);

  const toggle = async (lead) => {
    try {
      await authAxios.put(`/admin/leads/${lead.id}`, { done: !lead.done });
      setLeads((all) => all.map((l) => (l.id === lead.id ? { ...l, done: !lead.done } : l)));
      setError('');
    } catch {
      setError("La modification n'a pas été enregistrée. Réessayez.");
    }
  };

  const remove = async (lead) => {
    if (!window.confirm(`Supprimer définitivement la demande de ${lead.nom} ?`)) return;
    try {
      await authAxios.delete(`/admin/leads/${lead.id}`);
      setLeads((all) => all.filter((l) => l.id !== lead.id));
      setError('');
    } catch {
      setError("La demande n'a pas été supprimée. Réessayez.");
    }
  };

  const waiting = leads?.filter((l) => !l.done).length;

  return (
    <section className="bg-white rounded-xl shadow-sm border border-gray-100 mb-8">
      <h2 className="px-6 py-4 border-b border-gray-100 font-semibold text-gray-900">
        Demandes reçues {waiting > 0 && <span className="ml-2 px-2 py-0.5 rounded-full text-xs bg-orange-100 text-orange-800">{waiting} à traiter</span>}
      </h2>
      {error && <p role="alert" className="px-6 py-4 text-sm text-red-700">{error}</p>}
      {leads?.length === 0 && <p className="px-6 py-8 text-sm text-gray-500">Aucune demande pour le moment.</p>}
      <ul className="divide-y divide-gray-100 max-h-[32rem] overflow-y-auto">
        {leads?.map((l) => (
          <li key={l.id} className={`px-6 py-4 flex flex-col sm:flex-row sm:justify-between gap-4 ${l.done ? 'opacity-60' : ''}`}>
            <div className="min-w-0 text-sm text-gray-700">
              <p className="font-semibold text-gray-900 break-words">{l.nom}{l.ville && `, ${l.ville}`}</p>
              <p className="text-gray-500">{l.sujet} · {formatDate(l.created_at)}</p>
              <p className="mt-1 flex flex-wrap gap-x-4">
                {l.telephone && <a href={`tel:${l.telephone.replace(/[^+\d]/g, '')}`} className="font-bold text-[#4A7326] underline">{l.telephone}</a>}
                {l.email && <a href={`mailto:${l.email}`} className="font-bold text-[#4A7326] underline break-all">{l.email}</a>}
              </p>
              {l.message && <p className="mt-2 whitespace-pre-wrap break-words">{l.message}</p>}
              {!l.email_sent && <p className="mt-2 font-medium text-red-700">Email non reçu : cette demande n'est visible qu'ici.</p>}
            </div>
            <div className="flex sm:flex-col gap-2 shrink-0">
              <button type="button" onClick={() => toggle(l)} className="px-3 py-2 rounded-lg border border-gray-300 text-sm font-medium hover:bg-gray-50 cursor-pointer">
                {l.done ? 'Remettre à traiter' : 'Marquer traitée'}
              </button>
              <button type="button" onClick={() => remove(l)} className="px-3 py-2 rounded-lg text-sm text-red-700 hover:bg-red-50 cursor-pointer">
                Supprimer
              </button>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
