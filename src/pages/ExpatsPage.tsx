import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import {
    Languages,
    FileText,
    Sun,
    Home,
    Users,
    Mic,
    Package,
    ShieldCheck,
    BookOpen,
    Sparkles,
    Compass,
    Check,
    Copy,
    MessageCircle,
    Play,
    ArrowDown,
    Video,
} from 'lucide-react';
import { getWhatsAppUrl } from '../config/social';
import { extractYouTubeId } from '../components/ShortEmbed';

/**
 * VIDEO SLOT — Easy to update anytime.
 * Paste a YouTube URL (Short, watch?v=, or youtu.be) to display the video player.
 * Leave empty ('') to show the friendly "Coming soon" card until the final video is ready.
 */
const EXPATS_VIDEO_URL = 'https://www.youtube.com/shorts/Eqos7jROCps';
const EXPATS_VIDEO_TITLE = 'AI Made Easy for Life in Cuenca — Short Preview';
const EXPATS_VIDEO_ASPECT: '9/16' | '16/9' = '9/16';

const WHATSAPP_DISPLAY = '+593 99 145 5770';
const WHATSAPP_PREFILL =
    "Hi Joël, I saw your AI lessons page for Cuenca expats and I'd like to know more.";

const fontHeading: React.CSSProperties = { fontFamily: "'Poppins', sans-serif" };
const fontBody: React.CSSProperties = { fontFamily: "'Atkinson Hyperlegible', 'Inter', sans-serif" };

const DAILY_BENEFITS = [
    {
        icon: Languages,
        title: 'Spanish? Handled.',
        description:
            'Talk with your doctor, landlord, taxi driver, or plumber — your phone translates live, both ways, and helps you write polite messages in Spanish in seconds.',
        tint: 'bg-[#E3F2F1] text-[#14585A]',
    },
    {
        icon: FileText,
        title: 'Paperwork, decoded.',
        description:
            'Snap a photo of any letter, electricity bill, or government form in Spanish. Get a plain-English explanation of what it says and what to do next.',
        tint: 'bg-[#E3F2F1] text-[#14585A]',
    },
    {
        icon: Sun,
        title: 'More time for what you love.',
        description:
            'Plan trips to the coast or the Amazon, write your memoirs, bring old faded photos back to life, or surprise the grandkids with a personal story or song.',
        tint: 'bg-[#FCECE2] text-[#C85A20]',
    },
];

const WORK_FORMATS = [
    {
        icon: Home,
        title: 'Private lessons',
        subtitle: 'At your home, solo or as a couple, at your own pace.',
    },
    {
        icon: Users,
        title: 'Small-group workshops',
        subtitle: '6 to 10 people, 2–3 hours. Beginner and advanced levels.',
    },
    {
        icon: Mic,
        title: 'Talks for your club',
        subtitle: 'A friendly 45-minute introduction at your next meeting.',
    },
    {
        icon: Package,
        title: 'Lesson packages',
        subtitle: 'Book several hours and save. Fair local rates — no “gringo pricing”.',
    },
];

const WORKSHOP_TOPICS = [
    {
        icon: Compass,
        title: 'AI for daily life in Ecuador',
        description: 'Translation, paperwork, health appointments, shopping, and everyday errands.',
    },
    {
        icon: BookOpen,
        title: 'Tell your story',
        description: 'Memoirs, family history, restored old photos, and thoughtful gifts for the grandkids.',
    },
    {
        icon: ShieldCheck,
        title: 'Stay safe with AI',
        description: 'Spot scams, fake voices, and fake photos. Learn simple habits to protect your data.',
    },
    {
        icon: Sparkles,
        title: 'Custom topic for your group',
        description: 'Have a specific hobby, project, or question? We build the session around your group.',
    },
];

const CLUB_POINTS = [
    'Meeting minutes written for you, automatically',
    'Bilingual newsletters, posters, and event flyers',
    'Organized WhatsApp groups and member lists',
    'English ⇄ Spanish translation of your messages',
];

const FAQ_ITEMS = [
    {
        question: 'Do I need a computer?',
        answer: 'Not to start — your phone or tablet is enough, and that is how we work in workshops. If you have a laptop, AI can do even more for you, and I can show you how.',
    },
    {
        question: 'Is it complicated?',
        answer: 'Not at all. If you can send an email or a WhatsApp message, you can absolutely do this. No technical terms, no pressure, and plenty of time for questions.',
    },
    {
        question: 'Is it safe?',
        answer: 'Yes, when you know what to watch for. Privacy, data protection, and spotting scams or fake voices are built into every single lesson.',
    },
];

const ExpatsPage: React.FC = () => {
    const [copied, setCopied] = useState(false);
    const [videoPlaying, setVideoPlaying] = useState(false);

    const whatsappHref = getWhatsAppUrl(WHATSAPP_PREFILL);
    const videoId = extractYouTubeId(EXPATS_VIDEO_URL);

    useEffect(() => {
        const previousTitle = document.title;
        document.title = 'AI Lessons for Expats in Cuenca | IAya';
        window.scrollTo(0, 0);
        return () => {
            document.title = previousTitle;
        };
    }, []);

    const handleCopyNumber = async () => {
        try {
            await navigator.clipboard.writeText(WHATSAPP_DISPLAY);
            setCopied(true);
            setTimeout(() => setCopied(false), 2500);
        } catch {
            setCopied(false);
        }
    };

    return (
        <div
            className="min-h-screen bg-[#FAF6F0] text-[#1E3333] overflow-x-hidden"
            style={fontBody}
        >
            {/* ── HERO ────────────────────────────────────────────────── */}
            <section className="relative pt-32 pb-16 md:pt-40 md:pb-24 px-6 overflow-hidden">
                {/* Subtle flyer-inspired mountain line art */}
                <svg
                    aria-hidden="true"
                    viewBox="0 0 560 280"
                    className="hidden sm:block absolute top-16 -right-16 w-[440px] md:w-[540px] h-auto opacity-30 pointer-events-none select-none"
                    fill="none"
                >
                    <path
                        d="M90 220 C140 50, 390 40, 470 220"
                        stroke="#7BB8B7"
                        strokeWidth="3.5"
                        strokeLinecap="round"
                    />
                    <path
                        d="M60 250 L175 135 L235 190 L325 90 L440 215 L520 155"
                        stroke="#1E6C6E"
                        strokeWidth="3.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                    />
                    <circle cx="385" cy="245" r="7" stroke="#D96528" strokeWidth="3" />
                    <line x1="392" y1="245" x2="545" y2="245" stroke="#D96528" strokeWidth="3" />
                </svg>

                <div className="max-w-4xl mx-auto relative z-10">
                    <motion.div
                        initial={{ opacity: 0, y: 14 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5 }}
                    >
                        <p
                            className="inline-flex items-center gap-2 text-xs md:text-sm font-bold uppercase tracking-[0.16em] text-[#175B5D] bg-[#E3F2F1] px-4 py-1.5 rounded-full mb-6"
                            style={fontHeading}
                        >
                            AI Agency · Cuenca, Ecuador
                        </p>

                        <h1
                            className="text-4xl sm:text-5xl md:text-6xl font-extrabold leading-[1.08] tracking-tight text-[#113B3C]"
                            style={fontHeading}
                        >
                            Life in Cuenca,
                            <br />
                            <span className="text-[#D96528]">easier</span> with AI.
                        </h1>

                        <p className="mt-6 text-lg md:text-xl leading-relaxed text-[#2C4747] max-w-2xl">
                            Friendly, hands-on lessons in plain English — at your home, at your club,
                            or in a café. Just bring your phone.
                        </p>

                        <div className="mt-8 flex flex-col sm:flex-row sm:items-center gap-4">
                            <a
                                href={whatsappHref}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center justify-center gap-2.5 px-7 py-4 rounded-2xl bg-[#D96528] hover:bg-[#C0531C] text-white font-bold text-base md:text-lg shadow-lg shadow-[#D96528]/25 transition-all duration-200 hover:-translate-y-0.5 focus:outline-none focus-visible:ring-4 focus-visible:ring-[#D96528]/40"
                                style={fontHeading}
                            >
                                <MessageCircle size={22} aria-hidden="true" />
                                Chat with Joël on WhatsApp
                            </a>

                            <a
                                href="#formats"
                                className="inline-flex items-center justify-center gap-2 px-6 py-4 rounded-2xl bg-white hover:bg-[#F3ECE1] text-[#113B3C] font-semibold text-base border border-[#113B3C]/15 transition-colors duration-200"
                                style={fontHeading}
                            >
                                See how it works
                                <ArrowDown size={18} aria-hidden="true" />
                            </a>
                        </div>

                        <p className="mt-5 text-sm md:text-base font-bold text-[#175B5D]">
                            Zero jargon · Fair local rates — no “gringo pricing”
                        </p>
                    </motion.div>
                </div>
            </section>

            {/* ── 3 DAILY BENEFITS ────────────────────────────────────── */}
            <section className="py-12 md:py-16 px-6 bg-white/70 border-y border-[#113B3C]/8">
                <div className="max-w-4xl mx-auto">
                    <h2
                        className="text-2xl md:text-3xl font-bold text-[#113B3C] mb-8"
                        style={fontHeading}
                    >
                        What AI can actually do for you here
                    </h2>

                    <div className="space-y-6">
                        {DAILY_BENEFITS.map((item) => {
                            const Icon = item.icon;
                            return (
                                <div
                                    key={item.title}
                                    className="flex items-start gap-5 p-5 md:p-6 rounded-2xl bg-white border border-[#113B3C]/8 shadow-sm"
                                >
                                    <div
                                        className={`shrink-0 w-14 h-14 rounded-2xl flex items-center justify-center ${item.tint}`}
                                    >
                                        <Icon size={28} aria-hidden="true" />
                                    </div>
                                    <div>
                                        <h3
                                            className="text-xl font-bold text-[#113B3C]"
                                            style={fontHeading}
                                        >
                                            {item.title}
                                        </h3>
                                        <p className="mt-1.5 text-base md:text-[17px] leading-relaxed text-[#2C4747]">
                                            {item.description}
                                        </p>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* ── HOW WE WORK TOGETHER ────────────────────────────────── */}
            <section id="formats" className="py-16 md:py-20 px-6 scroll-mt-28">
                <div className="max-w-4xl mx-auto">
                    <h2
                        className="text-3xl md:text-4xl font-bold text-[#113B3C]"
                        style={fontHeading}
                    >
                        How we can work together
                    </h2>
                    <p className="mt-3 text-base md:text-lg text-[#2C4747]">
                        Choose the format that feels most comfortable for you.
                    </p>

                    <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-5">
                        {WORK_FORMATS.map((format) => {
                            const Icon = format.icon;
                            return (
                                <div
                                    key={format.title}
                                    className="p-6 rounded-2xl bg-white border border-[#113B3C]/12 shadow-sm hover:shadow-md hover:border-[#175B5D]/40 transition-all duration-200"
                                >
                                    <div className="w-11 h-11 rounded-xl bg-[#E3F2F1] text-[#14585A] flex items-center justify-center mb-4">
                                        <Icon size={22} aria-hidden="true" />
                                    </div>
                                    <h3
                                        className="text-xl font-bold text-[#175B5D]"
                                        style={fontHeading}
                                    >
                                        {format.title}
                                    </h3>
                                    <p className="mt-2 text-base md:text-[17px] leading-relaxed text-[#2C4747]">
                                        {format.subtitle}
                                    </p>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* ── POPULAR WORKSHOP TOPICS ─────────────────────────────── */}
            <section className="py-12 md:py-16 px-6 bg-[#F3ECE1]/65">
                <div className="max-w-4xl mx-auto">
                    <h2
                        className="text-2xl md:text-3xl font-bold text-[#113B3C] mb-8"
                        style={fontHeading}
                    >
                        Popular workshop topics
                    </h2>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                        {WORKSHOP_TOPICS.map((topic) => {
                            const Icon = topic.icon;
                            return (
                                <div key={topic.title} className="flex items-start gap-4">
                                    <div className="shrink-0 w-10 h-10 rounded-xl bg-[#FCECE2] text-[#C85A20] flex items-center justify-center mt-0.5">
                                        <Icon size={20} aria-hidden="true" />
                                    </div>
                                    <div>
                                        <h3
                                            className="text-lg font-bold text-[#C85A20]"
                                            style={fontHeading}
                                        >
                                            {topic.title}
                                        </h3>
                                        <p className="mt-1 text-base leading-relaxed text-[#2C4747]">
                                            {topic.description}
                                        </p>
                                    </div>
                                </div>
                            );
                        })}
                    </div>

                    {/* ── CLUBS, ASSOCIATIONS & FOUNDATIONS ──────────── */}
                    <div className="mt-12 p-7 md:p-9 rounded-3xl bg-[#E3F2F1] border border-[#175B5D]/15">
                        <h3
                            className="text-2xl md:text-[26px] font-bold text-[#113B3C]"
                            style={fontHeading}
                        >
                            For clubs, associations and foundations
                        </h3>
                        <p className="mt-2 text-base text-[#2C4747]">
                            Running a group takes time. AI can quietly take a lot of the paperwork off your shoulders:
                        </p>

                        <ul className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-3.5 text-base text-[#1E3333]">
                            {CLUB_POINTS.map((point) => (
                                <li key={point} className="flex items-start gap-2.5">
                                    <span className="shrink-0 mt-1.5 w-2 h-2 rounded-full bg-[#175B5D]" />
                                    <span>{point}</span>
                                </li>
                            ))}
                        </ul>

                        <p
                            className="mt-6 text-base font-bold text-[#14585A]"
                            style={fontHeading}
                        >
                            Special conditions for foundations and NGOs.
                        </p>
                    </div>
                </div>
            </section>

            {/* ── VIDEO SLOT (CONFIGURABLE YOUTUBE EMBED) ─────────────── */}
            <section id="video" className="py-16 md:py-20 px-6">
                <div className="max-w-4xl mx-auto">
                    <div className="text-center max-w-2xl mx-auto mb-8">
                        <h2
                            className="text-2xl md:text-3xl font-bold text-[#113B3C]"
                            style={fontHeading}
                        >
                            A quick look at what we can do together
                        </h2>
                        <p className="mt-2 text-base md:text-lg text-[#2C4747]">
                            {videoId
                                ? 'Press play to watch a short presentation.'
                                : 'I am recording a fresh video introduction right now — message me anytime on WhatsApp with your questions.'}
                        </p>
                    </div>

                    {videoId ? (
                        <div
                            className={`mx-auto rounded-3xl overflow-hidden shadow-xl border border-[#113B3C]/12 bg-[#113B3C] ${
                                EXPATS_VIDEO_ASPECT === '9/16'
                                    ? 'max-w-[360px] aspect-[9/16]'
                                    : 'max-w-3xl aspect-video'
                            }`}
                        >
                            {videoPlaying ? (
                                <iframe
                                    src={`https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&playsinline=1&rel=0`}
                                    title={EXPATS_VIDEO_TITLE}
                                    allow="autoplay; encrypted-media; picture-in-picture"
                                    allowFullScreen
                                    className="w-full h-full border-0"
                                />
                            ) : (
                                <button
                                    type="button"
                                    onClick={() => setVideoPlaying(true)}
                                    aria-label={`Play video: ${EXPATS_VIDEO_TITLE}`}
                                    className="group relative w-full h-full block cursor-pointer focus:outline-none focus-visible:ring-4 focus-visible:ring-[#D96528]"
                                >
                                    <img
                                        src={`https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`}
                                        alt={EXPATS_VIDEO_TITLE}
                                        loading="lazy"
                                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                                    />
                                    <div className="absolute inset-0 bg-[#113B3C]/30 group-hover:bg-[#113B3C]/20 transition-colors flex items-center justify-center">
                                        <span className="w-20 h-20 rounded-full bg-white text-[#D96528] flex items-center justify-center shadow-2xl transition-transform duration-300 group-hover:scale-110">
                                            <Play size={34} className="fill-current ml-1" aria-hidden="true" />
                                        </span>
                                    </div>
                                </button>
                            )}
                        </div>
                    ) : (
                        <div className="max-w-2xl mx-auto p-8 md:p-10 rounded-3xl bg-white border-2 border-dashed border-[#175B5D]/25 text-center shadow-sm">
                            <div className="w-16 h-16 rounded-2xl bg-[#FCECE2] text-[#D96528] flex items-center justify-center mx-auto mb-4">
                                <Video size={32} aria-hidden="true" />
                            </div>
                            <h3
                                className="text-xl font-bold text-[#113B3C]"
                                style={fontHeading}
                            >
                                Video presentation coming soon
                            </h3>
                            <p className="mt-2 text-base text-[#2C4747] max-w-md mx-auto">
                                In the meantime, I’m happy to answer any question directly or share a quick example over WhatsApp.
                            </p>
                            <a
                                href={whatsappHref}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="mt-6 inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#113B3C] hover:bg-[#175B5D] text-white font-semibold text-base transition-colors"
                                style={fontHeading}
                            >
                                <MessageCircle size={18} aria-hidden="true" />
                                Ask Joël a question
                            </a>
                        </div>
                    )}
                </div>
            </section>

            {/* ── ABOUT JOËL & FAQ ────────────────────────────────────── */}
            <section className="py-14 md:py-18 px-6 bg-white/75 border-t border-[#113B3C]/8">
                <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-12 items-start">
                    <div>
                        <h2
                            className="text-2xl md:text-3xl font-bold text-[#113B3C]"
                            style={fontHeading}
                        >
                            Hi, I’m Joël
                        </h2>
                        <p className="mt-4 text-base md:text-[17px] leading-relaxed text-[#2C4747]">
                            I’m the founder of <strong className="text-[#113B3C]">IAya</strong>, an AI agency
                            based right here in Cuenca. Almost 20 years in communication and the web,
                            photographer by training, and I speak English, Spanish, and French.
                        </p>
                        <p className="mt-3 text-base md:text-[17px] leading-relaxed text-[#2C4747]">
                            My job is to make AI simple, practical, and genuinely helpful in everyday life.
                            <strong className="text-[#113B3C]"> No jargon — promise.</strong>
                        </p>
                    </div>

                    <div>
                        <h2
                            className="text-2xl md:text-3xl font-bold text-[#113B3C]"
                            style={fontHeading}
                        >
                            Good to know
                        </h2>
                        <div className="mt-4 space-y-5">
                            {FAQ_ITEMS.map((item) => (
                                <div key={item.question}>
                                    <h3
                                        className="text-base md:text-lg font-bold text-[#113B3C]"
                                        style={fontHeading}
                                    >
                                        {item.question}
                                    </h3>
                                    <p className="mt-1 text-base leading-relaxed text-[#2C4747]">
                                        {item.answer}
                                    </p>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* ── FINAL CONTACT BAND ──────────────────────────────────── */}
            <section id="contact" className="py-16 md:py-20 px-6 bg-[#113B3C] text-white">
                <div className="max-w-4xl mx-auto text-center">
                    <p
                        className="text-sm font-bold uppercase tracking-[0.16em] text-[#F5A87E] mb-3"
                        style={fontHeading}
                    >
                        Cuenca, Ecuador · Fair local rates
                    </p>
                    <h2
                        className="text-3xl md:text-4xl font-bold leading-tight"
                        style={fontHeading}
                    >
                        Let’s find the format that suits you best.
                    </h2>
                    <p className="mt-4 text-base md:text-lg text-[#D5E6E6] max-w-xl mx-auto">
                        Send me a friendly message on WhatsApp. Tell me if you’re interested in a private
                        lesson, a small-group workshop, or a talk for your club.
                    </p>

                    <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
                        <a
                            href={whatsappHref}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-2xl bg-[#D96528] hover:bg-[#C0531C] text-white font-bold text-lg shadow-xl transition-all duration-200 hover:-translate-y-0.5 focus:outline-none focus-visible:ring-4 focus-visible:ring-white/40"
                            style={fontHeading}
                        >
                            <MessageCircle size={22} aria-hidden="true" />
                            WhatsApp {WHATSAPP_DISPLAY}
                        </a>

                        <button
                            type="button"
                            onClick={handleCopyNumber}
                            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-4 rounded-2xl bg-white/10 hover:bg-white/20 text-white font-semibold text-base border border-white/20 transition-colors cursor-pointer"
                            style={fontHeading}
                        >
                            {copied ? (
                                <>
                                    <Check size={18} aria-hidden="true" />
                                    Number copied!
                                </>
                            ) : (
                                <>
                                    <Copy size={18} aria-hidden="true" />
                                    Copy number
                                </>
                            )}
                        </button>
                    </div>

                    <p className="mt-6 text-sm text-[#B7D2D2]">
                        No “gringo pricing” · Private lessons, small groups &amp; club talks
                    </p>
                </div>
            </section>
        </div>
    );
};

export default ExpatsPage;
