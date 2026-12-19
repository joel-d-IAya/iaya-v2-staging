import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle2, XCircle, RotateCcw, ArrowRight, Sparkles, Trophy } from 'lucide-react';
import type { RecreoLocalizedText, RecreoQuiz } from '../services/api';

interface QuizRecreoProps {
    quiz: RecreoQuiz;
    activeLang: string;
}

const UI_TEXTS = {
    es: {
        badge: 'Quiz interactivo',
        title: 'Pon a prueba lo que aprendiste',
        questionOf: (cur: number, total: number) => `Pregunta ${cur} de ${total}`,
        correct: '¡Correcto!',
        incorrect: 'No exactamente…',
        next: 'Siguiente pregunta',
        seeResult: 'Ver mi resultado',
        restart: 'Volver a intentar',
        scoreTitle: 'Resultado final',
        scoreOf: (score: number, total: number) => `${score} de ${total} respuestas correctas`,
        keyboardHint: 'Atajo: teclas 1–4 para responder, Enter para continuar',
        tiers: {
            high: '¡Excelente! Ya sabes detectar y esquivar esta trampa con criterio.',
            mid: '¡Buen trabajo! Repasa las explicaciones para afinar tus preguntas a la IA.',
            low: 'Buen punto de partida. Dale una vuelta al video o al podcast y vuelve a intentarlo.',
        },
    },
    fr: {
        badge: 'Quiz interactif',
        title: 'Teste ce que tu viens de découvrir',
        questionOf: (cur: number, total: number) => `Question ${cur} sur ${total}`,
        correct: 'Bien joué !',
        incorrect: 'Pas tout à fait…',
        next: 'Question suivante',
        seeResult: 'Voir mon score',
        restart: 'Recommencer le quiz',
        scoreTitle: 'Score final',
        scoreOf: (score: number, total: number) => `${score} bonne${score > 1 ? 's' : ''} réponse${score > 1 ? 's' : ''} sur ${total}`,
        keyboardHint: 'Raccourci : touches 1–4 pour répondre, Entrée pour continuer',
        tiers: {
            high: 'Excellent ! Tu as les bons réflexes pour garder un œil critique sur l’IA.',
            mid: 'Pas mal du tout ! Relis les explications pour affûter tes prompts au quotidien.',
            low: 'Bon début ! Écoute le podcast ou regarde la vidéo puis retente ta chance.',
        },
    },
    en: {
        badge: 'Interactive Quiz',
        title: 'Test what you just learned',
        questionOf: (cur: number, total: number) => `Question ${cur} of ${total}`,
        correct: 'Spot on!',
        incorrect: 'Not quite…',
        next: 'Next question',
        seeResult: 'See my score',
        restart: 'Try again',
        scoreTitle: 'Final Score',
        scoreOf: (score: number, total: number) => `${score} out of ${total} correct`,
        keyboardHint: 'Shortcut: press 1–4 to answer, Enter to continue',
        tiers: {
            high: 'Great job! You know how to keep AI honest and objective.',
            mid: 'Solid start! Review the explanations to sharpen your everyday prompts.',
            low: 'Good warm-up! Watch the video or listen to the podcast and give it another try.',
        },
    },
} as const;

const OPTION_LETTERS = ['A', 'B', 'C', 'D'];

function pickText(field: RecreoLocalizedText | undefined, lang: 'es' | 'fr' | 'en'): string {
    if (!field) return '';
    return field[lang] || field.es || field.en || field.fr || '';
}

export default function QuizRecreo({ quiz, activeLang }: QuizRecreoProps) {
    const lang = (['es', 'fr', 'en'].includes(activeLang.toLowerCase())
        ? activeLang.toLowerCase()
        : 'es') as 'es' | 'fr' | 'en';
    const t = UI_TEXTS[lang];

    const questions = quiz?.preguntas || [];
    const total = questions.length;

    const [currentIdx, setCurrentIdx] = useState(0);
    const [selectedOpt, setSelectedOpt] = useState<number | null>(null);
    const [score, setScore] = useState(0);
    const [finished, setFinished] = useState(false);

    const containerRef = useRef<HTMLDivElement>(null);
    const nextBtnRef = useRef<HTMLButtonElement>(null);

    const currentQ = questions[currentIdx];
    const hasAnswered = selectedOpt !== null;
    const isCorrect = hasAnswered && currentQ && selectedOpt === currentQ.correcta;

    const handleSelect = (idx: number) => {
        if (hasAnswered || !currentQ) return;
        setSelectedOpt(idx);
        if (idx === currentQ.correcta) {
            setScore((prev) => prev + 1);
        }
    };

    const handleNext = () => {
        if (currentIdx + 1 < total) {
            setCurrentIdx((prev) => prev + 1);
            setSelectedOpt(null);
        } else {
            setFinished(true);
        }
    };

    const handleRestart = () => {
        setCurrentIdx(0);
        setSelectedOpt(null);
        setScore(0);
        setFinished(false);
    };

    // Accessibilité clavier quand le quiz a le focus
    useEffect(() => {
        const onKeyDown = (e: KeyboardEvent) => {
            const container = containerRef.current;
            if (!container || !container.contains(document.activeElement)) return;
            if (finished) return;

            if (!hasAnswered && ['1', '2', '3', '4'].includes(e.key)) {
                const idx = Number(e.key) - 1;
                if (currentQ && idx < currentQ.opciones.length) {
                    e.preventDefault();
                    handleSelect(idx);
                }
            } else if (hasAnswered && e.key === 'Enter') {
                e.preventDefault();
                handleNext();
            }
        };
        window.addEventListener('keydown', onKeyDown);
        return () => window.removeEventListener('keydown', onKeyDown);
    });

    useEffect(() => {
        if (hasAnswered && nextBtnRef.current) {
            nextBtnRef.current.focus({ preventScroll: true });
        }
    }, [hasAnswered]);

    if (total === 0) return null;

    const progressPct = finished ? 100 : ((currentIdx + (hasAnswered ? 1 : 0)) / total) * 100;
    const ratio = score / total;
    const tierMessage = ratio >= 0.8 ? t.tiers.high : ratio >= 0.5 ? t.tiers.mid : t.tiers.low;

    return (
        <section
            ref={containerRef}
            tabIndex={-1}
            aria-label={t.badge}
            className="glass-2 rounded-[2.5rem] p-6 sm:p-8 md:p-10 border border-iaya-turquoise/25 relative overflow-hidden focus:outline-none"
        >
            {/* Header */}
            <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
                <div>
                    <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-iaya-turquoise/10 border border-iaya-turquoise/30 text-iaya-turquoise font-outfit font-bold uppercase tracking-[0.2em] text-[10px] mb-3">
                        <Sparkles size={12} />
                        {t.badge}
                    </span>
                    <h3 className="text-2xl md:text-3xl font-outfit font-bold text-white tracking-tight">
                        {t.title}
                    </h3>
                </div>
                {!finished && (
                    <span className="font-outfit font-bold text-xs uppercase tracking-widest text-white/50 bg-white/5 px-4 py-2 rounded-full border border-white/10">
                        {t.questionOf(currentIdx + 1, total)}
                    </span>
                )}
            </div>

            {/* Progress bar */}
            <div className="w-full h-2 rounded-full bg-white/10 overflow-hidden mb-8" role="progressbar" aria-valuenow={Math.round(progressPct)} aria-valuemin={0} aria-valuemax={100}>
                <motion.div
                    className="h-full bg-gradient-to-r from-iaya-turquoise to-iaya-orange"
                    initial={false}
                    animate={{ width: `${progressPct}%` }}
                    transition={{ duration: 0.35, ease: 'easeOut' }}
                />
            </div>

            <AnimatePresence mode="wait">
                {!finished && currentQ ? (
                    <motion.div
                        key={`q-${currentQ.id}`}
                        initial={{ opacity: 0, x: 16 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -16 }}
                        transition={{ duration: 0.2 }}
                        className="space-y-6"
                    >
                        <p className="text-lg md:text-xl font-inter font-semibold text-white leading-snug">
                            {pickText(currentQ.pregunta, lang)}
                        </p>

                        <div className="space-y-3" role="radiogroup" aria-label={pickText(currentQ.pregunta, lang)}>
                            {currentQ.opciones.map((opt, idx) => {
                                const isSelected = selectedOpt === idx;
                                const isRightAnswer = idx === currentQ.correcta;

                                let stateClass =
                                    'bg-white/5 border-white/10 hover:bg-white/10 hover:border-iaya-turquoise/40 text-white/90';
                                if (hasAnswered) {
                                    if (isRightAnswer) {
                                        stateClass =
                                            'bg-iaya-turquoise/20 border-iaya-turquoise text-white shadow-[0_0_25px_rgba(26,188,190,0.18)]';
                                    } else if (isSelected) {
                                        stateClass =
                                            'bg-iaya-orange/20 border-iaya-orange text-white';
                                    } else {
                                        stateClass =
                                            'bg-white/[0.02] border-white/5 text-white/40';
                                    }
                                }

                                return (
                                    <button
                                        key={idx}
                                        type="button"
                                        role="radio"
                                        aria-checked={isSelected}
                                        disabled={hasAnswered}
                                        onClick={() => handleSelect(idx)}
                                        className={`w-full text-left flex items-start gap-4 p-4 md:p-5 rounded-2xl border transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-iaya-turquoise ${stateClass} ${!hasAnswered ? 'cursor-pointer' : 'cursor-default'}`}
                                    >
                                        <span
                                            className={`flex-shrink-0 w-8 h-8 rounded-xl flex items-center justify-center font-outfit font-bold text-xs border ${
                                                hasAnswered && isRightAnswer
                                                    ? 'bg-iaya-turquoise text-black border-iaya-turquoise'
                                                    : hasAnswered && isSelected
                                                    ? 'bg-iaya-orange text-white border-iaya-orange'
                                                    : 'bg-white/5 text-white/70 border-white/15'
                                            }`}
                                        >
                                            {OPTION_LETTERS[idx] || idx + 1}
                                        </span>
                                        <span className="flex-1 font-inter text-sm md:text-base leading-relaxed pt-0.5">
                                            {pickText(opt, lang)}
                                        </span>
                                        {hasAnswered && isRightAnswer && (
                                            <CheckCircle2 className="flex-shrink-0 text-iaya-turquoise mt-0.5" size={20} />
                                        )}
                                        {hasAnswered && isSelected && !isRightAnswer && (
                                            <XCircle className="flex-shrink-0 text-iaya-orange mt-0.5" size={20} />
                                        )}
                                    </button>
                                );
                            })}
                        </div>

                        {/* Explication immédiate + bouton Suivant */}
                        {hasAnswered && (
                            <motion.div
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                className={`p-5 rounded-2xl border ${
                                    isCorrect
                                        ? 'bg-iaya-turquoise/10 border-iaya-turquoise/30'
                                        : 'bg-iaya-orange/10 border-iaya-orange/30'
                                }`}
                                role="status"
                                aria-live="polite"
                            >
                                <div className="flex items-center gap-2 font-outfit font-bold text-sm uppercase tracking-wider mb-2">
                                    {isCorrect ? (
                                        <>
                                            <CheckCircle2 size={18} className="text-iaya-turquoise" />
                                            <span className="text-iaya-turquoise">{t.correct}</span>
                                        </>
                                    ) : (
                                        <>
                                            <XCircle size={18} className="text-iaya-orange" />
                                            <span className="text-iaya-orange">{t.incorrect}</span>
                                        </>
                                    )}
                                </div>
                                <p className="text-white/85 font-inter text-sm md:text-base leading-relaxed">
                                    {pickText(currentQ.explicacion, lang)}
                                </p>
                                <div className="mt-5 flex justify-end">
                                    <button
                                        ref={nextBtnRef}
                                        type="button"
                                        onClick={handleNext}
                                        className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-iaya-turquoise text-black font-outfit font-bold text-xs uppercase tracking-widest hover:brightness-110 transition-all cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
                                    >
                                        <span>{currentIdx + 1 < total ? t.next : t.seeResult}</span>
                                        <ArrowRight size={15} />
                                    </button>
                                </div>
                            </motion.div>
                        )}

                        <p className="text-white/30 text-xs font-inter">{t.keyboardHint}</p>
                    </motion.div>
                ) : (
                    <motion.div
                        key="result"
                        initial={{ opacity: 0, scale: 0.96 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="text-center py-6 space-y-6"
                    >
                        <div className="w-20 h-20 rounded-3xl bg-iaya-turquoise/15 border border-iaya-turquoise/40 flex items-center justify-center mx-auto">
                            <Trophy className="text-iaya-turquoise w-10 h-10" />
                        </div>
                        <div>
                            <span className="text-xs font-outfit font-bold uppercase tracking-[0.3em] text-iaya-orange block mb-2">
                                {t.scoreTitle}
                            </span>
                            <p className="text-4xl md:text-5xl font-outfit font-bold text-white tracking-tight">
                                {score} / {total}
                            </p>
                            <p className="text-white/60 font-inter text-sm mt-2">
                                {t.scoreOf(score, total)}
                            </p>
                        </div>
                        <p className="text-white/85 font-inter text-base md:text-lg max-w-xl mx-auto leading-relaxed">
                            {tierMessage}
                        </p>
                        <div>
                            <button
                                type="button"
                                onClick={handleRestart}
                                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white/10 hover:bg-iaya-orange text-white border border-white/15 hover:border-iaya-orange font-outfit font-bold text-xs uppercase tracking-widest transition-all cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-iaya-turquoise"
                            >
                                <RotateCcw size={15} />
                                <span>{t.restart}</span>
                            </button>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </section>
    );
}
