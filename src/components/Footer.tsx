import React from 'react';
import { motion } from 'framer-motion';
import { Youtube, Instagram, Mail, MessageCircle } from 'lucide-react';
import logo from '../assets/topnav_IAya.png';

// Lucide n'a pas d'icone TikTok : SVG maison (logo simplifie)
const TikTokIcon = ({ size = 20 }: { size?: number }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z" />
    </svg>
);

interface FooterProps {
    activeLang: string;
}

const Footer: React.FC<FooterProps> = ({ activeLang }) => {
    const socialLinks = [
        {
            icon: <MessageCircle size={20} />,
            label: 'WhatsApp',
            href: 'https://wa.me/593991455770',
            color: 'hover:text-[#25D366]'
        },
        {
            icon: <Mail size={20} />,
            label: 'Email',
            href: 'mailto:joel@iaya.cloud',
            color: 'hover:text-iaya-turquoise'
        },
        {
            icon: <Youtube size={20} />,
            label: 'YouTube',
            href: 'https://www.youtube.com/@IAyaCloud',
            color: 'hover:text-[#FF0000]'
        },
        {
            icon: <Instagram size={20} />,
            label: 'Instagram',
            href: 'https://instagram.com/iaya.cuenca',
            color: 'hover:text-[#E1306C]'
        },
        {
            icon: <TikTokIcon size={20} />,
            label: 'TikTok',
            href: 'https://www.tiktok.com/@iayacloud',
            color: 'hover:text-[#25F4EE]'
        }
    ];

    const signature = {
        ES: "Hecho con amor y cariño por",
        EN: "Made with love and care by",
        FR: "Fait avec amour et passion par"
    }[activeLang as 'ES' | 'EN' | 'FR'] || "Hecho con amor y cariño por";

    return (
        <footer className="py-20 bg-iaya-bg border-t border-white/5 relative overflow-hidden">
            {/* Subtle glow background */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-4xl h-px bg-gradient-to-r from-transparent via-iaya-ocre/20 to-transparent" />

            <div className="max-w-7xl mx-auto px-8 flex flex-col items-center gap-12 relative z-10">

                {/* Social Links Row */}
                <div className="flex flex-wrap justify-center gap-6 md:gap-12">
                    {socialLinks.map((link, idx) => (
                        <motion.a
                            key={idx}
                            href={link.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            initial={{ opacity: 0, y: 10 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: idx * 0.1 }}
                            className={`flex items-center gap-3 text-white/40 transition-all duration-300 ${link.color} group`}
                        >
                            <div className="p-3 rounded-full bg-white/5 border border-white/5 group-hover:border-current group-hover:bg-white/10 transition-all duration-500">
                                {link.icon}
                            </div>
                            <span className="font-outfit font-bold text-xs uppercase tracking-[0.2em]">{link.label}</span>
                        </motion.a>
                    ))}
                </div>

                {/* Divider */}
                <div className="w-24 h-px bg-white/10" />

                {/* Logo & Signature */}
                <div className="flex flex-col items-center gap-6">
                    <p className="text-white/20 text-[10px] uppercase tracking-[0.3em] font-medium">
                        {signature}
                    </p>
                    <motion.a
                        href="https://iaya.cloud"
                        className="group"
                        target="_blank"
                        rel="noopener noreferrer"
                        whileHover={{ scale: 1.05 }}
                    >
                        <img
                            src={logo}
                            alt="IAya Agency"
                            className="h-8 w-auto grayscale opacity-40 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-700"
                        />
                    </motion.a>
                </div>

                <p className="text-white/10 text-[9px] font-inter uppercase tracking-widest mt-4">
                    © {new Date().getFullYear()} IAya Agency. All rights reserved.
                </p>
            </div>

            {/* Cinematic background blobs */}
            <div className="absolute -bottom-24 -left-24 w-64 h-64 bg-iaya-ocre/5 blur-[100px] rounded-full pointer-events-none" />
            <div className="absolute -bottom-24 -right-24 w-64 h-64 bg-iaya-turquoise/5 blur-[100px] rounded-full pointer-events-none" />
        </footer>
    );
};

export default Footer;
