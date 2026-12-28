import { useEffect, useRef, useState } from 'react';
import { Check, CircleCheck, Clock, CloudRain, Home, Layers, MessageSquare, PaintRoller, Phone, Send, ShieldCheck, Thermometer } from 'lucide-react';
import { BUSINESS, HOURS } from '../lib/business';
import { getPreviousPage, track } from '../lib/stats';

// `sujet` est le texte reçu dans l'email. `page` : présélection quand on vient de cette page.
const PROJETS = [
  { sujet: 'Devis – Isolation extérieure', label: 'Isolation extérieure', icon: Thermometer, page: '/isolation-thermique-exterieure' },
  { sujet: 'Devis – Façade', label: 'Façade', icon: Home, page: '/ravalement-facade' },
  { sujet: 'Devis – Toiture', label: 'Toiture', icon: CloudRain, page: '/couverture-toiture' },
  { sujet: 'Devis – Peinture', label: 'Peinture', icon: PaintRoller, page: '/peinture-interieure-exterieure' },
  { sujet: 'Devis – Plusieurs travaux', label: 'Plusieurs travaux', icon: Layers },
  { sujet: 'Autre demande', label: 'Autre demande', icon: MessageSquare },
];

const ETAPES = [
  { titre: 'On vous rappelle', texte: 'Sous 24h les jours ouvrés, pour comprendre votre projet.' },
  { titre: 'On vient voir sur place', texte: 'Visite gratuite, sans engagement.' },
  { titre: 'Vous recevez un devis détaillé', texte: 'Clair et chiffré, avec les aides possibles.' },
];

const VIDE = { nom: '', email: '', telephone: '', ville: '', sujet: '', message: '' };

const labelClass = 'block text-sm font-medium text-gray-700 mb-2';
const inputClass = 'w-full px-4 py-3 rounded-lg bg-gray-50 border border-gray-300 text-gray-900 placeholder-gray-500 transition focus:bg-white focus:border-[#1F7A5A] focus:ring-2 focus:ring-[#1F7A5A]/20 outline-none';

const Etapes = () => (
  <ol className="space-y-5">
    {ETAPES.map(({ titre, texte }, i) => (
      <li key={titre} className="flex gap-4">
        <span className="shrink-0 w-8 h-8 rounded-full bg-[#4A7326] text-white font-bold flex items-center justify-center">{i + 1}</span>
        <div>
          <p className="font-bold text-gray-900">{titre}</p>
          <p className="text-sm text-gray-600">{texte}</p>
        </div>
      </li>
    ))}
  </ol>
);

const messageComplet = ({ ville, telephone, email, message }) => [
  ville && `Ville du chantier : ${ville}`,
  !email && `Pas d'email donné : rappeler au ${telephone}`,
  message.trim() || 'Pas de message.',
].filter(Boolean).join('\n\n');

const postJson = async (url, body = {}) => {
  const res = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
    signal: AbortSignal.timeout(8000),
  });
  if (!res.ok) throw new Error(`${url} répond ${res.status}`);
  return res.status === 204 ? null : res.json();
};

// Si l'envoi échoue, le visiteur peut envoyer la même demande depuis sa messagerie.
const mailtoSecours = (d) => {
  const corps = [`Nom : ${d.nom}`, d.telephone && `Téléphone : ${d.telephone}`, messageComplet(d)].filter(Boolean).join('\n');
  return `mailto:${BUSINESS.email}?subject=${encodeURIComponent(d.sujet)}&body=${encodeURIComponent(corps)}`;
};

export default function ContactForm() {
  const [formData, setFormData] = useState(() => ({
    ...VIDE,
    sujet: PROJETS.find((p) => p.page && p.page === getPreviousPage())?.sujet || '',
  }));
  const [status, setStatus] = useState('idle'); // 'idle' | 'sending' | 'success' | 'saved' (enregistrée, email en panne) | 'error'
  const finished = status === 'success' || status === 'saved';
  const started = useRef(false);
  const successRef = useRef(null);

  // Sur mobile, la confirmation serait hors de l'écran : on y amène le visiteur.
  useEffect(() => {
    if (!finished) return;
    successRef.current.focus({ preventScroll: true });
    successRef.current.scrollIntoView({ block: 'center' });
  }, [finished]);

  const handleChange = (e) => {
    if (!started.current) {
      started.current = true;
      track('formulaire');
    }
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('sending');

    // Les clés doivent correspondre aux {{variables}} du modèle EmailJS.
    const templateParams = {
      full_name: formData.nom,
      // Sans email du client, on met le nôtre : l'adresse de réponse reste valide.
      email: formData.email || BUSINESS.email,
      phone_number: formData.telephone || 'Non donné',
      subject: formData.sujet,
      message_content: messageComplet(formData),
    };

    // 1. Enregistrée sur notre serveur, pour ne jamais perdre une demande.
    let leadId = null;
    try {
      leadId = (await postJson('/api/leads', formData)).id;
    } catch (err) {
      console.error('Enregistrement de la demande impossible', err);
    }

    // 2. Envoyée par email (EmailJS, chargé seulement à ce moment).
    let emailSent = false;
    try {
      const { default: emailjs } = await import('@emailjs/browser');
      await emailjs.send('service_9kofzwn', 'template_t2h9wro', templateParams, '2-rIsdkp_jIJdCDjy');
      emailSent = true;
      if (leadId) postJson(`/api/leads/${leadId}/email`).catch(() => {});
    } catch (err) {
      console.error('Envoi du formulaire impossible', err);
      track('echec');
    }

    if (leadId || emailSent) track(formData.sujet.startsWith('Devis') ? 'devis' : 'message');
    if (emailSent) setStatus('success');
    else setStatus(leadId ? 'saved' : 'error');
  };

  const sending = status === 'sending';
  const autreDemande = formData.sujet === 'Autre demande';

  return (
    <section className="pt-28 pb-16 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-8 md:mb-12">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900">Demandez votre devis gratuit</h1>
          <p className="mt-4 text-lg text-gray-600">Sans engagement. Réponse sous 24h les jours ouvrés.</p>
          <a
            href={`tel:${BUSINESS.telephone}`}
            className="lg:hidden inline-flex items-center gap-2 mt-5 px-6 py-3 rounded-md border-2 border-[#4A7326] text-[#4A7326] font-bold hover:bg-[#4A7326] hover:text-white transition"
          >
            <Phone className="w-5 h-5" aria-hidden="true" /> Plus rapide ? {BUSINESS.telephoneDisplay}
          </a>
        </div>

        <div className="grid lg:grid-cols-[1fr_340px] gap-8 items-start">
          <div className="bg-white rounded-2xl shadow-xl border border-gray-100 p-5 md:p-10">
            {finished ? (
              <div ref={successRef} tabIndex={-1} role="status" className="outline-none">
                <CircleCheck className="w-14 h-14 text-[#1F7A5A]" aria-hidden="true" />
                <h2 className="mt-4 text-2xl font-bold text-gray-900">{status === 'success' ? 'Votre demande est bien envoyée' : 'Votre demande est bien enregistrée'}</h2>
                <p className="mt-2 mb-8 text-gray-600">
                  Merci {formData.nom}. {status === 'success' ? 'Une urgence ? Appelez-nous au' : 'Pour une réponse plus rapide, appelez-nous au'}{' '}
                  <a href={`tel:${BUSINESS.telephone}`} className="font-bold text-[#4A7326] underline">{BUSINESS.telephoneDisplay}</a>.
                </p>
                {!autreDemande && <Etapes />}
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <fieldset>
                  <legend className="text-lg font-bold text-gray-900 mb-3">Quels travaux ? *</legend>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                    {PROJETS.map(({ sujet, label, icon: Icon }) => (
                      <label
                        key={sujet}
                        className="relative flex items-center gap-2 min-h-14 px-3 py-2 rounded-lg border-2 border-gray-200 text-sm font-semibold text-gray-800 cursor-pointer transition hover:border-[#1F7A5A] has-checked:border-[#1F7A5A] has-checked:bg-[#1F7A5A]/10 has-focus-visible:ring-4 has-focus-visible:ring-[#1F7A5A]/30"
                      >
                        <input
                          type="radio"
                          name="sujet"
                          value={sujet}
                          required
                          checked={formData.sujet === sujet}
                          onChange={handleChange}
                          className="sr-only"
                        />
                        <Icon className="w-5 h-5 shrink-0 text-[#1F7A5A]" aria-hidden="true" />
                        {label}
                      </label>
                    ))}
                  </div>
                </fieldset>

                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="nom" className={labelClass}>Votre nom *</label>
                    <input type="text" id="nom" name="nom" autoComplete="name" required value={formData.nom} onChange={handleChange} className={inputClass} />
                  </div>
                  <div>
                    <label htmlFor="ville" className={labelClass}>Ville du chantier</label>
                    <input type="text" id="ville" name="ville" autoComplete="address-level2" value={formData.ville} onChange={handleChange} className={inputClass} />
                  </div>
                </div>

                <fieldset>
                  <legend className="text-sm text-gray-600 mb-3">Pour vous répondre, un téléphone <strong>ou</strong> un email suffit *</legend>
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="telephone" className={labelClass}>Téléphone</label>
                      <input
                        type="tel"
                        id="telephone"
                        name="telephone"
                        autoComplete="tel"
                        pattern="[+0-9 .\(\)\-]{10,20}"
                        title="Numéro à 10 chiffres, par exemple 06 12 34 56 78"
                        required={!formData.email}
                        value={formData.telephone}
                        onChange={handleChange}
                        className={inputClass}
                      />
                    </div>
                    <div>
                      <label htmlFor="email" className={labelClass}>Email</label>
                      <input type="email" id="email" name="email" autoComplete="email" required={!formData.telephone} value={formData.email} onChange={handleChange} className={inputClass} />
                    </div>
                  </div>
                </fieldset>

                <div>
                  <label htmlFor="message" className={labelClass}>
                    {autreDemande ? 'Votre message *' : 'Quelques mots sur votre projet (facultatif)'}
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows="3"
                    required={autreDemande}
                    value={formData.message}
                    onChange={handleChange}
                    placeholder={autreDemande ? '' : 'Surface, état actuel, date souhaitée…'}
                    className={`${inputClass} resize-y min-h-[96px]`}
                  />
                </div>

                {status === 'error' && (
                  <div role="alert" className="p-4 bg-red-50 border-l-4 border-red-500 text-red-800 rounded-r-lg">
                    <p className="font-medium">Votre demande n'est pas partie.</p>
                    <p className="text-sm mt-1">
                      Réessayez, <a href={mailtoSecours(formData)} className="font-bold underline">envoyez-la par email</a> ou appelez-nous au{' '}
                      <a href={`tel:${BUSINESS.telephone}`} className="font-bold underline">{BUSINESS.telephoneDisplay}</a>.
                    </p>
                  </div>
                )}

                <div>
                  <button
                    type="submit"
                    disabled={sending}
                    className="w-full flex items-center justify-center gap-2 px-8 py-4 font-bold text-white rounded-lg shadow-lg transition bg-[#1F7A5A] hover:bg-[#166A4C] focus-visible:ring-4 focus-visible:ring-[#1F7A5A]/30 disabled:bg-gray-500 disabled:cursor-not-allowed"
                  >
                    {sending ? 'Envoi en cours…' : (
                      <>{autreDemande ? 'Envoyer mon message' : 'Demander mon devis gratuit'} <Send className="w-5 h-5" aria-hidden="true" /></>
                    )}
                  </button>
                  <p className="text-xs text-gray-600 mt-3 text-center">
                    Vos informations servent uniquement à traiter votre demande.
                  </p>
                </div>
              </form>
            )}
          </div>

          <aside className="space-y-6">
            {!finished && (
              <div className="bg-gray-50 rounded-2xl border border-gray-100 p-6">
                <h2 className="text-lg font-bold text-gray-900 mb-5">Et ensuite ?</h2>
                <Etapes />
              </div>
            )}
            <div className="bg-gray-50 rounded-2xl border border-gray-100 p-6 space-y-3 text-gray-700">
              <p className="flex gap-3"><ShieldCheck className="w-5 h-5 shrink-0 mt-0.5 text-[#4A7326]" aria-hidden="true" /> Garantie décennale</p>
              <p className="flex gap-3"><Check className="w-5 h-5 shrink-0 mt-0.5 text-[#4A7326]" aria-hidden="true" /> Devis gratuit et sans engagement</p>
              <p className="flex gap-3"><Clock className="w-5 h-5 shrink-0 mt-0.5 text-[#4A7326]" aria-hidden="true" /> {HOURS.text}</p>
              <a href={`tel:${BUSINESS.telephone}`} className="hidden lg:flex items-center justify-center gap-2 mt-5 px-4 py-3 rounded-md bg-[#4A7326] text-white font-bold hover:bg-[#3f621f] transition">
                <Phone className="w-5 h-5" aria-hidden="true" /> {BUSINESS.telephoneDisplay}
              </a>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
