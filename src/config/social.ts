export type SocialNetworkId = 'youtube' | 'tiktok' | 'instagram' | 'facebook' | 'linkedin';

export interface SocialNetwork {
    id: SocialNetworkId;
    name: string;
    url: string;
    handle: string;
    enabled: boolean;
    hoverColorClass: string;
    accentBgClass: string;
    accentBorderClass: string;
}

export const WHATSAPP_NUMBER = '593991455770';
export const CONTACT_EMAIL = 'joel@iaya.cloud';
export const YOUTUBE_SHORTS_URL = 'https://www.youtube.com/@IAyacloud/shorts';

export const getWhatsAppUrl = (message?: string): string => {
    const base = `https://wa.me/${WHATSAPP_NUMBER}`;
    return message ? `${base}?text=${encodeURIComponent(message)}` : base;
};

export const SOCIAL_NETWORKS: SocialNetwork[] = [
    {
        id: 'youtube',
        name: 'YouTube',
        url: 'https://www.youtube.com/@IAyacloud',
        handle: '@IAyacloud',
        enabled: true,
        hoverColorClass: 'hover:text-[#FF0000]',
        accentBgClass: 'bg-[#FF0000]/15 text-[#FF4D4D]',
        accentBorderClass: 'hover:border-[#FF0000]/50',
    },
    {
        id: 'tiktok',
        name: 'TikTok',
        url: 'https://www.tiktok.com/@iayacloud',
        handle: '@iayacloud',
        enabled: true,
        hoverColorClass: 'hover:text-[#25F4EE]',
        accentBgClass: 'bg-[#25F4EE]/15 text-[#25F4EE]',
        accentBorderClass: 'hover:border-[#25F4EE]/50',
    },
    {
        id: 'instagram',
        name: 'Instagram',
        url: 'https://www.instagram.com/iaya.cuenca',
        handle: '@iaya.cuenca',
        enabled: true,
        hoverColorClass: 'hover:text-[#E1306C]',
        accentBgClass: 'bg-[#E1306C]/15 text-[#F45B93]',
        accentBorderClass: 'hover:border-[#E1306C]/50',
    },
    {
        id: 'facebook',
        name: 'Facebook',
        url: 'https://www.facebook.com/IAyaCuenca',
        handle: 'IAyaCuenca',
        enabled: true,
        hoverColorClass: 'hover:text-[#1877F2]',
        accentBgClass: 'bg-[#1877F2]/15 text-[#4B96FF]',
        accentBorderClass: 'hover:border-[#1877F2]/50',
    },
    {
        id: 'linkedin',
        name: 'LinkedIn',
        url: '',
        handle: '',
        enabled: false,
        hoverColorClass: 'hover:text-[#0A66C2]',
        accentBgClass: 'bg-[#0A66C2]/15 text-[#3B8CE2]',
        accentBorderClass: 'hover:border-[#0A66C2]/50',
    },
];

export const ACTIVE_SOCIAL_NETWORKS = SOCIAL_NETWORKS.filter((n) => n.enabled);
