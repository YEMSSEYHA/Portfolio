import React from 'react';
import { FaFacebook, FaGithub, FaTelegramPlane, FaTiktok } from 'react-icons/fa';
import { ArrowUp } from 'lucide-react';
import { Link, animateScroll as scroll } from 'react-scroll';
import { useTheme } from '../context/ThemeContext';

export default function Footer() {
    const { isDark } = useTheme();

    const scrollToTop = () => {
        scroll.scrollToTop({ duration: 600, smooth: true });
    };

    const navLinks = [
        { name: "Home", id: "home" },
        { name: "About", id: "about" },
        { name: "Skills", id: "skill" },
        { name: "Projects", id: "project" },
        { name: "Services", id: "services" },
        { name: "Contact", id: "contact" }
    ];

    const socials = [
        { icon: FaGithub, href: "https://github.com/seyhayem", label: "GitHub", hover: isDark ? "hover:text-white hover:border-slate-500" : "hover:text-black hover:border-slate-400" },
        { icon: FaTelegramPlane, href: "https://t.me/SEYHACAMBO", label: "Telegram", hover: "hover:text-sky-500 hover:border-sky-500" },
        { icon: FaFacebook, href: "https://www.facebook.com/share/18sWSkcqew/?mibextid=wwXIfr", label: "Facebook", hover: "hover:text-blue-500 hover:border-blue-500" },
        { icon: FaTiktok, href: "https://www.tiktok.com/@puha077?_r=1&_t=ZS-96ZbN9P9DUe", label: "TikTok", hover: "hover:text-pink-500 hover:border-pink-500" }
    ];

    return (
        <footer className={`relative border-t pt-16 pb-12 px-4 sm:px-6 lg:px-8 overflow-hidden transition-colors duration-300 ${
            isDark ? 'bg-[#050914] text-slate-400 border-slate-900' : 'bg-slate-100 text-slate-600 border-slate-200'
        }`}>
            {/* Top decorative gradient line */}
            <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-cyan-500/40 to-transparent"></div>

            <div className="max-w-6xl mx-auto">

                <div className={`grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b ${
                    isDark ? 'border-slate-800/80' : 'border-slate-200'
                }`}>

                    {/* Col 1: Brand & Bio */}
                    <div className="md:col-span-5 text-center md:text-left">
                        <div className="flex items-center justify-center md:justify-start gap-2.5 mb-3">
                            <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-cyan-500 to-blue-600 flex items-center justify-center text-white font-bold text-sm shadow-md shadow-cyan-500/20">
                                S
                            </div>
                            <span className={`text-xl font-bold font-heading tracking-tight ${
                                isDark ? 'text-white' : 'text-slate-900'
                            }`}>
                                YEM <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-600">SEYHA</span>
                            </span>
                        </div>
                        <p className={`text-sm leading-relaxed max-w-sm mx-auto md:mx-0 mb-6 ${
                            isDark ? 'text-slate-400' : 'text-slate-600'
                        }`}>
                            Frontend Developer & UI/UX Designer dedicated to building high-quality, aesthetic, and responsive web experiences.
                        </p>
                        <div className="flex items-center justify-center md:justify-start gap-2.5">
                            {socials.map((s, idx) => (
                                <a
                                    key={idx}
                                    href={s.href}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    title={s.label}
                                    className={`w-9 h-9 rounded-xl border flex items-center justify-center transition-all duration-200 hover:scale-110 ${s.hover} ${
                                        isDark
                                            ? 'bg-slate-900 border-slate-800 text-slate-400'
                                            : 'bg-white border-slate-200 text-slate-600 shadow-xs'
                                    }`}
                                >
                                    <s.icon size={16} />
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Col 2: Quick Links */}
                    <div className="md:col-span-3 text-center md:text-left">
                        <h4 className={`font-heading font-semibold text-sm uppercase tracking-wider mb-4 ${
                            isDark ? 'text-white' : 'text-slate-900'
                        }`}>
                            Navigation
                        </h4>
                        <ul className="space-y-2 text-sm">
                            {navLinks.map((link) => (
                                <li key={link.id}>
                                    <Link
                                        to={link.id}
                                        smooth={true}
                                        duration={500}
                                        offset={-80}
                                        className={`transition cursor-pointer ${
                                            isDark ? 'text-slate-400 hover:text-cyan-400' : 'text-slate-600 hover:text-cyan-600'
                                        }`}
                                    >
                                        {link.name}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Col 3: Location & Contact Summary */}
                    <div className="md:col-span-4 text-center md:text-left">
                        <h4 className={`font-heading font-semibold text-sm uppercase tracking-wider mb-4 ${
                            isDark ? 'text-white' : 'text-slate-900'
                        }`}>
                            Contact Info
                        </h4>
                        <div className="space-y-2 text-sm">
                            <p>
                                <span className={isDark ? "text-slate-300 font-medium" : "text-slate-700 font-medium"}>Email: </span> 
                                <a href="mailto:seyhafk900@gmail.com" className="text-cyan-500 hover:underline transition">
                                    seyhafk900@gmail.com
                                </a>
                            </p>
                            <p>
                                <span className={isDark ? "text-slate-300 font-medium" : "text-slate-700 font-medium"}>Telegram: </span>
                                <a href="https://t.me/SEYHACAMBO" target="_blank" rel="noopener noreferrer" className="text-cyan-500 hover:underline transition">
                                    @SEYHACAMBO
                                </a>
                            </p>
                            <p>
                                <span className={isDark ? "text-slate-300 font-medium" : "text-slate-700 font-medium"}>Location: </span> 
                                Siem Reap, Cambodia
                            </p>
                            <p>
                                <span className={isDark ? "text-slate-300 font-medium" : "text-slate-700 font-medium"}>Education: </span> 
                                University of South-East Asia
                            </p>
                        </div>
                    </div>

                </div>

                {/* Bottom Bar: Copyright & Back to Top */}
                <div className={`pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-center sm:text-left ${
                    isDark ? 'text-slate-500' : 'text-slate-500'
                }`}>
                    <p>
                        © {new Date().getFullYear()} Yem Seyha. All rights reserved. Built with React & Tailwind CSS.
                    </p>

                    <button
                        onClick={scrollToTop}
                        className={`flex items-center gap-2 px-4 py-2 rounded-xl border transition cursor-pointer ${
                            isDark
                                ? 'bg-slate-900 hover:bg-slate-800 text-slate-400 hover:text-cyan-400 border-slate-800'
                                : 'bg-white hover:bg-slate-50 text-slate-700 hover:text-cyan-600 border-slate-200 shadow-xs'
                        }`}
                    >
                        <span>Back to top</span>
                        <ArrowUp size={14} />
                    </button>
                </div>

            </div>
        </footer>
    );
}