import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
    fetchRecreo,
    getAssetUrl,
    getRecreoInfographic,
    getRecreoPath,
    getRecreoSummary,
    getRecreoTitle,
    type RecreoItem,
} from '../services/api';
import { Sparkles, Headphones } from 'lucide-react';

const INTRODUCTION = {
    ES: 'Anécdotas, experimentos y cápsulas prácticas para entender la Inteligencia Artificial y la ciencia con criterio.',
    EN: 'Stories, experiments, and practical episodes to understand Artificial Intelligence and science with a critical eye.',
    FR: 'Anecdotes, expériences et capsules concrètes pour comprendre l’Intelligence Artificielle et les sciences avec esprit critique.',
};

const TITLES = {
    ES: 'Espacio Recreo',
    EN: 'Recreo Space',
    FR: 'Espace Récréo',
};

const EXPLORE_LABEL = {
    ES: 'Explorar cápsula',
    EN: 'Explore episode',
    FR: 'Explorer la capsule',
};

export default function RecreoPage({ activeLang }: { activeLang: string }) {
    const [recreo, setRecreo] = useState<RecreoItem[]>([]);
    const [loading, setLoading] = useState(true);

    const langKey = (['ES', 'FR', 'EN'].includes(activeLang.toUpperCase())
        ? activeLang.toUpperCase()
        : 'ES') as 'ES' | 'FR' | 'EN';

    useEffect(() => {
        fetchRecreo().then((data) => {
            setRecreo(data);
            setLoading(false);
        });
    }, []);

    if (loading) {
        return (
            <div className="min-h-screen bg-iaya-bg flex items-center justify-center">
                <div className="animate-pulse text-2xl font-black italic text-iaya-orange font-outfit uppercase">
                    IAya Recreo...
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen recreo-bg relative overflow-hidden">
            {/* Global Overlay for depth */}
            <div className="fixed inset-0 bg-iaya-bg/60 backdrop-blur-[2px] -z-10" />

            <main className="pt-32 pb-24 px-4 md:px-8 max-w-[1600px] mx-auto min-h-screen">
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="space-y-12"
                >
                    {/* Header Section */}
                    <header className="max-w-4xl">
                        <motion.span
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            className="text-iaya-orange font-outfit font-bold uppercase tracking-[0.4em] text-xs mb-4 block"
                        >
                            IAya · Recreo
                        </motion.span>
                        <motion.h1
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="text-5xl sm:text-6xl md:text-8xl font-outfit font-bold text-white tracking-tighter mb-6"
                        >
                            {TITLES[langKey]}
                        </motion.h1>
                        <motion.p
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.1 }}
                            className="text-white/65 font-inter text-lg md:text-2xl leading-relaxed max-w-2xl italic"
                        >
                            {INTRODUCTION[langKey]}
                        </motion.p>
                    </header>

                    {/* Bento Grid — chaque carte pointe vers /recreo/<slug> */}
                    <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4 md:gap-8 auto-rows-[250px] md:auto-rows-[300px]">
                        {recreo.map((item, idx) => {
                            const isFeatured = idx < 2;
                            const gridClass = isFeatured
                                ? 'col-span-2 row-span-2 md:col-span-2 md:row-span-2'
                                : 'col-span-2 row-span-1 md:col-span-2 md:row-span-1';

                            const title = getRecreoTitle(item, langKey);
                            const summary = getRecreoSummary(item, langKey);
                            const coverId =
                                getRecreoInfographic(item, langKey, isFeatured ? 'square' : 'hor') ||
                                getRecreoInfographic(item, langKey, 'square');
                            const hasQuiz = Boolean(item.quiz && item.quiz.preguntas?.length > 0);
                            const hasPodcast = Boolean(item.podcast_es || item.podcast_fr || item.podcast_en);

                            return (
                                <motion.div
                                    key={item.id}
                                    initial={{ opacity: 0, scale: 0.94 }}
                                    whileInView={{ opacity: 1, scale: 1 }}
                                    transition={{ delay: idx * 0.05 }}
                                    viewport={{ once: true }}
                                    className={`${gridClass} relative group rounded-[2rem] overflow-hidden border border-white/10 glass-2 transition-all duration-500 hover:border-iaya-orange/50 hover:shadow-[0_0_40px_rgba(247,122,56,0.12)]`}
                                >
                                    <Link to={getRecreoPath(item)} className="block w-full h-full relative">
                                        {/* Image Layer */}
                                        <div className="absolute inset-0">
                                            {coverId && (
                                                <img
                                                    src={getAssetUrl(coverId, 'format=webp')}
                                                    alt={title}
                                                    className="w-full h-full object-cover grayscale opacity-45 group-hover:grayscale-0 group-hover:scale-105 group-hover:opacity-95 transition-all duration-700"
                                                />
                                            )}
                                            <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/45 to-black/15" />
                                        </div>

                                        {/* Badges discrets en haut */}
                                        <div className="absolute top-4 left-4 right-4 flex flex-wrap gap-2">
                                            {hasQuiz && (
                                                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-iaya-turquoise/20 backdrop-blur-md border border-iaya-turquoise/40 text-iaya-turquoise font-outfit font-bold text-[10px] uppercase tracking-wider">
                                                    <Sparkles size={10} />
                                                    Quiz
                                                </span>
                                            )}
                                            {hasPodcast && (
                                                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-black/50 backdrop-blur-md border border-white/15 text-white/80 font-outfit font-bold text-[10px] uppercase tracking-wider">
                                                    <Headphones size={10} />
                                                    ES·FR·EN
                                                </span>
                                            )}
                                        </div>

                                        {/* Content Overlay */}
                                        <div className="absolute inset-0 p-6 md:p-8 flex flex-col justify-end">
                                            <span className="text-iaya-orange font-outfit font-bold text-[10px] uppercase tracking-widest mb-2 opacity-0 group-hover:opacity-100 transition-all translate-y-2 group-hover:translate-y-0 duration-300">
                                                {EXPLORE_LABEL[langKey]}
                                            </span>
                                            <h2
                                                className={`text-white font-outfit font-bold tracking-tight leading-tight ${
                                                    isFeatured ? 'text-2xl md:text-3xl' : 'text-lg md:text-xl'
                                                }`}
                                            >
                                                {title}
                                            </h2>
                                            {isFeatured && summary && (
                                                <p className="text-white/65 font-inter text-sm mt-2 line-clamp-2 hidden sm:block">
                                                    {summary}
                                                </p>
                                            )}
                                        </div>
                                    </Link>
                                </motion.div>
                            );
                        })}
                    </div>
                </motion.div>
            </main>
        </div>
    );
}
