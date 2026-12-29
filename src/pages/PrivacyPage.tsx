import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ShieldCheck } from 'lucide-react';
import { CONTACT_EMAIL } from '../config/social';

type LangCode = 'ES' | 'FR' | 'EN';

interface PrivacyPageProps {
    activeLang: string;
}

const CONTENT: Record<
    LangCode,
    {
        docTitle: string;
        back: string;
        title: string;
        updated: string;
        sections: Array<{ heading: string; body: string }>;
    }
> = {
    ES: {
        docTitle: 'Política de privacidad | IAya',
        back: 'Volver a Kits IA',
        title: 'Política de privacidad',
        updated: 'Última actualización: diciembre 2026',
        sections: [
            {
                heading: '1. Responsable del tratamiento',
                body: `IAya Agency (Cuenca, Ecuador) gestiona los datos recogidos en iaya.cloud conforme a la Ley Orgánica de Protección de Datos Personales (LOPDP) de Ecuador y a los principios del RGPD europeo.`,
            },
            {
                heading: '2. Qué datos recogemos en /kits-ia',
                body: 'Recogemos tu correo electrónico, nombre, apellido y — de forma opcional — tu teléfono/WhatsApp, junto con la fecha de tu consentimiento y el idioma preferido. No almacenamos contraseñas.',
            },
            {
                heading: '3. Para qué los usamos',
                body: 'Exclusivamente para verificar que tu correo es real, enviarte el código o enlace de acceso a los kits gratuitos de IAya y registrar estadísticas agregadas de qué kits son más útiles. No vendemos ni cedemos tus datos a terceros.',
            },
            {
                heading: '4. Almacenamiento local',
                body: 'Tras verificar tu correo, guardamos un identificador de sesión aleatorio en el almacenamiento local de tu navegador para que no tengas que repetir el proceso en el mismo dispositivo. Puedes borrarlo en cualquier momento pulsando «Cambiar correo».',
            },
            {
                heading: '5. Tus derechos (acceso y eliminación)',
                body: `Puedes solicitar acceder, rectificar o eliminar tus datos en cualquier momento escribiendo a ${CONTACT_EMAIL}.`,
            },
        ],
    },
    FR: {
        docTitle: 'Politique de confidentialité | IAya',
        back: 'Retour aux Kits IA',
        title: 'Politique de confidentialité',
        updated: 'Dernière mise à jour : décembre 2026',
        sections: [
            {
                heading: '1. Responsable du traitement',
                body: 'IAya Agency (Cuenca, Équateur) traite les données collectées sur iaya.cloud dans le respect de la LOPDP équatorienne et des principes du RGPD européen.',
            },
            {
                heading: '2. Données collectées sur /kits-ia',
                body: 'Nous collectons ton adresse email, prénom, nom et — de façon optionnelle — ton numéro de téléphone/WhatsApp, ainsi que la date de ton consentement et la langue choisie. Aucun mot de passe n’est stocké.',
            },
            {
                heading: '3. Finalité',
                body: 'Uniquement pour vérifier la validité de ton email, t’envoyer ton code/lien d’accès aux kits IA gratuits et mesurer de façon interne quels kits sont les plus utiles. Nous ne vendons ni ne cédons jamais tes données.',
            },
            {
                heading: '4. Stockage local',
                body: 'Après vérification, un jeton de session aléatoire est conservé dans le navigateur (localStorage) pour éviter de ressaisir ton email sur le même appareil. Le bouton « Changer d’email » le supprime immédiatement.',
            },
            {
                heading: '5. Tes droits',
                body: `Tu peux demander l’accès, la modification ou la suppression complète de tes données à tout moment en écrivant à ${CONTACT_EMAIL}.`,
            },
        ],
    },
    EN: {
        docTitle: 'Privacy Policy | IAya',
        back: 'Back to AI Kits',
        title: 'Privacy Policy',
        updated: 'Last updated: December 2026',
        sections: [
            {
                heading: '1. Data controller',
                body: 'IAya Agency (Cuenca, Ecuador) handles data collected on iaya.cloud in accordance with Ecuador’s LOPDP and European GDPR principles.',
            },
            {
                heading: '2. Data collected on /kits-ia',
                body: 'We collect your email address, first name, last name, and optionally your phone/WhatsApp number, plus consent date and language preference. No passwords are stored.',
            },
            {
                heading: '3. Purpose',
                body: 'Solely to verify your email address, deliver your access code/link to free IAya kits, and understand which kits are most helpful. We never sell or share your personal data.',
            },
            {
                heading: '4. Local storage',
                body: 'Once verified, a random session token is stored in your browser (localStorage) so you remain unlocked on the same device. Clicking "Switch email" clears it instantly.',
            },
            {
                heading: '5. Your rights',
                body: `You may request access, correction, or deletion of your data at any time by emailing ${CONTACT_EMAIL}.`,
            },
        ],
    },
};

const PrivacyPage: React.FC<PrivacyPageProps> = ({ activeLang }) => {
    const lang: LangCode = activeLang === 'FR' || activeLang === 'EN' ? activeLang : 'ES';
    const c = CONTENT[lang];

    useEffect(() => {
        window.scrollTo(0, 0);
        const prev = document.title;
        document.title = c.docTitle;
        return () => {
            document.title = prev;
        };
    }, [c.docTitle]);

    return (
        <div className="min-h-screen bg-iaya-bg pt-36 sm:pt-40 pb-24">
            <div className="max-w-3xl mx-auto px-5 sm:px-8">
                <Link
                    to="/kits-ia"
                    className="inline-flex items-center gap-2 text-xs font-outfit font-semibold uppercase tracking-wider text-iaya-turquoise hover:text-white mb-6"
                >
                    <ArrowLeft size={14} aria-hidden="true" />
                    {c.back}
                </Link>

                <div className="glass-2 rounded-3xl p-6 sm:p-10 border border-white/10 space-y-7">
                    <header className="border-b border-white/10 pb-5">
                        <div className="flex items-center gap-2.5 text-iaya-orange mb-2">
                            <ShieldCheck size={20} aria-hidden="true" />
                            <span className="text-xs font-outfit font-bold uppercase tracking-[0.18em]">IAya</span>
                        </div>
                        <h1 className="text-3xl sm:text-4xl font-outfit font-bold text-white">{c.title}</h1>
                        <p className="text-xs font-inter text-white/45 mt-2">{c.updated}</p>
                    </header>

                    <div className="space-y-6">
                        {c.sections.map((s) => (
                            <section key={s.heading} className="space-y-2">
                                <h2 className="text-lg font-outfit font-bold text-white">{s.heading}</h2>
                                <p className="text-sm sm:text-base font-inter text-white/75 leading-relaxed">{s.body}</p>
                            </section>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default PrivacyPage;
