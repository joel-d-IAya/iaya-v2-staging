import React from 'react';
import { Play } from 'lucide-react';

const YOUTUBE_ID_REGEX = /^[a-zA-Z0-9_-]{11}$/;

/**
 * Extrait l'identifiant d'une video YouTube depuis les 3 formats courants :
 * - https://www.youtube.com/shorts/<ID>
 * - https://www.youtube.com/watch?v=<ID>
 * - https://youtu.be/<ID>
 * Retourne null si l'URL est invalide.
 */
export function extractYouTubeId(rawUrl: string | null | undefined): string | null {
    if (!rawUrl || typeof rawUrl !== 'string') return null;
    const trimmed = rawUrl.trim();
    if (!trimmed) return null;

    let parsed: URL;
    try {
        parsed = new URL(trimmed);
    } catch {
        return null;
    }

    const host = parsed.hostname.replace(/^www\./, '').toLowerCase();
    let candidate: string | null = null;

    if (host === 'youtu.be') {
        candidate = parsed.pathname.split('/').filter(Boolean)[0] ?? null;
    } else if (host === 'youtube.com' || host === 'm.youtube.com' || host === 'youtube-nocookie.com') {
        const segments = parsed.pathname.split('/').filter(Boolean);
        if (segments[0] === 'shorts' || segments[0] === 'embed' || segments[0] === 'v') {
            candidate = segments[1] ?? null;
        } else if (segments[0] === 'watch' || parsed.searchParams.has('v')) {
            candidate = parsed.searchParams.get('v');
        }
    }

    return candidate && YOUTUBE_ID_REGEX.test(candidate) ? candidate : null;
}

interface ShortEmbedProps {
    videoId: string;
    title: string;
    isPlaying: boolean;
    onPlay: () => void;
    playAriaLabel?: string;
}

const ShortEmbed: React.FC<ShortEmbedProps> = ({
    videoId,
    title,
    isPlaying,
    onPlay,
    playAriaLabel,
}) => {
    const thumbnailUrl = `https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`;
    const embedUrl = `https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&playsinline=1&rel=0`;
    const accessibleTitle = title || 'YouTube Short IAya';

    return (
        <div className="relative w-full aspect-[9/16] rounded-2xl overflow-hidden bg-black/60 border border-white/10 shadow-xl">
            {isPlaying ? (
                <iframe
                    src={embedUrl}
                    title={accessibleTitle}
                    allow="autoplay; encrypted-media; picture-in-picture"
                    allowFullScreen
                    className="w-full h-full border-0"
                />
            ) : (
                <button
                    type="button"
                    onClick={onPlay}
                    aria-label={playAriaLabel || accessibleTitle}
                    className="group relative w-full h-full block text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-iaya-turquoise cursor-pointer"
                >
                    <img
                        src={thumbnailUrl}
                        alt={accessibleTitle}
                        loading="lazy"
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent transition-opacity duration-300 group-hover:from-black/60" />

                    {/* Play Button */}
                    <div className="absolute inset-0 flex items-center justify-center">
                        <span className="w-16 h-16 rounded-full bg-white/95 text-black flex items-center justify-center shadow-2xl transition-transform duration-300 group-hover:scale-110 group-active:scale-95">
                            <Play size={28} className="fill-current ml-1" aria-hidden="true" />
                        </span>
                    </div>

                    {title && (
                        <div className="absolute inset-x-0 bottom-0 p-4">
                            <p className="font-outfit font-semibold text-sm text-white line-clamp-2 drop-shadow">
                                {title}
                            </p>
                        </div>
                    )}
                </button>
            )}
        </div>
    );
};

export default ShortEmbed;
