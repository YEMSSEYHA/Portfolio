import React from 'react';
import { FaFacebook, FaGithub, FaTelegramPlane, FaTiktok } from 'react-icons/fa';
import { Link } from 'react-scroll';
import { ArrowRight, Code2, Layers } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

export default function Home() {
    const { isDark } = useTheme();

    const socialLinks = [
        {
            icon: FaGithub,
            href: "https://github.com/seyhayem",
            label: "GitHub",
            color: isDark ? "hover:text-white hover:border-white/40 hover:bg-white/10" : "hover:text-black hover:border-slate-400 hover:bg-slate-100"
        },
        {
            icon: FaTelegramPlane,
            href: "https://t.me/SEYHACAMBO",
            label: "Telegram",
            color: "hover:text-sky-500 hover:border-sky-500/40 hover:bg-sky-500/10"
        },
        {
            icon: FaFacebook,
            href: "https://www.facebook.com/share/18sWSkcqew/?mibextid=wwXIfr",
            label: "Facebook",
            color: "hover:text-blue-500 hover:border-blue-500/40 hover:bg-blue-500/10"
        },
        {
            icon: FaTiktok,
            href: "https://www.tiktok.com/@puha077?_r=1&_t=ZS-96ZbN9P9DUe",
            label: "TikTok",
            color: "hover:text-pink-500 hover:border-pink-500/40 hover:bg-pink-500/10"
        }
    ];

    return (
        <section className="relative min-h-[calc(100vh-80px)] flex items-center justify-center py-16 md:py-24 px-4 sm:px-6 lg:px-8 overflow-hidden transition-colors duration-300">
            {/* Ambient Lighting & Background Grids */}
            <div className={`absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[550px] h-[550px] rounded-full blur-3xl pointer-events-none ${
                isDark ? 'bg-gradient-to-tr from-cyan-500/15 via-blue-600/10 to-transparent' : 'bg-gradient-to-tr from-cyan-400/20 via-blue-400/15 to-transparent'
            }`}></div>
            <div className={`absolute top-1/3 -right-20 w-80 h-80 rounded-full blur-3xl pointer-events-none ${
                isDark ? 'bg-indigo-500/10' : 'bg-indigo-300/20'
            }`}></div>
            <div className={`absolute inset-0 opacity-[0.06] bg-[radial-gradient(#38bdf8_1px,transparent_1px)] bg-[size:24px_24px] pointer-events-none`}></div>

            <div className="max-w-6xl w-full mx-auto flex flex-col-reverse lg:flex-row items-center justify-between gap-12 lg:gap-16 relative z-10">

                {/* Left Side: Content */}
                <div className="flex-1 text-center lg:text-left max-w-2xl">
                    
                    {/* Status Badge */}
                    <div className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold tracking-wide uppercase mb-6 shadow-sm ${
                        isDark 
                            ? 'bg-slate-900/80 border border-cyan-500/30 text-cyan-300' 
                            : 'bg-white border border-cyan-500/40 text-cyan-600 shadow-cyan-500/5'
                    }`}>
                        <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
                        Available for Freelance & Projects
                    </div>

                    {/* Main Headings */}
                    <h1 className={`text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight mb-4 leading-tight font-heading ${
                        isDark ? 'text-white' : 'text-slate-900'
                    }`}>
                        Hi, I'm <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-sky-400 to-blue-600">Yem Seyha</span>
                    </h1>

                    <h2 className={`text-xl sm:text-2xl md:text-3xl font-semibold tracking-wide mb-6 flex flex-wrap items-center justify-center lg:justify-start gap-2 ${
                        isDark ? 'text-slate-300' : 'text-slate-700'
                    }`}>
                        <span>Creative</span>
                        <span className={`px-2.5 py-0.5 rounded-md font-mono border ${
                            isDark 
                                ? 'bg-gradient-to-r from-cyan-500/20 to-blue-500/20 text-cyan-400 border-cyan-500/30' 
                                : 'bg-cyan-50 text-cyan-700 border-cyan-200'
                        }`}>
                            Frontend Developer
                        </span>
                        <span>& Designer</span>
                    </h2>

                    {/* Description */}
                    <p className={`text-base sm:text-lg leading-relaxed mb-8 max-w-xl mx-auto lg:mx-0 ${
                        isDark ? 'text-slate-400' : 'text-slate-600'
                    }`}>
                        Crafting responsive web applications with modern technologies like <span className={isDark ? "text-slate-200 font-medium" : "text-slate-800 font-medium"}>React</span>, <span className={isDark ? "text-slate-200 font-medium" : "text-slate-800 font-medium"}>Tailwind CSS</span>, and clean UI/UX in <span className={isDark ? "text-slate-200 font-medium" : "text-slate-800 font-medium"}>Figma</span>. Focused on performance, visual elegance, and intuitive user experiences.
                    </p>

                    {/* Action Buttons & Socials */}
                    <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 mb-10">
                        <Link
                            to="project"
                            smooth={true}
                            duration={500}
                            offset={-80}
                            className="w-full sm:w-auto flex items-center justify-center gap-2 bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white font-medium px-7 py-3 rounded-xl shadow-lg shadow-cyan-500/25 hover:shadow-cyan-500/40 hover:-translate-y-0.5 transition-all cursor-pointer text-sm"
                        >
                            <span>Explore Projects</span>
                            <ArrowRight size={16} />
                        </Link>

                        <Link
                            to="contact"
                            smooth={true}
                            duration={500}
                            offset={-80}
                            className={`w-full sm:w-auto flex items-center justify-center gap-2 font-medium px-7 py-3 rounded-xl border transition-all cursor-pointer text-sm ${
                                isDark
                                    ? 'bg-slate-900/80 hover:bg-slate-800 text-slate-200 hover:text-white border-slate-700/80'
                                    : 'bg-white hover:bg-slate-100 text-slate-700 hover:text-slate-900 border-slate-300 shadow-sm'
                            }`}
                        >
                            <span>Contact Me</span>
                        </Link>
                    </div>

                    {/* Social Media Strip */}
                    <div className="flex items-center justify-center lg:justify-start gap-3">
                        <span className={`text-xs font-semibold uppercase tracking-wider mr-2 ${
                            isDark ? 'text-slate-500' : 'text-slate-400'
                        }`}>
                            Connect:
                        </span>
                        {socialLinks.map((social, idx) => (
                            <a
                                key={idx}
                                href={social.href}
                                target="_blank"
                                rel="noopener noreferrer"
                                title={social.label}
                                className={`w-10 h-10 rounded-xl flex items-center justify-center border transition-all duration-300 shadow-sm ${social.color} hover:scale-110 ${
                                    isDark
                                        ? 'bg-slate-900/80 border-slate-800 text-slate-400'
                                        : 'bg-white border-slate-200 text-slate-600 shadow-sm'
                                }`}
                            >
                                <social.icon size={18} />
                            </a>
                        ))}
                    </div>

                </div>

                {/* Right Side: Clean & Modern Portrait Card */}
                <div className="flex-1 flex justify-center items-center relative">
                    <div className="relative group">

                        {/* Soft Ambient Glow Halo behind the card */}
                        <div className={`absolute -inset-4 rounded-[36px] blur-2xl transition-opacity duration-700 ${
                            isDark 
                                ? 'bg-gradient-to-tr from-cyan-500/25 via-blue-600/20 to-indigo-600/20 opacity-60 group-hover:opacity-90' 
                                : 'bg-gradient-to-tr from-cyan-400/30 via-blue-400/25 to-indigo-400/20 opacity-70 group-hover:opacity-100'
                        }`}></div>

                        {/* Outer Glass Frame */}
                        <div className={`relative rounded-[32px] p-2 border shadow-2xl backdrop-blur-xl transition-colors duration-300 ${
                            isDark
                                ? 'bg-gradient-to-b from-slate-700/50 via-slate-800/40 to-slate-900/90 border-slate-700/60'
                                : 'bg-gradient-to-b from-white/90 via-slate-50/80 to-slate-100/90 border-slate-200/90'
                        }`}>
                            {/* Portrait Image Container */}
                            <div className="w-64 sm:w-72 md:w-80 aspect-[4/5] rounded-[24px] overflow-hidden bg-slate-950 relative">
                                <img
                                    src="/Yem-Seyha.jpg"
                                    alt="Yem Seyha"
                                    className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105 filter brightness-105 contrast-105"
                                    onError={(e) => {
                                        e.currentTarget.src = "/2.JPG";
                                    }}
                                />
                                {/* Subtle inner rim lighting */}
                                <div className="absolute inset-0 ring-1 ring-inset ring-white/10 rounded-[24px] pointer-events-none"></div>
                            </div>
                        </div>

                        {/* Floating Tech Badge 1: React & Frontend (Top Right) */}
                        <div className={`absolute -top-3 -right-3 sm:-right-6 backdrop-blur-xl border px-3.5 py-2.5 rounded-2xl flex items-center gap-3 shadow-xl animate-float transition-colors ${
                            isDark
                                ? 'bg-slate-900/95 border-cyan-500/30 shadow-black/50'
                                : 'bg-white/95 border-cyan-500/40 shadow-slate-300/60'
                        }`}>
                            <div className="w-8 h-8 rounded-xl bg-cyan-500/15 flex items-center justify-center text-cyan-500 border border-cyan-500/20">
                                <Code2 size={18} />
                            </div>
                            <div className="text-left">
                                <p className={`text-[10px] uppercase font-semibold tracking-wider ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>Frontend</p>
                                <p className={`text-xs font-bold ${isDark ? 'text-white' : 'text-slate-900'}`}>React Developer</p>
                            </div>
                        </div>

                        {/* Floating Tech Badge 2: UI/UX Design (Bottom Left) */}
                        <div className={`absolute -bottom-3 -left-3 sm:-left-6 backdrop-blur-xl border px-3.5 py-2.5 rounded-2xl flex items-center gap-3 shadow-xl animate-float [animation-delay:2s] transition-colors ${
                            isDark
                                ? 'bg-slate-900/95 border-blue-500/30 shadow-black/50'
                                : 'bg-white/95 border-blue-500/40 shadow-slate-300/60'
                        }`}>
                            <div className="w-8 h-8 rounded-xl bg-blue-500/15 flex items-center justify-center text-blue-500 border border-blue-500/20">
                                <Layers size={18} />
                            </div>
                            <div className="text-left">
                                <p className={`text-[10px] uppercase font-semibold tracking-wider ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>Design</p>
                                <p className={`text-xs font-bold ${isDark ? 'text-white' : 'text-slate-900'}`}>UI/UX & Figma</p>
                            </div>
                        </div>

                    </div>
                </div>

            </div>
        </section>
    );
}