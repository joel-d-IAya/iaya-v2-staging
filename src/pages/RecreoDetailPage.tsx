import { useEffect, useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
    fetchRecreo,
    fetchRecreoBySlug,
    getAssetUrl,
    getRecreoInfographic,
    getRecreoPath,
    getRecreoSummary,
    getRecreoTitle,
    type RecreoItem,
} from '../services/api';
import {
    Play,
    Download,
    Headphones,
    ArrowLeft,
    ArrowRight,
    Share2,
    Check,
    Maximize2,
    X,
    MessageCircle,
} from 'lucide-react';
import QuizRecreo from '../components/QuizRecreo';
import NotFoundPage from './NotFoundPage';

const TEXTS = {
    ES: {
        backToHub: 'Volver a Espacio Recreo',
        podcastTitle: 'Podcast inmersivo',
        podcastDesc: 'Escucha esta cápsula en tu idioma o descárgala para escucharla cuando quieras.',
        downloadAudio: 'Descargar audio',
        infographicTitle: 'Infografía de la cápsula',
        zoomHint: 'Toca la imagen para ampliar',
        downloadImg: 'Descargar',
        share: 'Compartir',
        copied: 'Enlace copiado',
        shareWhatsapp: 'WhatsApp',
        formats: { vert: 'Vertical', hor: 'Horizontal', square: 'Cuadrada' },
        visualFallback: 'Contenido visual',
        quote: '«El futuro no es algo que sucede, es algo que diseñamos. Cada cápsula del Espacio Recreo es una pausa práctica para entender la IA con criterio.»',
        credit: 'Espacio Recreo · IAya Agency',
    },
    FR: {
        backToHub: 'Retour au Récréo',
        podcastTitle: 'Podcast immersif',
        podcastDesc: 'Écoute cette capsule dans ta langue ou télécharge l’audio pour plus tard.',
        downloadAudio: 'Télécharger l’audio',
        infographicTitle: 'Infographie de la capsule',
        zoomHint: 'Clique sur l’image pour agrandir',
        downloadImg: 'Télécharger',
        share: 'Partager',
        copied: 'Lien copié',
        shareWhatsapp: 'WhatsApp',
        formats: { vert: 'Portrait', hor: 'Paysage', square: 'Carré' },
        visualFallback: 'Contenu visuel',
        quote: '« Chaque capsule du Récréo est une pause concrète pour comprendre l’IA et les sciences avec esprit critique. »',
        credit: 'Espace Récréo · IAya Agency',
    },
    EN: {
        backToHub: 'Back to Recreo Space',
        podcastTitle: 'Immersive Podcast',
        podcastDesc: 'Listen to this episode in your language or download the audio for later.',
        downloadAudio: 'Download audio',
        infographicTitle: 'Episode Infographic',
        zoomHint: 'Click image to zoom',
        downloadImg: 'Download',
        share: 'Share',
        copied: 'Link copied',
        shareWhatsapp: 'WhatsApp',
        formats: { vert: 'Portrait', hor: 'Landscape', square: 'Square' },
        visualFallback: 'Visual Content',
        quote: '“Each Recreo episode is a practical break to understand AI and science with a critical eye.”',
        credit: 'Recreo Space · IAya Agency',
    },
} as const;

function setMetaTag(attr: 'name' | 'property', key: string, value: string) {
    if (!value) return;
    let el = document.querySelector(`meta[${attr}="${key}"]`) as HTMLMetaElement | null;
    if (!el) {
        el = document.createElement('meta');
        el.setAttribute(attr, key);
        document.head.appendChild(el);
    }
    el.setAttribute('content', value);
}

export default function RecreoDetailPage({ activeLang }: { activeLang: string }) {
    const { slug } = useParams<{ slug: string }>();
    const [allItems, setAllItems] = useState<RecreoItem[]>([]);
    const [item, setItem] = useState<RecreoItem | null>(null);
    const [loading, setLoading] = useState(true);
    const [playingPodcast, setPlayingPodcast] = useState<string | null>(null);
    const [copied, setCopied] = useState(false);
    const [selectedFormat, setSelectedFormat] = useState<'vert' | 'hor' | 'square'>('vert');
    const [lightboxUrl, setLightboxUrl] = useState<string | null>(null);

    const langKey = (['ES', 'FR', 'EN'].includes(activeLang.toUpperCase())
        ? activeLang.toUpperCase()
        : 'ES') as 'ES' | 'FR' | 'EN';
    const t = TEXTS[langKey];

    useEffect(() => {
        let cancelled = false;
        setLoading(true);
        setPlayingPodcast(null);
        setLightboxUrl(null);
        window.scrollTo({ top: 0, behavior: 'smooth' });

        Promise.all([fetchRecreo(), slug ? fetchRecreoBySlug(slug) : Promise.resolve(null)]).then(
            ([list, direct]) => {
                if (cancelled) return;
                setAllItems(list);
                const resolved =
                    direct ||
                    list.find((it) => it.slug === slug || String(it.id) === slug) ||
                    null;
                setItem(resolved);
                setLoading(false);
            }
        );

        return () => {
            cancelled = true;
        };
    }, [slug]);

    const title = getRecreoTitle(item, langKey);
    const summary = getRecreoSummary(item, langKey);

    const currentIndex = useMemo(() => {
        if (!item) return -1;
        return allItems.findIndex((it) => String(it.id) === String(item.id));
    }, [allItems, item]);

    const prevItem = currentIndex > 0 ? allItems[currentIndex - 1] : null;
    const nextItem = currentIndex >= 0 && currentIndex < allItems.length - 1 ? allItems[currentIndex + 1] : null;

    // Mise à jour dynamique du titre et des balises Open Graph
    useEffect(() => {
        if (!item || !title) return;
        const prevTitle = document.title;
        const ogImageId = getRecreoInfographic(item, langKey, 'hor') || getRecreoInfographic(item, langKey, 'square');
        const canonicalUrl = `${window.location.origin}${getRecreoPath(item)}`;

        document.title = `${title} | Espacio Recreo · IAya`;
        if (summary) {
            setMetaTag('name', 'description', summary);
            setMetaTag('property', 'og:description', summary);
        }
        setMetaTag('property', 'og:title', `${title} — Espacio Recreo`);
        setMetaTag('property', 'og:type', 'article');
        setMetaTag('property', 'og:url', canonicalUrl);
        if (ogImageId) {
            const rawAsset = getAssetUrl(ogImageId, 'format=webp');
            const absImg = rawAsset.startsWith('http') ? rawAsset : `${window.location.origin}${rawAsset}`;
            setMetaTag('property', 'og:image', absImg);
        }

        return () => {
            document.title = prevTitle;
        };
    }, [item, title, summary, langKey]);

    // Ordre des podcasts : langue active en premier
    const podcastList = useMemo(() => {
        if (!item) return [];
        const base = [
            { code: 'ES', label: 'Español', file: item.podcast_es },
            { code: 'FR', label: 'Français', file: item.podcast_fr },
            { code: 'EN', label: 'English', file: item.podcast_en },
        ];
        return [...base].sort((a, b) => (a.code === langKey ? -1 : b.code === langKey ? 1 : 0));
    }, [item, langKey]);

    const availableInfographics = useMemo(() => {
        if (!item) return { vert: undefined, hor: undefined, square: undefined };
        return {
            vert: getRecreoInfographic(item, langKey, 'vert'),
            hor: getRecreoInfographic(item, langKey, 'hor'),
            square: getRecreoInfographic(item, langKey, 'square'),
        };
    }, [item, langKey]);

    const activeInfographicId =
        availableInfographics[selectedFormat] ||
        availableInfographics.vert ||
        availableInfographics.hor ||
        availableInfographics.square;

    const handleCopyLink = async () => {
        const url = window.location.href;
        try {
            await navigator.clipboard.writeText(url);
            setCopied(true);
            setTimeout(() => setCopied(false), 2200);
        } catch {
            // Fallback silencieux si clipboard refusé
        }
    };

    const whatsappShareUrl = useMemo(() => {
        const shareUrl = typeof window !== 'undefined' ? window.location.href : '';
        const text = `${title} — ${shareUrl}`;
        return `https://wa.me/?text=${encodeURIComponent(text)}`;
    }, [title]);

    if (loading) {
        return (
            <div className="min-h-screen bg-iaya-bg flex items-center justify-center">
                <div className="animate-pulse text-2xl font-black italic text-iaya-orange font-outfit uppercase">
                    IAya Recreo...
                </div>
            </div>
        );
    }

    if (!item) {
        return <NotFoundPage activeLang={activeLang} />;
    }

    return (
        <div className="min-h-screen recreo-bg relative overflow-hidden">
            <div className="fixed inset-0 bg-iaya-bg/65 backdrop-blur-[2px] -z-10" />

            {/* Lightbox infographie */}
            <AnimatePresence>
                {lightboxUrl && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={() => setLightboxUrl(null)}
                        className="fixed inset-0 z-[100] bg-black/95 backdrop-blur-xl flex items-center justify-center p-4 md:p-8 cursor-zoom-out"
                    >
                        <motion.img
                            initial={{ scale: 0.94, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            src={lightboxUrl}
                            alt={title}
                            className="max-w-full max-h-[90vh] object-contain rounded-2xl shadow-2xl"
                        />
                        <button
                            type="button"
                            onClick={() => setLightboxUrl(null)}
                            aria-label="Close"
                            className="absolute top-6 right-6 w-12 h-12 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors cursor-pointer"
                        >
                            <X size={24} />
                        </button>
                    </motion.div>
                )}
            </AnimatePresence>

            <main className="pt-28 md:pt-32 pb-24 px-4 md:px-8 max-w-[1500px] mx-auto min-h-screen">
                <motion.div
                    initial={{ opacity: 0, y: 24 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="space-y-10"
                >
                    {/* Barre supérieure : retour + partage + prev/next */}
                    <div className="flex flex-wrap items-center justify-between gap-4">
                        <Link
                            to="/recreo"
                            className="group inline-flex items-center gap-3 text-white/60 hover:text-white transition-colors"
                        >
                            <div className="w-11 h-11 rounded-full border border-white/15 flex items-center justify-center group-hover:bg-white/5 group-hover:border-iaya-turquoise/60 transition-all">
                                <ArrowLeft size={18} />
                            </div>
                            <span className="font-outfit font-bold uppercase tracking-widest text-xs">
                                {t.backToHub}
                            </span>
                        </Link>

                        <div className="flex flex-wrap items-center gap-3">
                            {/* Boutons de partage */}
                            <button
                                type="button"
                                onClick={handleCopyLink}
                                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 text-white/80 hover:text-white font-outfit font-bold uppercase tracking-wider text-[11px] transition-all cursor-pointer"
                            >
                                {copied ? <Check size={14} className="text-iaya-turquoise" /> : <Share2 size={14} />}
                                <span>{copied ? t.copied : t.share}</span>
                            </button>
                            <a
                                href={whatsappShareUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-white/5 hover:bg-iaya-turquoise/20 border border-white/10 hover:border-iaya-turquoise/40 text-white/80 hover:text-iaya-turquoise font-outfit font-bold uppercase tracking-wider text-[11px] transition-all"
                            >
                                <MessageCircle size={14} />
                                <span>{t.shareWhatsapp}</span>
                            </a>

                            {/* Navigation entre capsules */}
                            {allItems.length > 1 && (
                                <div className="flex items-center gap-2 pl-2 border-l border-white/10">
                                    {prevItem ? (
                                        <Link
                                            to={getRecreoPath(prevItem)}
                                            aria-label="Previous episode"
                                            className="w-10 h-10 rounded-full border border-white/15 flex items-center justify-center text-white/70 hover:text-white hover:bg-white/5 transition-colors"
                                        >
                                            <ArrowLeft size={17} />
                                        </Link>
                                    ) : (
                                        <span className="w-10 h-10 rounded-full border border-white/5 flex items-center justify-center text-white/20">
                                            <ArrowLeft size={17} />
                                        </span>
                                    )}
                                    {currentIndex >= 0 && (
                                        <span className="font-outfit font-bold text-white/30 text-xs px-1">
                                            {currentIndex + 1} / {allItems.length}
                                        </span>
                                    )}
                                    {nextItem ? (
                                        <Link
                                            to={getRecreoPath(nextItem)}
                                            aria-label="Next episode"
                                            className="w-10 h-10 rounded-full border border-white/15 flex items-center justify-center text-white/70 hover:text-white hover:bg-white/5 transition-colors"
                                        >
                                            <ArrowRight size={17} />
                                        </Link>
                                    ) : (
                                        <span className="w-10 h-10 rounded-full border border-white/5 flex items-center justify-center text-white/20">
                                            <ArrowRight size={17} />
                                        </span>
                                    )}
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Titre & résumé */}
                    <header className="max-w-4xl space-y-4">
                        <h1 className="text-3xl sm:text-5xl md:text-6xl font-outfit font-bold text-white tracking-tight leading-[1.08]">
                            {title}
                        </h1>
                        {summary && (
                            <p className="text-white/70 font-inter text-lg md:text-xl leading-relaxed max-w-3xl">
                                {summary}
                            </p>
                        )}
                    </header>

                    {/* Lecteur vidéo YouTube */}
                    <div className="relative aspect-video rounded-[2rem] md:rounded-[2.75rem] overflow-hidden border border-white/10 shadow-[0_30px_90px_rgba(0,0,0,0.55)] bg-black">
                        {item.video_id ? (
                            <iframe
                                width="100%"
                                height="100%"
                                src={`https://www.youtube-nocookie.com/embed/${item.video_id}?rel=0`}
                                title={title}
                                frameBorder="0"
                                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                                allowFullScreen
                                className="w-full h-full"
                            />
                        ) : (
                            <div className="w-full h-full flex items-center justify-center relative">
                                {availableInfographics.hor && (
                                    <img
                                        src={getAssetUrl(availableInfographics.hor, 'format=webp')}
                                        className="w-full h-full object-cover opacity-50"
                                        alt={title}
                                    />
                                )}
                                <p className="absolute text-white/50 font-outfit uppercase tracking-widest text-sm">
                                    {t.visualFallback}
                                </p>
                            </div>
                        )}
                    </div>

                    {/* Corps en 2 colonnes : Podcast + Quiz à gauche (2/3), Infographie à droite (1/3) */}
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 items-start">
                        <div className="lg:col-span-2 space-y-10">
                            {/* Module Podcast trilingue */}
                            <section className="glass-2 rounded-[2.5rem] p-6 sm:p-8 md:p-10 relative overflow-hidden">
                                <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6">
                                    <div className="w-20 h-20 rounded-3xl bg-iaya-orange flex items-center justify-center shadow-[0_0_36px_rgba(247,122,56,0.35)] flex-shrink-0">
                                        <Headphones className="text-white w-10 h-10" />
                                    </div>
                                    <div className="flex-1 text-center sm:text-left">
                                        <h2 className="text-white font-outfit font-bold text-2xl uppercase tracking-tight mb-2">
                                            {t.podcastTitle}
                                        </h2>
                                        <p className="text-white/55 font-inter text-sm md:text-base mb-6">
                                            {t.podcastDesc}
                                        </p>

                                        <div className="flex flex-wrap justify-center sm:justify-start gap-3">
                                            {podcastList.map((pod) => {
                                                const audioUrl = getAssetUrl(pod.file);
                                                const isPlaying = Boolean(pod.file && playingPodcast === audioUrl);
                                                const isPreferred = pod.code === langKey;

                                                return (
                                                    <div
                                                        key={pod.code}
                                                        className={`flex items-center rounded-full border transition-all ${
                                                            pod.file
                                                                ? isPlaying
                                                                    ? 'bg-iaya-orange/20 border-iaya-orange'
                                                                    : isPreferred
                                                                    ? 'bg-iaya-turquoise/10 border-iaya-turquoise/40 hover:border-iaya-orange/50'
                                                                    : 'bg-white/5 border-white/10 hover:border-iaya-orange/40'
                                                                : 'bg-white/5 border-white/5 opacity-25 grayscale'
                                                        }`}
                                                    >
                                                        <button
                                                            type="button"
                                                            onClick={() => {
                                                                if (!pod.file) return;
                                                                setPlayingPodcast(isPlaying ? null : audioUrl);
                                                            }}
                                                            disabled={!pod.file}
                                                            className={`flex items-center gap-2.5 pl-5 pr-4 py-3 font-outfit font-bold uppercase text-xs tracking-wider transition-all ${
                                                                pod.file
                                                                    ? isPlaying
                                                                        ? 'text-iaya-orange cursor-pointer'
                                                                        : 'text-white hover:text-iaya-orange cursor-pointer'
                                                                    : 'cursor-not-allowed'
                                                            }`}
                                                        >
                                                            {isPlaying ? (
                                                                <div className="flex gap-0.5 items-end h-3">
                                                                    <motion.div animate={{ height: [3, 10, 3] }} transition={{ repeat: Infinity, duration: 0.5 }} className="w-0.5 bg-iaya-orange" />
                                                                    <motion.div animate={{ height: [5, 12, 5] }} transition={{ repeat: Infinity, duration: 0.6, delay: 0.1 }} className="w-0.5 bg-iaya-orange" />
                                                                    <motion.div animate={{ height: [3, 8, 3] }} transition={{ repeat: Infinity, duration: 0.5, delay: 0.2 }} className="w-0.5 bg-iaya-orange" />
                                                                </div>
                                                            ) : (
                                                                <Play size={13} fill={pod.file ? 'currentColor' : 'none'} />
                                                            )}
                                                            <span>{pod.label}</span>
                                                        </button>
                                                        <div className="w-[1px] h-4 bg-white/10" />
                                                        <a
                                                            href={pod.file ? getAssetUrl(pod.file, 'download') : undefined}
                                                            target="_blank"
                                                            rel="noopener noreferrer"
                                                            aria-disabled={!pod.file}
                                                            title={t.downloadAudio}
                                                            className={`px-3.5 py-3 transition-all ${
                                                                pod.file
                                                                    ? 'text-white/50 hover:text-iaya-turquoise'
                                                                    : 'pointer-events-none text-white/20'
                                                            }`}
                                                        >
                                                            <Download size={14} />
                                                        </a>
                                                    </div>
                                                );
                                            })}
                                        </div>

                                        {/* Lecteur audio intégré */}
                                        {playingPodcast && (
                                            <div className="mt-6">
                                                <audio
                                                    key={playingPodcast}
                                                    src={playingPodcast}
                                                    autoPlay
                                                    controls
                                                    className="w-full h-11 rounded-full"
                                                    onEnded={() => setPlayingPodcast(null)}
                                                />
                                            </div>
                                        )}
                                    </div>
                                </div>
                            </section>

                            {/* Quiz interactif (masqué automatiquement sur les anciennes capsules sans quiz) */}
                            {item.quiz && item.quiz.preguntas?.length > 0 && (
                                <QuizRecreo quiz={item.quiz} activeLang={langKey} />
                            )}
                        </div>

                        {/* Colonne droite : Infographies localisées */}
                        <aside className="space-y-6">
                            {activeInfographicId && (
                                <div className="glass-2 rounded-[2rem] p-5 border border-iaya-turquoise/25 space-y-4">
                                    <div className="flex items-center justify-between gap-2">
                                        <span className="text-iaya-turquoise font-outfit font-bold uppercase tracking-[0.2em] text-[10px]">
                                            {t.infographicTitle}
                                        </span>
                                        <a
                                            href={getAssetUrl(activeInfographicId, 'download')}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="inline-flex items-center gap-1.5 text-[11px] font-outfit font-bold uppercase tracking-wider text-white/60 hover:text-iaya-turquoise transition-colors"
                                        >
                                            <Download size={13} />
                                            <span>{t.downloadImg}</span>
                                        </a>
                                    </div>

                                    {/* Sélecteur de format (Portrait / Paysage / Carré) */}
                                    <div className="flex gap-2">
                                        {(['vert', 'hor', 'square'] as const).map((fmt) => {
                                            if (!availableInfographics[fmt]) return null;
                                            const active = selectedFormat === fmt;
                                            return (
                                                <button
                                                    key={fmt}
                                                    type="button"
                                                    onClick={() => setSelectedFormat(fmt)}
                                                    className={`flex-1 py-1.5 px-2.5 rounded-xl font-outfit font-bold text-[10px] uppercase tracking-wider border transition-all cursor-pointer ${
                                                        active
                                                            ? 'bg-iaya-turquoise/20 border-iaya-turquoise text-iaya-turquoise'
                                                            : 'bg-white/5 border-white/10 text-white/50 hover:text-white'
                                                    }`}
                                                >
                                                    {t.formats[fmt]}
                                                </button>
                                            );
                                        })}
                                    </div>

                                    <button
                                        type="button"
                                        onClick={() => setLightboxUrl(getAssetUrl(activeInfographicId, 'format=webp'))}
                                        className="block w-full relative group rounded-2xl overflow-hidden shadow-2xl cursor-zoom-in focus:outline-none focus-visible:ring-2 focus-visible:ring-iaya-turquoise"
                                    >
                                        <img
                                            src={getAssetUrl(activeInfographicId, 'format=webp')}
                                            alt={title}
                                            className="w-full h-auto transition-transform duration-700 group-hover:scale-[1.03]"
                                        />
                                        <div className="absolute bottom-3 right-3 px-3 py-1.5 rounded-full bg-black/70 backdrop-blur-md text-white/90 text-[10px] font-outfit font-bold uppercase tracking-wider flex items-center gap-1.5 opacity-80 group-hover:opacity-100 transition-opacity">
                                            <Maximize2 size={11} />
                                            <span>{t.zoomHint}</span>
                                        </div>
                                    </button>
                                </div>
                            )}

                            <div className="p-6 rounded-[2rem] border border-white/10 bg-white/[0.02] space-y-2">
                                <p className="text-white/50 font-inter text-sm italic leading-relaxed">
                                    {t.quote}
                                </p>
                                <p className="text-white/30 font-outfit text-[11px] uppercase tracking-widest">
                                    {t.credit}
                                </p>
                            </div>
                        </aside>
                    </div>
                </motion.div>
            </main>
        </div>
    );
}
