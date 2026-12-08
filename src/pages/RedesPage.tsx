import React, { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowUpRight, Film } from 'lucide-react';
import { getRedesShorts, type RedesShort } from '../services/api';
import {
    ACTIVE_SOCIAL_NETWORKS,
    YOUTUBE_SHORTS_URL,
    getWhatsAppUrl,
} from '../config/social';
import { MessageCircle, SocialIcon } from '../components/SocialIcons';
import ShortEmbed, { extractYouTubeId } from '../components/ShortEmbed';

type LangCode = 'ES' | 'FR' | 'EN';

interface RedesCopy {
    docTitle: string;
    title: string;
    subtitle: string;
    whatsapp_btn: string;
    whatsapp_sub: string;
    whatsapp_msg: string;
    shorts_title: string;
    shorts_more: string;
    cta_title: string;
    cta_btn: string;
    cta_link: string;
}

const COPY: Record<LangCode, RedesCopy> = {
    ES: {
        docTitle: 'Redes sociales | IAya',
        title: 'Nuestras redes',
        subtitle:
            'Videos cortos, ideas y experimentos con IA, hechos en Cuenca. Elige tu red y síguenos.',
        whatsapp_btn: 'Escríbenos por WhatsApp',
        whatsapp_sub: 'Cuéntanos tu proyecto',
        whatsapp_msg:
            'Hola IAya, vi su página de redes y me gustaría más información.',
        shorts_title: 'Lo último en YouTube Shorts',
        shorts_more: 'Ver todos los shorts',
        cta_title: '¿Te gustaría algo así para tu negocio?',
        cta_btn: 'Hablemos por WhatsApp',
        cta_link: 'Ver el servicio de video',
    },
    FR: {
        docTitle: 'Réseaux sociaux | IAya',
        title: 'Nos réseaux',
        subtitle:
            "Vidéos courtes, idées et expériences d'IA, faites à Cuenca. Choisissez votre réseau et suivez-nous.",
        whatsapp_btn: 'Écrivez-nous sur WhatsApp',
        whatsapp_sub: 'Parlez-nous de votre projet',
        whatsapp_msg:
            "Bonjour IAya, j'ai vu votre page réseaux et j'aimerais en savoir plus.",
        shorts_title: 'Nos derniers Shorts YouTube',
        shorts_more: 'Voir tous les Shorts',
        cta_title: 'Envie de vidéos comme celles-ci pour votre entreprise ?',
        cta_btn: 'Parlons-en sur WhatsApp',
        cta_link: 'Découvrir le service vidéo',
    },
    EN: {
        docTitle: 'Social media | IAya',
        title: 'Our socials',
        subtitle:
            'Short videos, ideas and AI experiments, made in Cuenca. Pick your network and follow along.',
        whatsapp_btn: 'Message us on WhatsApp',
        whatsapp_sub: 'Tell us about your project',
        whatsapp_msg:
            'Hi IAya, I saw your social page and would like more information.',
        shorts_title: 'Latest YouTube Shorts',
        shorts_more: 'See all Shorts',
        cta_title: 'Want videos like these for your business?',
        cta_btn: "Let's talk on WhatsApp",
        cta_link: 'See our video service',
    },
};

interface RedesPageProps {
    activeLang: string;
}

interface ResolvedShort {
    id: number | string;
    videoId: string;
    title: string;
}

const RedesPage: React.FC<RedesPageProps> = ({ activeLang }) => {
    const lang: LangCode =
        activeLang === 'FR' || activeLang === 'EN' ? activeLang : 'ES';
    const t = COPY[lang];

    const [rawShorts, setRawShorts] = useState<RedesShort[]>([]);
    const [activeShortId, setActiveShortId] = useState<string | null>(null);

    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    useEffect(() => {
        const previousTitle = document.title;
        document.title = t.docTitle;
        return () => {
            document.title = previousTitle;
        };
    }, [t.docTitle]);

    useEffect(() => {
        let cancelled = false;
        getRedesShorts().then((items) => {
            if (!cancelled) {
                setRawShorts(items);
            }
        });
        return () => {
            cancelled = true;
        };
    }, []);

    const validShorts = useMemo<ResolvedShort[]>(() => {
        const resolved: ResolvedShort[] = [];
        for (const item of rawShorts) {
            const videoId = extractYouTubeId(item.youtube_url);
            if (!videoId) continue;
            resolved.push({
                id: item.id,
                videoId,
                title: item.title?.trim() || 'YouTube Short IAya',
            });
            if (resolved.length >= 3) break;
        }
        return resolved;
    }, [rawShorts]);

    const whatsappHref = getWhatsAppUrl(t.whatsapp_msg);

    return (
        <div className="min-h-screen bg-iaya-bg relative overflow-x-clip pt-28 sm:pt-36 pb-20">
            {/* Ambient background accents */}
            <div className="pointer-events-none absolute top-24 -left-24 w-72 h-72 rounded-full bg-iaya-orange/10 blur-[110px]" />
            <div className="pointer-events-none absolute top-64 -right-24 w-72 h-72 rounded-full bg-iaya-turquoise/10 blur-[110px]" />

            <div className="relative z-10 max-w-3xl mx-auto px-5 sm:px-8">
                {/* 1. Header */}
                <motion.header
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4 }}
                    className="text-center mb-8 sm:mb-10"
                >
                    <p className="text-[11px] sm:text-xs font-outfit font-semibold uppercase tracking-[0.22em] text-iaya-turquoise mb-3">
                        IAya · Creative &amp; AI Studio · Cuenca, Ecuador
                    </p>
                    <h1 className="text-4xl sm:text-5xl md:text-6xl font-outfit font-bold tracking-tight text-white mb-4">
                        {t.title}
                    </h1>
                    <p className="text-white/70 font-inter text-base sm:text-lg max-w-xl mx-auto leading-relaxed">
                        {t.subtitle}
                    </p>
                </motion.header>

                {/* 2. Primary WhatsApp CTA */}
                <motion.div
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, delay: 0.08 }}
                    className="mb-5"
                >
                    <a
                        href={whatsappHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${t.whatsapp_btn} — ${t.whatsapp_sub}`}
                        className="group w-full min-h-[68px] px-5 sm:px-6 py-4 rounded-2xl bg-[#25D366] hover:bg-[#20bd5a] active:scale-[0.99] text-[#08190e] shadow-lg shadow-[#25D366]/20 transition-all duration-200 flex items-center justify-between gap-4"
                    >
                        <div className="flex items-center gap-4">
                            <span className="w-11 h-11 rounded-xl bg-black/10 flex items-center justify-center shrink-0">
                                <MessageCircle size={24} aria-hidden="true" />
                            </span>
                            <span className="text-left">
                                <span className="block font-outfit font-bold text-base sm:text-lg leading-tight">
                                    {t.whatsapp_btn}
                                </span>
                                <span className="block font-inter text-xs sm:text-sm text-[#08190e]/80 font-medium mt-0.5">
                                    {t.whatsapp_sub}
                                </span>
                            </span>
                        </div>
                        <ArrowUpRight
                            size={22}
                            aria-hidden="true"
                            className="shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        />
                    </a>
                </motion.div>

                {/* 3. Social Network Buttons */}
                <motion.section
                    aria-label={t.title}
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, delay: 0.14 }}
                    className="grid grid-cols-1 md:grid-cols-2 gap-3.5 mb-14 sm:mb-16"
                >
                    {ACTIVE_SOCIAL_NETWORKS.map((network) => (
                        <a
                            key={network.id}
                            href={network.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`${network.name} ${network.handle}`}
                            className={`group w-full min-h-[62px] px-5 py-3.5 rounded-2xl bg-white/[0.04] hover:bg-white/[0.08] border border-white/10 ${network.accentBorderClass} active:scale-[0.99] transition-all duration-200 flex items-center justify-between gap-4`}
                        >
                            <div className="flex items-center gap-4 min-w-0">
                                <span
                                    className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 ${network.accentBgClass}`}
                                >
                                    <SocialIcon id={network.id} size={22} />
                                </span>
                                <span className="min-w-0 text-left">
                                    <span className="block font-outfit font-bold text-base text-white leading-tight">
                                        {network.name}
                                    </span>
                                    <span className="block font-inter text-xs sm:text-sm text-white/55 truncate mt-0.5">
                                        {network.handle}
                                    </span>
                                </span>
                            </div>
                            <ArrowUpRight
                                size={18}
                                aria-hidden="true"
                                className="text-white/40 group-hover:text-white shrink-0 transition-all duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                            />
                        </a>
                    ))}
                </motion.section>

                {/* 4. YouTube Shorts Section (hidden if empty / API unavailable) */}
                {validShorts.length > 0 && (
                    <motion.section
                        initial={{ opacity: 0, y: 16 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.4, delay: 0.18 }}
                        className="mb-14 sm:mb-16"
                    >
                        <div className="flex items-center justify-between gap-4 mb-5">
                            <h2 className="text-2xl sm:text-3xl font-outfit font-bold text-white tracking-tight">
                                {t.shorts_title}
                            </h2>
                        </div>

                        {/* Mobile: horizontal snap carousel; md+: 3-column grid */}
                        <div className="flex overflow-x-auto no-scrollbar snap-x snap-mandatory gap-4 -mx-5 px-5 pb-2 md:grid md:grid-cols-3 md:gap-5 md:overflow-visible md:mx-0 md:px-0 md:pb-0">
                            {validShorts.map((short) => (
                                <div
                                    key={short.id}
                                    className="w-[70%] sm:w-[52%] md:w-auto shrink-0 snap-center"
                                >
                                    <ShortEmbed
                                        videoId={short.videoId}
                                        title={short.title}
                                        isPlaying={activeShortId === short.videoId}
                                        onPlay={() => setActiveShortId(short.videoId)}
                                        playAriaLabel={short.title}
                                    />
                                </div>
                            ))}
                        </div>

                        <div className="mt-6 text-center">
                            <a
                                href={YOUTUBE_SHORTS_URL}
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label={t.shorts_more}
                                className="inline-flex items-center gap-2 font-outfit font-semibold text-sm text-iaya-turquoise hover:text-white transition-colors duration-200"
                            >
                                <span>{t.shorts_more}</span>
                                <ArrowUpRight size={16} aria-hidden="true" />
                            </a>
                        </div>
                    </motion.section>
                )}

                {/* 5. Final CTA */}
                <motion.section
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, delay: 0.22 }}
                    className="rounded-3xl glass-2 p-6 sm:p-10 text-center"
                >
                    <h2 className="text-2xl sm:text-3xl font-outfit font-bold text-white tracking-tight mb-6">
                        {t.cta_title}
                    </h2>

                    <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3.5">
                        <a
                            href={whatsappHref}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={t.cta_btn}
                            className="inline-flex items-center justify-center gap-2.5 min-h-[56px] px-7 py-3.5 rounded-2xl bg-[#25D366] hover:bg-[#20bd5a] active:scale-[0.99] text-[#08190e] font-outfit font-bold text-base shadow-lg shadow-[#25D366]/15 transition-all duration-200"
                        >
                            <MessageCircle size={20} aria-hidden="true" />
                            <span>{t.cta_btn}</span>
                        </a>

                        <Link
                            to="/servicios/design-marketing/produccion-video"
                            className="inline-flex items-center justify-center gap-2.5 min-h-[56px] px-6 py-3.5 rounded-2xl bg-white/5 hover:bg-white/10 border border-white/15 text-white font-outfit font-semibold text-sm sm:text-base transition-all duration-200"
                        >
                            <Film size={18} className="text-iaya-orange" aria-hidden="true" />
                            <span>{t.cta_link}</span>
                        </Link>
                    </div>
                </motion.section>
            </div>
        </div>
    );
};

export default RedesPage;
