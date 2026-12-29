import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
    Check,
    CheckCircle2,
    ChevronDown,
    Copy,
    Download,
    FileText,
    Loader2,
    Lock,
    LogOut,
    Mail,
    ShieldCheck,
    Sparkles,
    Unlock,
} from 'lucide-react';
import {
    fetchPublicKits,
    kitsCheckOrRegister,
    kitsFetchUnlocked,
    kitsLogEvent,
    kitsVerify,
    type KitCompatibleTool,
    type KitFull,
    type KitTeaser,
} from '../services/api';
import ShortEmbed, { extractYouTubeId } from '../components/ShortEmbed';

type LangCode = 'ES' | 'FR' | 'EN';
type AccessStep = 'check' | 'register' | 'verify' | 'unlocked';

const SESSION_KEY = 'iaya_kits_session_token';

const LANG_MAP: Record<LangCode, string> = {
    ES: 'es-ES',
    FR: 'fr-FR',
    EN: 'en-US',
};

const COPY: Record<
    LangCode,
    {
        docTitle: string;
        kicker: string;
        title: string;
        subtitle: string;
        trust1: string;
        trust2: string;
        trust3: string;
        panelTitleCheck: string;
        panelSubCheck: string;
        panelTitleRegister: string;
        panelSubRegister: string;
        panelTitleVerify: string;
        panelSubVerify: string;
        emailLabel: string;
        emailPlaceholder: string;
        firstNameLabel: string;
        lastNameLabel: string;
        phoneLabel: string;
        phoneOptional: string;
        consentPrefix: string;
        consentLink: string;
        consentSuffix: string;
        codeLabel: string;
        btnContinue: string;
        btnSendCode: string;
        btnVerify: string;
        btnResend: string;
        btnChangeEmail: string;
        unlockedBadge: string;
        unlockedSub: string;
        btnLogout: string;
        lockedHint: string;
        includesTitle: string;
        compatTitle: string;
        downloadPdf: string;
        downloadMd: string;
        metaPromptTitle: string;
        metaPromptProTitle: string;
        copyPrompt: string;
        copied: string;
        downloadTxt: string;
        showPrompt: string;
        hidePrompt: string;
        emptyCatalog: string;
        errorGeneric: string;
        errorEmail: string;
        errorName: string;
        errorConsent: string;
        errorCode: string;
        errorRateLimit: string;
        errorExpired: string;
        errorAttempts: string;
        codeSentToast: string;
        spamNote: string;
        allCategories: string;
        autoVerifying: string;
    }
> = {
    ES: {
        docTitle: 'Kits IA gratuitos | IAya',
        kicker: 'Recursos gratuitos · Método IAya',
        title: 'Kits IA listos para usar',
        subtitle:
            'Aquí te ofrecemos kits prácticos y gratuitos — guías PDF y prompts listos para copiar — para aprovechar mejor la IA en tu trabajo diario.',
        trust1: '100 % gratuitos',
        trust2: 'Sin contraseñas',
        trust3: 'Acceso inmediato tras validar tu correo',
        panelTitleCheck: 'Desbloquea todos los kits',
        panelSubCheck:
            'Si es tu primera vez o ya estás registrado, ingresa tu correo para empezar.',
        panelTitleRegister: 'Último paso antes de enviarte tu código',
        panelSubRegister:
            'Solo te pedimos tus datos una vez para confirmar que eres una persona real.',
        panelTitleVerify: 'Revisa tu correo',
        panelSubVerify: 'Ingresa el código de 6 dígitos que enviamos a',
        emailLabel: 'Tu correo electrónico',
        emailPlaceholder: 'tu@correo.com',
        firstNameLabel: 'Nombre',
        lastNameLabel: 'Apellido',
        phoneLabel: 'Teléfono / WhatsApp',
        phoneOptional: 'opcional',
        consentPrefix: 'Acepto que IAya guarde mis datos únicamente para darme acceso a los kits IA (ver ',
        consentLink: 'política de privacidad',
        consentSuffix: ').',
        codeLabel: 'Código de 6 dígitos',
        btnContinue: 'Acceder a los kits',
        btnSendCode: 'Enviar código de verificación',
        btnVerify: 'Verificar y desbloquear',
        btnResend: 'Reenviar código',
        btnChangeEmail: 'Usar otro correo',
        unlockedBadge: 'Acceso verificado',
        unlockedSub: 'Haz clic en cualquier kit para desplegarlo, descargar el PDF o copiar el prompt.',
        btnLogout: 'Cambiar correo',
        lockedHint: 'Valida tu correo arriba para desplegar este kit gratis.',
        includesTitle: 'Qué incluye este kit',
        compatTitle: 'Compatibilidad real',
        downloadPdf: 'Descargar guía PDF',
        downloadMd: 'Descargar .md',
        metaPromptTitle: 'A. Estás empezando con la IA (nivel inicial)',
        metaPromptProTitle: 'B. Ya tienes experiencia con la IA (nivel pro / avanzado)',
        copyPrompt: 'Copiar prompt',
        copied: '¡Copiado!',
        downloadTxt: 'Descargar .txt',
        showPrompt: 'Ver prompt completo',
        hidePrompt: 'Ocultar prompt',
        emptyCatalog: 'Pronto publicaremos nuevos kits. Vuelve muy pronto.',
        errorGeneric: 'Ocurrió un error. Inténtalo de nuevo en unos segundos.',
        errorEmail: 'Ingresa un correo electrónico válido.',
        errorName: 'Nombre y apellido son obligatorios.',
        errorConsent: 'Marca la casilla de consentimiento para continuar.',
        errorCode: 'Código incorrecto o inválido. Revísalo e inténtalo de nuevo.',
        errorRateLimit: 'Espera unos segundos antes de pedir otro código.',
        errorExpired: 'El código venció. Pide uno nuevo.',
        errorAttempts: 'Demasiados intentos. Solicita un nuevo código.',
        codeSentToast: '¡Nuevo código enviado!',
        spamNote: '¿No lo ves? Revisa tu carpeta de spam o promociones. También incluimos un enlace directo.',
        allCategories: 'Todos',
        autoVerifying: 'Validando tu acceso...',
    },
    FR: {
        docTitle: 'Kits IA gratuits | IAya',
        kicker: 'Ressources gratuites · Méthode IAya',
        title: 'Kits IA prêts à l’emploi',
        subtitle:
            'Ici, on te rend service avec des kits pratiques et gratuits — guides PDF et prompts prêts à copier — pour mieux utiliser l’IA au quotidien.',
        trust1: '100 % gratuits',
        trust2: 'Sans mot de passe',
        trust3: 'Accès immédiat après validation email',
        panelTitleCheck: 'Débloque tous les kits',
        panelSubCheck:
            'Première visite ou déjà inscrit ? Entre ton adresse email pour commencer.',
        panelTitleRegister: 'Dernière étape avant l’envoi de ton code',
        panelSubRegister:
            'On te demande tes coordonnées une seule fois pour vérifier que tu es une vraie personne.',
        panelTitleVerify: 'Vérifie ta boîte mail',
        panelSubVerify: 'Entre le code à 6 chiffres envoyé à',
        emailLabel: 'Ton adresse email',
        emailPlaceholder: 'toi@domaine.com',
        firstNameLabel: 'Prénom',
        lastNameLabel: 'Nom',
        phoneLabel: 'Téléphone / WhatsApp',
        phoneOptional: 'optionnel',
        consentPrefix: 'J’accepte que IAya conserve mes coordonnées uniquement pour me donner accès aux kits IA (voir ',
        consentLink: 'politique de confidentialité',
        consentSuffix: ').',
        codeLabel: 'Code à 6 chiffres',
        btnContinue: 'Accéder aux kits',
        btnSendCode: 'Envoyer le code de vérification',
        btnVerify: 'Vérifier et débloquer',
        btnResend: 'Renvoyer le code',
        btnChangeEmail: 'Utiliser un autre email',
        unlockedBadge: 'Accès vérifié',
        unlockedSub: 'Clique sur un kit pour le déplier, télécharger le PDF ou copier le prompt.',
        btnLogout: 'Changer d’email',
        lockedHint: 'Valide ton email ci-dessus pour déplier ce kit gratuitement.',
        includesTitle: 'Ce que contient ce kit',
        compatTitle: 'Compatibilité réelle',
        downloadPdf: 'Télécharger le guide PDF',
        downloadMd: 'Télécharger .md',
        metaPromptTitle: 'A. Tu débutes avec l’IA (niveau initial)',
        metaPromptProTitle: 'B. Tu as déjà de l’expérience (niveau pro / avancé)',
        copyPrompt: 'Copier le prompt',
        copied: 'Copié !',
        downloadTxt: 'Télécharger .txt',
        showPrompt: 'Voir le prompt complet',
        hidePrompt: 'Masquer le prompt',
        emptyCatalog: 'De nouveaux kits arrivent très bientôt.',
        errorGeneric: 'Une erreur est survenue. Réessaie dans quelques secondes.',
        errorEmail: 'Entre une adresse email valide.',
        errorName: 'Prénom et nom sont obligatoires.',
        errorConsent: 'Coche la case de consentement pour continuer.',
        errorCode: 'Code incorrect ou invalide. Vérifie et réessaie.',
        errorRateLimit: 'Patiente quelques secondes avant de redemander un code.',
        errorExpired: 'Le code a expiré. Demandes-en un nouveau.',
        errorAttempts: 'Trop de tentatives. Demande un nouveau code.',
        codeSentToast: 'Nouveau code envoyé !',
        spamNote: 'Rien reçu ? Vérifie tes spams ou promotions. Un lien direct est aussi dans l’email.',
        allCategories: 'Tous',
        autoVerifying: 'Validation de ton accès...',
    },
    EN: {
        docTitle: 'Free AI Kits | IAya',
        kicker: 'Free resources · IAya Method',
        title: 'Ready-to-use AI Kits',
        subtitle:
            'We offer free, practical kits — PDF quick guides and ready-to-copy prompts — to help you get real value from AI in your daily work.',
        trust1: '100% free',
        trust2: 'No passwords',
        trust3: 'Instant unlock after email verification',
        panelTitleCheck: 'Unlock all kits',
        panelSubCheck: 'First time here or coming back? Enter your email to get started.',
        panelTitleRegister: 'One quick step before we send your code',
        panelSubRegister: 'We ask for your details once to confirm you are a real person.',
        panelTitleVerify: 'Check your inbox',
        panelSubVerify: 'Enter the 6-digit code we sent to',
        emailLabel: 'Your email address',
        emailPlaceholder: 'you@domain.com',
        firstNameLabel: 'First name',
        lastNameLabel: 'Last name',
        phoneLabel: 'Phone / WhatsApp',
        phoneOptional: 'optional',
        consentPrefix: 'I agree that IAya stores my details solely to provide access to the AI kits (see ',
        consentLink: 'privacy policy',
        consentSuffix: ').',
        codeLabel: '6-digit code',
        btnContinue: 'Access the kits',
        btnSendCode: 'Send verification code',
        btnVerify: 'Verify & unlock',
        btnResend: 'Resend code',
        btnChangeEmail: 'Use another email',
        unlockedBadge: 'Verified access',
        unlockedSub: 'Click any kit to expand it, download the PDF, or copy the ready-to-use prompt.',
        btnLogout: 'Switch email',
        lockedHint: 'Verify your email above to unlock this free kit.',
        includesTitle: 'What is inside this kit',
        compatTitle: 'Real tool compatibility',
        downloadPdf: 'Download PDF guide',
        downloadMd: 'Download .md',
        metaPromptTitle: 'A. New to AI (beginner level)',
        metaPromptProTitle: 'B. Already experienced with AI (pro / advanced)',
        copyPrompt: 'Copy prompt',
        copied: 'Copied!',
        downloadTxt: 'Download .txt',
        showPrompt: 'View full prompt',
        hidePrompt: 'Hide prompt',
        emptyCatalog: 'New kits are coming soon.',
        errorGeneric: 'Something went wrong. Please try again shortly.',
        errorEmail: 'Please enter a valid email address.',
        errorName: 'First and last name are required.',
        errorConsent: 'Please check the consent box to continue.',
        errorCode: 'Invalid or incorrect code. Please try again.',
        errorRateLimit: 'Please wait a moment before requesting another code.',
        errorExpired: 'Your code expired. Please request a new one.',
        errorAttempts: 'Too many invalid attempts. Request a new code.',
        codeSentToast: 'New code sent!',
        spamNote: 'Cannot find it? Check spam or promotions. A 1-click link is included too.',
        allCategories: 'All',
        autoVerifying: 'Verifying your access...',
    },
};

function pickLocalized(
    item: KitTeaser | KitFull,
    base: 'title' | 'summary' | 'usage_notes' | 'prompt_label',
    lang: LangCode
): string {
    const rec = item as unknown as Record<string, string | undefined>;
    const key = `${base}_${lang.toLowerCase()}`;
    return rec[key] || rec[`${base}_es`] || rec[`${base}_en`] || rec[`${base}_fr`] || '';
}

function pickHighlights(item: KitFull, lang: LangCode): string[] {
    const key = `highlights_${lang.toLowerCase()}` as 'highlights_es' | 'highlights_fr' | 'highlights_en';
    const arr = item[key] || item.highlights_es || item.highlights_en || item.highlights_fr;
    return Array.isArray(arr) ? arr : [];
}

function pickPdfUrl(item: KitFull, lang: LangCode): string | null {
    if (lang === 'FR') return item.pdf_url_fr || item.pdf_url_es || item.pdf_url_en || null;
    if (lang === 'EN') return item.pdf_url_en || item.pdf_url_es || item.pdf_url_fr || null;
    return item.pdf_url_es || item.pdf_url_en || item.pdf_url_fr || null;
}

function pickMdUrl(item: KitFull, lang: LangCode): string | null {
    if (lang === 'FR') return item.md_url_fr || item.md_url_es || item.md_url_en || null;
    if (lang === 'EN') return item.md_url_en || item.md_url_es || item.md_url_fr || null;
    return item.md_url_es || item.md_url_en || item.md_url_fr || null;
}

function pickBasePrompt(item: KitFull, lang: LangCode): string {
    if (lang === 'FR' && item.prompt_text_fr) return item.prompt_text_fr;
    if (lang === 'EN' && item.prompt_text_en) return item.prompt_text_en;
    return item.prompt_text || item.prompt_text_fr || item.prompt_text_en || '';
}

function pickMetaPrompt(item: KitFull, lang: LangCode, pro = false): string {
    const rec = item as unknown as Record<string, string | undefined>;
    const prefix = pro ? 'meta_prompt_pro_' : 'meta_prompt_';
    return rec[`${prefix}${lang.toLowerCase()}`] || rec[`${prefix}es`] || rec[`${prefix}en`] || rec[`${prefix}fr`] || '';
}

function toolNote(tool: KitCompatibleTool, lang: LangCode): string {
    if (lang === 'FR') return tool.note_fr || tool.note_en || tool.note_es || '';
    if (lang === 'EN') return tool.note_en || tool.note_es || tool.note_fr || '';
    return tool.note_es || tool.note_en || tool.note_fr || '';
}

function toolBadgeClass(mode?: string): string {
    if (mode === 'auto') return 'bg-emerald-500/15 text-emerald-300 border-emerald-400/25';
    if (mode === 'script') return 'bg-amber-500/15 text-amber-200 border-amber-400/25';
    return 'bg-indigo-500/15 text-indigo-200 border-indigo-400/25';
}

interface KitsIaPageProps {
    activeLang: string;
}

const KitsIaPage: React.FC<KitsIaPageProps> = ({ activeLang }) => {
    const lang: LangCode = activeLang === 'FR' || activeLang === 'EN' ? activeLang : 'ES';
    const t = COPY[lang];
    const [searchParams, setSearchParams] = useSearchParams();
    const panelRef = useRef<HTMLDivElement | null>(null);

    // Tracking params from Shorts
    const sourceParam = searchParams.get('src') || searchParams.get('kit') || 'kits-ia';
    const utmSource = searchParams.get('utm_source') || '';
    const utmCampaign = searchParams.get('utm_campaign') || '';
    const requestedKitSlug = searchParams.get('kit') || '';

    // Catalog & unlocked state
    const [teasers, setTeasers] = useState<KitTeaser[]>([]);
    const [unlockedKits, setUnlockedKits] = useState<KitFull[]>([]);
    const [accessToken, setAccessToken] = useState<string | null>(null);
    const [step, setStep] = useState<AccessStep>('check');
    const [autoChecking, setAutoChecking] = useState(false);

    // Form fields
    const [email, setEmail] = useState('');
    const [firstName, setFirstName] = useState('');
    const [lastName, setLastName] = useState('');
    const [phone, setPhone] = useState('');
    const [consent, setConsent] = useState(false);
    const [website, setWebsite] = useState(''); // honeypot
    const [code, setCode] = useState('');

    // UI state
    const [busy, setBusy] = useState(false);
    const [errorMsg, setErrorMsg] = useState('');
    const [infoMsg, setInfoMsg] = useState('');
    const [resendCooldown, setResendCooldown] = useState(0);
    const [expandedSlug, setExpandedSlug] = useState<string | null>(null);
    const [promptOpenSlug, setPromptOpenSlug] = useState<string | null>(null);
    const [copiedSlug, setCopiedSlug] = useState<string | null>(null);
    const [playingShortId, setPlayingShortId] = useState<string | null>(null);
    const [activeCategory, setActiveCategory] = useState<string>('all');
    const [highlightPanel, setHighlightPanel] = useState(false);

    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    useEffect(() => {
        const prev = document.title;
        document.title = t.docTitle;
        return () => {
            document.title = prev;
        };
    }, [t.docTitle]);

    // Countdown for resend
    useEffect(() => {
        if (resendCooldown <= 0) return;
        const timer = setTimeout(() => setResendCooldown((c) => Math.max(0, c - 1)), 1000);
        return () => clearTimeout(timer);
    }, [resendCooldown]);

    // Load public teaser catalog
    useEffect(() => {
        let cancelled = false;
        fetchPublicKits().then((items) => {
            if (!cancelled) setTeasers(items);
        });
        return () => {
            cancelled = true;
        };
    }, []);

    // Handle ?verify=<token> OR stored localStorage session
    useEffect(() => {
        const verifyParam = searchParams.get('verify');
        let cancelled = false;

        async function bootstrapAuth() {
            if (verifyParam) {
                setAutoChecking(true);
                setErrorMsg('');
                const res = await kitsVerify({ token: verifyParam });
                if (cancelled) return;
                setAutoChecking(false);

                // Clean token from URL without losing ?kit=...
                const next = new URLSearchParams(searchParams);
                next.delete('verify');
                setSearchParams(next, { replace: true });

                if (res.ok && res.data?.ok && res.data.access_token) {
                    localStorage.setItem(SESSION_KEY, res.data.access_token);
                    setAccessToken(res.data.access_token);
                    setUnlockedKits(Array.isArray(res.data.kits) ? res.data.kits : []);
                    setStep('unlocked');
                    if (requestedKitSlug) setExpandedSlug(requestedKitSlug);
                } else {
                    setErrorMsg(res.data?.error === 'expired_code' ? t.errorExpired : t.errorCode);
                    setStep('check');
                }
                return;
            }

            const saved = localStorage.getItem(SESSION_KEY);
            if (saved) {
                setAutoChecking(true);
                const res = await kitsFetchUnlocked(saved);
                if (cancelled) return;
                setAutoChecking(false);
                if (res.ok && res.data?.ok && Array.isArray(res.data.kits)) {
                    setAccessToken(saved);
                    setUnlockedKits(res.data.kits);
                    setStep('unlocked');
                    if (requestedKitSlug) setExpandedSlug(requestedKitSlug);
                } else {
                    localStorage.removeItem(SESSION_KEY);
                }
            }
        }

        bootstrapAuth();
        return () => {
            cancelled = true;
        };
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    const isUnlocked = step === 'unlocked' && !!accessToken;
    const displayKits: Array<KitTeaser | KitFull> = isUnlocked ? unlockedKits : teasers;

    const categories = useMemo(() => {
        const set = new Set<string>();
        for (const k of displayKits) {
            if (k.category) set.add(k.category);
        }
        return Array.from(set);
    }, [displayKits]);

    const visibleKits = useMemo(() => {
        if (activeCategory === 'all') return displayKits;
        return displayKits.filter((k) => k.category === activeCategory);
    }, [displayKits, activeCategory]);

    function mapServerError(err?: string): string {
        if (err === 'invalid_email') return t.errorEmail;
        if (err === 'missing_name') return t.errorName;
        if (err === 'consent_required') return t.errorConsent;
        if (err === 'rate_limited') return t.errorRateLimit;
        if (err === 'expired_code') return t.errorExpired;
        if (err === 'too_many_attempts') return t.errorAttempts;
        if (err === 'invalid_code') return t.errorCode;
        return t.errorGeneric;
    }

    async function handleCheckEmail(e: React.FormEvent) {
        e.preventDefault();
        setErrorMsg('');
        setInfoMsg('');
        const normalized = email.trim().toLowerCase();
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalized)) {
            setErrorMsg(t.errorEmail);
            return;
        }
        setBusy(true);
        const res = await kitsCheckOrRegister({
            mode: 'check',
            email: normalized,
            language: LANG_MAP[lang],
            website,
            source: sourceParam,
            utm_source: utmSource,
            utm_campaign: utmCampaign,
        });
        setBusy(false);

        if (res.ok && res.data?.ok) {
            setStep('verify');
            setResendCooldown(60);
            setInfoMsg('');
            return;
        }
        if (res.status === 409 && res.data?.error === 'needs_registration') {
            setStep('register');
            return;
        }
        setErrorMsg(mapServerError(res.data?.error));
    }

    async function handleRegister(e: React.FormEvent) {
        e.preventDefault();
        setErrorMsg('');
        setInfoMsg('');
        const normalized = email.trim().toLowerCase();
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalized)) {
            setErrorMsg(t.errorEmail);
            return;
        }
        if (!firstName.trim() || !lastName.trim()) {
            setErrorMsg(t.errorName);
            return;
        }
        if (!consent) {
            setErrorMsg(t.errorConsent);
            return;
        }

        setBusy(true);
        const res = await kitsCheckOrRegister({
            mode: 'register',
            email: normalized,
            first_name: firstName.trim(),
            last_name: lastName.trim(),
            phone: phone.trim(),
            language: LANG_MAP[lang],
            consent_kits: true,
            website,
            source: sourceParam,
            utm_source: utmSource,
            utm_campaign: utmCampaign,
        });
        setBusy(false);

        if (res.ok && res.data?.ok) {
            setStep('verify');
            setResendCooldown(60);
            return;
        }
        setErrorMsg(mapServerError(res.data?.error));
    }

    async function handleVerifyCode(e: React.FormEvent) {
        e.preventDefault();
        setErrorMsg('');
        setInfoMsg('');
        const cleanCode = code.replace(/\D/g, '').slice(0, 6);
        if (cleanCode.length !== 6) {
            setErrorMsg(t.errorCode);
            return;
        }

        setBusy(true);
        const res = await kitsVerify({ email: email.trim().toLowerCase(), code: cleanCode });
        setBusy(false);

        if (res.ok && res.data?.ok && res.data.access_token) {
            localStorage.setItem(SESSION_KEY, res.data.access_token);
            setAccessToken(res.data.access_token);
            setUnlockedKits(Array.isArray(res.data.kits) ? res.data.kits : []);
            setStep('unlocked');
            setCode('');
            if (requestedKitSlug) {
                setExpandedSlug(requestedKitSlug);
            } else if (res.data.kits?.length === 1) {
                setExpandedSlug(res.data.kits[0].slug);
            }
            return;
        }
        setErrorMsg(mapServerError(res.data?.error));
    }

    async function handleResend() {
        if (resendCooldown > 0 || busy) return;
        setErrorMsg('');
        setInfoMsg('');
        setBusy(true);
        const res = await kitsCheckOrRegister({
            mode: 'check',
            email: email.trim().toLowerCase(),
            language: LANG_MAP[lang],
            website,
            source: sourceParam,
        });
        setBusy(false);
        if (res.ok && res.data?.ok) {
            setResendCooldown(60);
            setInfoMsg(t.codeSentToast);
            return;
        }
        setErrorMsg(mapServerError(res.data?.error));
    }

    function handleLogout() {
        localStorage.removeItem(SESSION_KEY);
        setAccessToken(null);
        setUnlockedKits([]);
        setStep('check');
        setExpandedSlug(null);
        setPromptOpenSlug(null);
        setErrorMsg('');
        setInfoMsg('');
    }

    function handleCardToggle(slug: string) {
        if (!isUnlocked) {
            setHighlightPanel(true);
            panelRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
            setTimeout(() => setHighlightPanel(false), 1800);
            return;
        }
        const willOpen = expandedSlug !== slug;
        setExpandedSlug(willOpen ? slug : null);
        if (willOpen && accessToken) {
            kitsLogEvent(accessToken, 'open_kit', slug, sourceParam);
        }
    }

    async function handleCopyText(text: string, slugKey: string, kitSlug: string) {
        if (!text) return;
        try {
            await navigator.clipboard.writeText(text);
        } catch {
            // Fallback for older browsers / restricted webviews
            const ta = document.createElement('textarea');
            ta.value = text;
            ta.style.position = 'fixed';
            ta.style.opacity = '0';
            document.body.appendChild(ta);
            ta.select();
            document.execCommand('copy');
            document.body.removeChild(ta);
        }
        setCopiedSlug(slugKey);
        setTimeout(() => setCopiedSlug((cur) => (cur === slugKey ? null : cur)), 2500);
        if (accessToken) {
            kitsLogEvent(accessToken, 'copy_prompt', kitSlug, sourceParam);
        }
    }

    async function handleCopyPrompt(kit: KitFull, text: string) {
        if (!text) return;
        await handleCopyText(text, kit.slug, kit.slug);
    }

    function handleDownloadTxt(kit: KitFull, text: string) {
        if (!text) return;
        const blob = new Blob([text], { type: 'text/plain;charset=utf-8' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `${kit.slug}-prompt.txt`;
        document.body.appendChild(a);
        a.click();
        a.remove();
        URL.revokeObjectURL(url);
        if (accessToken) {
            kitsLogEvent(accessToken, 'copy_prompt', kit.slug, sourceParam);
        }
    }

    function handlePdfClick(kit: KitFull) {
        if (accessToken) {
            kitsLogEvent(accessToken, 'download_pdf', kit.slug, sourceParam);
        }
    }

    return (
        <div className="min-h-screen bg-iaya-bg relative overflow-x-clip pt-36 sm:pt-40 pb-24">
            {/* Ambient background glow */}
            <div className="pointer-events-none absolute top-20 -left-24 w-80 h-80 rounded-full bg-iaya-orange/10 blur-[120px]" />
            <div className="pointer-events-none absolute top-80 -right-24 w-80 h-80 rounded-full bg-iaya-turquoise/10 blur-[120px]" />

            <div className="relative z-10 max-w-4xl mx-auto px-5 sm:px-8">
                {/* Hero Header */}
                <motion.header
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4 }}
                    className="text-center mb-10"
                >
                    <p className="inline-flex items-center gap-2 text-[11px] sm:text-xs font-outfit font-semibold uppercase tracking-[0.2em] text-iaya-turquoise mb-4">
                        <Sparkles size={14} aria-hidden="true" />
                        <span>{t.kicker}</span>
                    </p>
                    <h1 className="text-4xl sm:text-5xl md:text-6xl font-outfit font-bold tracking-tight text-white mb-4">
                        {t.title}
                    </h1>
                    <p className="text-white/70 font-inter text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
                        {t.subtitle}
                    </p>
                    <div className="mt-6 flex flex-wrap items-center justify-center gap-3 text-xs font-outfit text-white/60">
                        <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/5 border border-white/10">
                            <CheckCircle2 size={14} className="text-emerald-400" aria-hidden="true" />
                            {t.trust1}
                        </span>
                        <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/5 border border-white/10">
                            <ShieldCheck size={14} className="text-iaya-turquoise" aria-hidden="true" />
                            {t.trust2}
                        </span>
                        <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/5 border border-white/10">
                            <Mail size={14} className="text-iaya-orange" aria-hidden="true" />
                            {t.trust3}
                        </span>
                    </div>
                </motion.header>

                {/* Access Gate / Status Panel */}
                <div ref={panelRef} className="mb-12">
                    <motion.div
                        layout
                        className={`rounded-3xl p-6 sm:p-8 border transition-all duration-300 ${
                            isUnlocked
                                ? 'bg-emerald-500/[0.07] border-emerald-400/25'
                                : highlightPanel
                                ? 'bg-iaya-nav border-iaya-orange shadow-2xl shadow-iaya-orange/20'
                                : 'glass-2 border-white/10'
                        }`}
                    >
                        {autoChecking ? (
                            <div className="flex items-center justify-center gap-3 py-4 text-white/70 font-inter text-sm">
                                <Loader2 className="w-5 h-5 animate-spin text-iaya-turquoise" aria-hidden="true" />
                                <span>{t.autoVerifying}</span>
                            </div>
                        ) : isUnlocked ? (
                            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                                <div className="flex items-start gap-3.5">
                                    <div className="w-10 h-10 rounded-xl bg-emerald-500/20 border border-emerald-400/30 flex items-center justify-center shrink-0">
                                        <Unlock className="w-5 h-5 text-emerald-300" aria-hidden="true" />
                                    </div>
                                    <div>
                                        <p className="font-outfit font-bold text-white text-lg leading-tight">
                                            {t.unlockedBadge}
                                        </p>
                                        <p className="font-inter text-sm text-white/70 mt-1">{t.unlockedSub}</p>
                                    </div>
                                </div>
                                <button
                                    type="button"
                                    onClick={handleLogout}
                                    className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/15 text-xs font-outfit font-semibold uppercase tracking-wider text-white/70 hover:text-white transition-colors shrink-0 cursor-pointer"
                                >
                                    <LogOut size={14} aria-hidden="true" />
                                    {t.btnLogout}
                                </button>
                            </div>
                        ) : (
                            <AnimatePresence mode="wait">
                                {step === 'check' && (
                                    <motion.form
                                        key="step-check"
                                        initial={{ opacity: 0, y: 8 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        exit={{ opacity: 0, y: -8 }}
                                        onSubmit={handleCheckEmail}
                                        className="space-y-4"
                                    >
                                        <div>
                                            <h2 className="text-xl sm:text-2xl font-outfit font-bold text-white">
                                                {t.panelTitleCheck}
                                            </h2>
                                            <p className="text-sm font-inter text-white/65 mt-1">{t.panelSubCheck}</p>
                                        </div>
                                        {/* Honeypot */}
                                        <input
                                            type="text"
                                            name="website"
                                            value={website}
                                            onChange={(e) => setWebsite(e.target.value)}
                                            tabIndex={-1}
                                            autoComplete="off"
                                            aria-hidden="true"
                                            className="sr-only"
                                        />
                                        <div className="flex flex-col sm:flex-row gap-3">
                                            <div className="flex-1">
                                                <label htmlFor="kits-email-check" className="sr-only">
                                                    {t.emailLabel}
                                                </label>
                                                <input
                                                    id="kits-email-check"
                                                    type="email"
                                                    required
                                                    value={email}
                                                    onChange={(e) => {
                                                        setEmail(e.target.value);
                                                        if (errorMsg) setErrorMsg('');
                                                    }}
                                                    placeholder={t.emailPlaceholder}
                                                    className="w-full h-14 px-5 rounded-2xl bg-white/5 border border-white/15 focus:border-iaya-turquoise focus:bg-white/10 outline-none text-white placeholder:text-white/35 font-inter transition-colors"
                                                />
                                            </div>
                                            <button
                                                type="submit"
                                                disabled={busy}
                                                className="h-14 px-7 rounded-2xl bg-iaya-orange hover:brightness-110 active:scale-[0.99] text-white font-outfit font-bold text-sm sm:text-base transition-all inline-flex items-center justify-center gap-2 shrink-0 disabled:opacity-60 cursor-pointer"
                                            >
                                                {busy && <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />}
                                                <span>{t.btnContinue}</span>
                                            </button>
                                        </div>
                                        {errorMsg && (
                                            <p role="alert" className="text-sm text-red-300 font-inter">
                                                {errorMsg}
                                            </p>
                                        )}
                                    </motion.form>
                                )}

                                {step === 'register' && (
                                    <motion.form
                                        key="step-register"
                                        initial={{ opacity: 0, y: 8 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        exit={{ opacity: 0, y: -8 }}
                                        onSubmit={handleRegister}
                                        className="space-y-4"
                                    >
                                        <div className="flex flex-wrap items-start justify-between gap-2">
                                            <div>
                                                <h2 className="text-xl sm:text-2xl font-outfit font-bold text-white">
                                                    {t.panelTitleRegister}
                                                </h2>
                                                <p className="text-sm font-inter text-white/65 mt-1">{t.panelSubRegister}</p>
                                            </div>
                                            <button
                                                type="button"
                                                onClick={() => {
                                                    setStep('check');
                                                    setErrorMsg('');
                                                }}
                                                className="text-xs font-outfit text-white/50 hover:text-white underline underline-offset-4 cursor-pointer"
                                            >
                                                {t.btnChangeEmail}
                                            </button>
                                        </div>

                                        <input
                                            type="text"
                                            name="website"
                                            value={website}
                                            onChange={(e) => setWebsite(e.target.value)}
                                            tabIndex={-1}
                                            autoComplete="off"
                                            aria-hidden="true"
                                            className="sr-only"
                                        />

                                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                            <div>
                                                <label htmlFor="kits-first-name" className="block text-[11px] uppercase tracking-wider font-outfit text-white/50 mb-1.5 ml-1">
                                                    {t.firstNameLabel} *
                                                </label>
                                                <input
                                                    id="kits-first-name"
                                                    type="text"
                                                    required
                                                    value={firstName}
                                                    onChange={(e) => setFirstName(e.target.value)}
                                                    className="w-full h-12 px-4 rounded-xl bg-white/5 border border-white/15 focus:border-iaya-turquoise outline-none text-white font-inter"
                                                />
                                            </div>
                                            <div>
                                                <label htmlFor="kits-last-name" className="block text-[11px] uppercase tracking-wider font-outfit text-white/50 mb-1.5 ml-1">
                                                    {t.lastNameLabel} *
                                                </label>
                                                <input
                                                    id="kits-last-name"
                                                    type="text"
                                                    required
                                                    value={lastName}
                                                    onChange={(e) => setLastName(e.target.value)}
                                                    className="w-full h-12 px-4 rounded-xl bg-white/5 border border-white/15 focus:border-iaya-turquoise outline-none text-white font-inter"
                                                />
                                            </div>
                                            <div>
                                                <label htmlFor="kits-email-reg" className="block text-[11px] uppercase tracking-wider font-outfit text-white/50 mb-1.5 ml-1">
                                                    {t.emailLabel} *
                                                </label>
                                                <input
                                                    id="kits-email-reg"
                                                    type="email"
                                                    required
                                                    value={email}
                                                    onChange={(e) => setEmail(e.target.value)}
                                                    className="w-full h-12 px-4 rounded-xl bg-white/5 border border-white/15 focus:border-iaya-turquoise outline-none text-white font-inter"
                                                />
                                            </div>
                                            <div>
                                                <label htmlFor="kits-phone" className="block text-[11px] uppercase tracking-wider font-outfit text-white/50 mb-1.5 ml-1">
                                                    {t.phoneLabel} <span className="text-white/30">({t.phoneOptional})</span>
                                                </label>
                                                <input
                                                    id="kits-phone"
                                                    type="tel"
                                                    value={phone}
                                                    onChange={(e) => setPhone(e.target.value)}
                                                    placeholder="+593 ..."
                                                    className="w-full h-12 px-4 rounded-xl bg-white/5 border border-white/15 focus:border-iaya-turquoise outline-none text-white placeholder:text-white/30 font-inter"
                                                />
                                            </div>
                                        </div>

                                        <label className="flex items-start gap-3 text-xs sm:text-sm text-white/75 font-inter cursor-pointer pt-1">
                                            <input
                                                type="checkbox"
                                                checked={consent}
                                                onChange={(e) => {
                                                    setConsent(e.target.checked);
                                                    if (errorMsg) setErrorMsg('');
                                                }}
                                                className="mt-1 h-4 w-4 rounded accent-iaya-orange shrink-0"
                                            />
                                            <span>
                                                {t.consentPrefix}
                                                <Link
                                                    to="/privacidad"
                                                    className="text-iaya-turquoise underline underline-offset-2 hover:text-white"
                                                >
                                                    {t.consentLink}
                                                </Link>
                                                {t.consentSuffix}
                                            </span>
                                        </label>

                                        <div className="pt-1">
                                            <button
                                                type="submit"
                                                disabled={busy}
                                                className="w-full sm:w-auto h-13 px-8 rounded-2xl bg-iaya-orange hover:brightness-110 active:scale-[0.99] text-white font-outfit font-bold text-sm sm:text-base transition-all inline-flex items-center justify-center gap-2 disabled:opacity-60 cursor-pointer"
                                            >
                                                {busy && <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />}
                                                <span>{t.btnSendCode}</span>
                                            </button>
                                        </div>

                                        {errorMsg && (
                                            <p role="alert" className="text-sm text-red-300 font-inter">
                                                {errorMsg}
                                            </p>
                                        )}
                                    </motion.form>
                                )}

                                {step === 'verify' && (
                                    <motion.form
                                        key="step-verify"
                                        initial={{ opacity: 0, y: 8 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        exit={{ opacity: 0, y: -8 }}
                                        onSubmit={handleVerifyCode}
                                        className="space-y-4"
                                    >
                                        <div>
                                            <h2 className="text-xl sm:text-2xl font-outfit font-bold text-white">
                                                {t.panelTitleVerify}
                                            </h2>
                                            <p className="text-sm font-inter text-white/70 mt-1">
                                                {t.panelSubVerify}{' '}
                                                <span className="text-white font-semibold">{email}</span>
                                            </p>
                                        </div>

                                        <div className="flex flex-col sm:flex-row gap-3">
                                            <div className="flex-1 max-w-xs">
                                                <label htmlFor="kits-code" className="sr-only">
                                                    {t.codeLabel}
                                                </label>
                                                <input
                                                    id="kits-code"
                                                    type="text"
                                                    inputMode="numeric"
                                                    autoComplete="one-time-code"
                                                    maxLength={6}
                                                    value={code}
                                                    onChange={(e) => {
                                                        setCode(e.target.value.replace(/\D/g, '').slice(0, 6));
                                                        if (errorMsg) setErrorMsg('');
                                                    }}
                                                    placeholder="000000"
                                                    className="w-full h-14 px-5 rounded-2xl bg-white/5 border border-white/20 focus:border-iaya-orange outline-none text-white text-center font-mono text-2xl tracking-[0.35em]"
                                                />
                                            </div>
                                            <button
                                                type="submit"
                                                disabled={busy}
                                                className="h-14 px-7 rounded-2xl bg-iaya-orange hover:brightness-110 active:scale-[0.99] text-white font-outfit font-bold text-sm sm:text-base transition-all inline-flex items-center justify-center gap-2 shrink-0 disabled:opacity-60 cursor-pointer"
                                            >
                                                {busy && <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />}
                                                <span>{t.btnVerify}</span>
                                            </button>
                                        </div>

                                        <p className="text-xs text-white/50 font-inter">{t.spamNote}</p>

                                        <div className="flex flex-wrap items-center gap-5 text-xs font-outfit">
                                            <button
                                                type="button"
                                                onClick={handleResend}
                                                disabled={resendCooldown > 0 || busy}
                                                className="text-iaya-turquoise hover:text-white disabled:text-white/30 underline underline-offset-4 cursor-pointer disabled:cursor-not-allowed"
                                            >
                                                {resendCooldown > 0 ? `${t.btnResend} (${resendCooldown}s)` : t.btnResend}
                                            </button>
                                            <button
                                                type="button"
                                                onClick={() => {
                                                    setStep('check');
                                                    setErrorMsg('');
                                                    setInfoMsg('');
                                                    setCode('');
                                                }}
                                                className="text-white/50 hover:text-white underline underline-offset-4 cursor-pointer"
                                            >
                                                {t.btnChangeEmail}
                                            </button>
                                        </div>

                                        {infoMsg && (
                                            <p className="text-sm text-emerald-300 font-inter">{infoMsg}</p>
                                        )}
                                        {errorMsg && (
                                            <p role="alert" className="text-sm text-red-300 font-inter">
                                                {errorMsg}
                                            </p>
                                        )}
                                    </motion.form>
                                )}
                            </AnimatePresence>
                        )}
                    </motion.div>
                </div>

                {/* Category Filter (shown only when >1 category) */}
                {categories.length > 1 && (
                    <div className="flex flex-wrap gap-2 mb-6">
                        <button
                            type="button"
                            onClick={() => setActiveCategory('all')}
                            className={`px-4 py-2 rounded-full text-xs font-outfit font-semibold uppercase tracking-wider border transition-colors cursor-pointer ${
                                activeCategory === 'all'
                                    ? 'bg-white text-iaya-bg border-white'
                                    : 'bg-white/5 text-white/65 border-white/10 hover:text-white'
                            }`}
                        >
                            {t.allCategories}
                        </button>
                        {categories.map((cat) => (
                            <button
                                key={cat}
                                type="button"
                                onClick={() => setActiveCategory(cat)}
                                className={`px-4 py-2 rounded-full text-xs font-outfit font-semibold uppercase tracking-wider border transition-colors cursor-pointer ${
                                    activeCategory === cat
                                        ? 'bg-white text-iaya-bg border-white'
                                        : 'bg-white/5 text-white/65 border-white/10 hover:text-white'
                                }`}
                            >
                                {cat}
                            </button>
                        ))}
                    </div>
                )}

                {/* Kit Accordion List */}
                <section className="space-y-4">
                    {visibleKits.length === 0 ? (
                        <div className="rounded-3xl glass-2 p-10 text-center text-white/60 font-inter">
                            {t.emptyCatalog}
                        </div>
                    ) : (
                        visibleKits.map((kit) => {
                            const fullKit = isUnlocked ? (kit as KitFull) : null;
                            const isOpen = isUnlocked && expandedSlug === kit.slug;
                            const title = pickLocalized(kit, 'title', lang);
                            const summary = pickLocalized(kit, 'summary', lang);
                            const tools = Array.isArray(kit.compatible_tools) ? kit.compatible_tools : [];
                            const ytId = extractYouTubeId(kit.youtube_short_url);
                            const highlights = fullKit ? pickHighlights(fullKit, lang) : [];
                            const usageNote = fullKit ? pickLocalized(fullKit, 'usage_notes', lang) : '';
                            const promptLabel = fullKit ? pickLocalized(fullKit, 'prompt_label', lang) : '';
                            const pdfUrl = fullKit ? pickPdfUrl(fullKit, lang) : null;
                            const mdUrl = fullKit ? pickMdUrl(fullKit, lang) : null;
                            const activePrompt = fullKit ? pickBasePrompt(fullKit, lang) : '';
                            const activeMetaPrompt = fullKit ? pickMetaPrompt(fullKit, lang, false) : '';
                            const activeMetaPromptPro = fullKit ? pickMetaPrompt(fullKit, lang, true) : '';
                            const isHighlighted = requestedKitSlug && requestedKitSlug === kit.slug;

                            return (
                                <motion.article
                                    key={kit.slug}
                                    id={kit.slug}
                                    initial={{ opacity: 0, y: 12 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    className={`rounded-3xl border overflow-hidden transition-colors ${
                                        isOpen || isHighlighted
                                            ? 'bg-iaya-nav/90 border-iaya-turquoise/40'
                                            : 'glass-2 border-white/10 hover:border-white/25'
                                    }`}
                                >
                                    {/* Accordion Header */}
                                    <button
                                        type="button"
                                        onClick={() => handleCardToggle(kit.slug)}
                                        aria-expanded={isOpen}
                                        className="w-full text-left p-5 sm:p-7 flex items-start justify-between gap-4 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-iaya-turquoise"
                                    >
                                        <div className="min-w-0 flex-1">
                                            <div className="flex flex-wrap items-center gap-2 mb-2.5">
                                                {kit.category && (
                                                    <span className="px-2.5 py-0.5 rounded-full text-[10px] font-outfit font-bold uppercase tracking-[0.14em] bg-iaya-orange/20 text-iaya-orange border border-iaya-orange/30">
                                                        {kit.category}
                                                    </span>
                                                )}
                                                <span
                                                    className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-outfit font-semibold uppercase tracking-[0.1em] border ${
                                                        isUnlocked
                                                            ? 'bg-emerald-500/15 text-emerald-300 border-emerald-400/25'
                                                            : 'bg-white/5 text-white/50 border-white/10'
                                                    }`}
                                                >
                                                    {isUnlocked ? (
                                                        <Unlock size={10} aria-hidden="true" />
                                                    ) : (
                                                        <Lock size={10} aria-hidden="true" />
                                                    )}
                                                    {isUnlocked ? t.unlockedBadge : 'Email'}
                                                </span>
                                            </div>

                                            <h3 className="text-xl sm:text-2xl font-outfit font-bold text-white tracking-tight">
                                                {title}
                                            </h3>
                                            <p className="text-sm sm:text-base font-inter text-white/70 mt-2 leading-relaxed">
                                                {summary}
                                            </p>

                                            {tools.length > 0 && (
                                                <div className="mt-4 flex flex-wrap gap-2">
                                                    {tools.map((tool, idx) => (
                                                        <span
                                                            key={`${tool.name}-${idx}`}
                                                            className={`px-2.5 py-1 rounded-full text-[11px] font-outfit font-medium border ${toolBadgeClass(
                                                                tool.mode
                                                            )}`}
                                                        >
                                                            {tool.name}
                                                            {toolNote(tool, lang) ? ` · ${toolNote(tool, lang)}` : ''}
                                                        </span>
                                                    ))}
                                                </div>
                                            )}

                                            {!isUnlocked && (
                                                <p className="mt-3 text-xs font-inter text-iaya-turquoise/90">
                                                    {t.lockedHint}
                                                </p>
                                            )}
                                        </div>

                                        <span
                                            className={`w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center shrink-0 mt-1 transition-transform duration-300 ${
                                                isOpen ? 'rotate-180 text-iaya-turquoise border-iaya-turquoise/40' : 'text-white/60'
                                            }`}
                                        >
                                            {isUnlocked ? (
                                                <ChevronDown size={20} aria-hidden="true" />
                                            ) : (
                                                <Lock size={16} aria-hidden="true" />
                                            )}
                                        </span>
                                    </button>

                                    {/* Accordion Body (unlocked only) */}
                                    <AnimatePresence initial={false}>
                                        {isOpen && fullKit && (
                                            <motion.div
                                                initial={{ height: 0, opacity: 0 }}
                                                animate={{ height: 'auto', opacity: 1 }}
                                                exit={{ height: 0, opacity: 0 }}
                                                transition={{ duration: 0.25 }}
                                                className="overflow-hidden border-t border-white/10"
                                            >
                                                <div className="p-5 sm:p-7 space-y-6 bg-black/20">
                                                    <div className={`grid gap-6 ${ytId ? 'md:grid-cols-[1fr_240px]' : ''}`}>
                                                        <div className="space-y-5">
                                                            {highlights.length > 0 && (
                                                                <div>
                                                                    <h4 className="text-xs font-outfit font-bold uppercase tracking-[0.18em] text-iaya-turquoise mb-3">
                                                                        {t.includesTitle}
                                                                    </h4>
                                                                    <ul className="space-y-2">
                                                                        {highlights.map((h, i) => (
                                                                            <li
                                                                                key={i}
                                                                                className="flex items-start gap-2.5 text-sm font-inter text-white/80"
                                                                            >
                                                                                <Check
                                                                                    size={16}
                                                                                    className="text-emerald-400 shrink-0 mt-0.5"
                                                                                    aria-hidden="true"
                                                                                />
                                                                                <span>{h}</span>
                                                                            </li>
                                                                        ))}
                                                                    </ul>
                                                                </div>
                                                            )}

                                                            {usageNote && (
                                                                <p className="text-xs sm:text-sm font-inter text-amber-100/90 bg-amber-500/10 border border-amber-400/20 rounded-2xl p-4 leading-relaxed">
                                                                    {usageNote}
                                                                </p>
                                                            )}

                                                            {/* Primary Action Buttons */}
                                                            <div className="flex flex-wrap gap-3 pt-1">
                                                                {pdfUrl && (
                                                                    <a
                                                                        href={pdfUrl}
                                                                        target="_blank"
                                                                        rel="noopener noreferrer"
                                                                        onClick={() => handlePdfClick(fullKit)}
                                                                        className="inline-flex items-center justify-center gap-2 min-h-[48px] px-5 py-2.5 rounded-2xl bg-iaya-orange hover:brightness-110 active:scale-[0.99] text-white font-outfit font-bold text-sm transition-all"
                                                                    >
                                                                        <Download size={16} aria-hidden="true" />
                                                                        <span>{t.downloadPdf}</span>
                                                                    </a>
                                                                )}

                                                                {mdUrl && (
                                                                    <a
                                                                        href={mdUrl}
                                                                        target="_blank"
                                                                        rel="noopener noreferrer"
                                                                        onClick={() => handlePdfClick(fullKit)}
                                                                        className="inline-flex items-center justify-center gap-2 min-h-[48px] px-5 py-2.5 rounded-2xl bg-iaya-turquoise/20 hover:bg-iaya-turquoise/30 border border-iaya-turquoise/40 text-iaya-turquoise font-outfit font-bold text-sm transition-all"
                                                                    >
                                                                        <FileText size={16} aria-hidden="true" />
                                                                        <span>{t.downloadMd}</span>
                                                                    </a>
                                                                )}

                                                                {activePrompt && (
                                                                    <>
                                                                        <button
                                                                            type="button"
                                                                            onClick={() => handleCopyPrompt(fullKit, activePrompt)}
                                                                            className="inline-flex items-center justify-center gap-2 min-h-[48px] px-5 py-2.5 rounded-2xl bg-white/10 hover:bg-white/15 border border-white/15 text-white font-outfit font-semibold text-sm transition-all cursor-pointer"
                                                                        >
                                                                            {copiedSlug === fullKit.slug ? (
                                                                                <>
                                                                                    <Check size={16} className="text-emerald-400" aria-hidden="true" />
                                                                                    <span>{t.copied}</span>
                                                                                </>
                                                                            ) : (
                                                                                <>
                                                                                    <Copy size={16} aria-hidden="true" />
                                                                                    <span>{t.copyPrompt}</span>
                                                                                </>
                                                                            )}
                                                                        </button>

                                                                        {!mdUrl && (
                                                                            <button
                                                                                type="button"
                                                                                onClick={() => handleDownloadTxt(fullKit, activePrompt)}
                                                                                className="inline-flex items-center justify-center gap-2 min-h-[48px] px-4 py-2.5 rounded-2xl bg-white/5 hover:bg-white/10 border border-white/10 text-white/80 font-outfit font-medium text-sm transition-all cursor-pointer"
                                                                            >
                                                                                <FileText size={16} aria-hidden="true" />
                                                                                <span>{t.downloadTxt}</span>
                                                                            </button>
                                                                        )}
                                                                    </>
                                                                )}
                                                            </div>
                                                        </div>

                                                        {ytId && (
                                                            <div className="max-w-[240px] mx-auto md:mx-0 w-full">
                                                                <ShortEmbed
                                                                    videoId={ytId}
                                                                    title={title}
                                                                    isPlaying={playingShortId === ytId}
                                                                    onPlay={() => setPlayingShortId(ytId)}
                                                                />
                                                            </div>
                                                        )}
                                                    </div>

                                                    {/* Expandable Ready-to-Use Prompt Viewer */}
                                                    {activePrompt && (
                                                        <div className="rounded-2xl border border-white/10 bg-[#0d1220] overflow-hidden">
                                                            <button
                                                                type="button"
                                                                onClick={() =>
                                                                    setPromptOpenSlug((cur) =>
                                                                        cur === fullKit.slug ? null : fullKit.slug
                                                                    )
                                                                }
                                                                className="w-full px-4 py-3 flex items-center justify-between gap-3 text-left text-xs font-outfit font-semibold text-white/80 hover:text-white cursor-pointer"
                                                            >
                                                                <span>
                                                                    {promptLabel ||
                                                                        (promptOpenSlug === fullKit.slug
                                                                            ? t.hidePrompt
                                                                            : t.showPrompt)}
                                                                </span>
                                                                <span className="text-iaya-turquoise">
                                                                    {promptOpenSlug === fullKit.slug
                                                                        ? t.hidePrompt
                                                                        : t.showPrompt}
                                                                </span>
                                                            </button>
                                                            {(promptOpenSlug === fullKit.slug || activePrompt.length < 800) && (
                                                                <pre className="p-4 pt-2 max-h-96 overflow-auto text-xs leading-relaxed font-mono text-white/80 whitespace-pre-wrap break-words border-t border-white/10">
                                                                    {activePrompt}
                                                                </pre>
                                                            )}
                                                        </div>
                                                    )}

                                                    {/* Optional Secondary Copyable Meta-Prompts (Novice + Pro) */}
                                                    {activeMetaPrompt && (
                                                        <div className="rounded-2xl border border-emerald-400/30 bg-emerald-500/[0.06] p-4 space-y-2.5">
                                                            <div className="flex flex-wrap items-center justify-between gap-2">
                                                                <span className="text-xs font-outfit font-bold uppercase tracking-wider text-emerald-300">
                                                                    {t.metaPromptTitle}
                                                                </span>
                                                                <button
                                                                    type="button"
                                                                    onClick={() =>
                                                                        handleCopyText(
                                                                            activeMetaPrompt,
                                                                            `${fullKit.slug}-meta`,
                                                                            fullKit.slug
                                                                        )
                                                                    }
                                                                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/10 hover:bg-white/20 text-xs font-outfit font-semibold text-white cursor-pointer"
                                                                >
                                                                    {copiedSlug === `${fullKit.slug}-meta` ? (
                                                                        <>
                                                                            <Check size={13} className="text-emerald-400" aria-hidden="true" />
                                                                            <span>{t.copied}</span>
                                                                        </>
                                                                    ) : (
                                                                        <>
                                                                            <Copy size={13} aria-hidden="true" />
                                                                            <span>{t.copyPrompt}</span>
                                                                        </>
                                                                    )}
                                                                </button>
                                                            </div>
                                                            <pre className="max-h-60 overflow-auto rounded-xl bg-[#0d1220] p-3 text-xs leading-relaxed font-mono text-white/80 whitespace-pre-wrap break-words border border-white/10">
                                                                {activeMetaPrompt}
                                                            </pre>
                                                        </div>
                                                    )}

                                                    {activeMetaPromptPro && (
                                                        <div className="rounded-2xl border border-iaya-orange/35 bg-iaya-orange/[0.06] p-4 space-y-2.5">
                                                            <div className="flex flex-wrap items-center justify-between gap-2">
                                                                <span className="text-xs font-outfit font-bold uppercase tracking-wider text-iaya-orange">
                                                                    {t.metaPromptProTitle}
                                                                </span>
                                                                <button
                                                                    type="button"
                                                                    onClick={() =>
                                                                        handleCopyText(
                                                                            activeMetaPromptPro,
                                                                            `${fullKit.slug}-meta-pro`,
                                                                            fullKit.slug
                                                                        )
                                                                    }
                                                                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/10 hover:bg-white/20 text-xs font-outfit font-semibold text-white cursor-pointer"
                                                                >
                                                                    {copiedSlug === `${fullKit.slug}-meta-pro` ? (
                                                                        <>
                                                                            <Check size={13} className="text-emerald-400" aria-hidden="true" />
                                                                            <span>{t.copied}</span>
                                                                        </>
                                                                    ) : (
                                                                        <>
                                                                            <Copy size={13} aria-hidden="true" />
                                                                            <span>{t.copyPrompt}</span>
                                                                        </>
                                                                    )}
                                                                </button>
                                                            </div>
                                                            <pre className="max-h-60 overflow-auto rounded-xl bg-[#0d1220] p-3 text-xs leading-relaxed font-mono text-white/80 whitespace-pre-wrap break-words border border-white/10">
                                                                {activeMetaPromptPro}
                                                            </pre>
                                                        </div>
                                                    )}
                                                </div>
                                            </motion.div>
                                        )}
                                    </AnimatePresence>
                                </motion.article>
                            );
                        })
                    )}
                </section>
            </div>
        </div>
    );
};

export default KitsIaPage;
