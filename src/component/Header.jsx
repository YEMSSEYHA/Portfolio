import React, { useState, useEffect } from 'react';
import { Link } from 'react-scroll';
import { Menu, X, Send, Sun, Moon } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

export default function Header() {
    const [scrolled, setScrolled] = useState(false);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const { isDark, toggleTheme } = useTheme();

    useEffect(() => {
        const handleScroll = () => {
            if (window.scrollY > 20) {
                setScrolled(true);
            } else {
                setScrolled(false);
            }
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const sections = [
        { name: "Home", id: "home" },
        { name: "About", id: "about" },
        { name: "Skills", id: "skill" },
        { name: "Projects", id: "project" },
        { name: "Services", id: "services" },
        { name: "Contact", id: "contact" }
    ];

    return (
        <header
            className={`sticky top-0 z-50 transition-all duration-300 ${scrolled
                    ? isDark
                        ? 'bg-[#070d19]/90 backdrop-blur-xl border-b border-slate-800/80 shadow-lg shadow-black/20 py-3'
                        : 'bg-white/90 backdrop-blur-xl border-b border-slate-200 shadow-sm py-3'
                    : isDark
                        ? 'bg-[#070d19]/70 backdrop-blur-md border-b border-slate-800/40 py-4'
                        : 'bg-white/70 backdrop-blur-md border-b border-slate-200/60 py-4'
                }`}
        >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center">
                {/* Logo */}
                <Link
                    to="home"
                    smooth={true}
                    duration={500}
                    className="flex items-center gap-2.5 cursor-pointer group"
                >
                    {/* <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-cyan-500 via-blue-600 to-indigo-600 flex items-center justify-center text-white font-black text-xl shadow-md shadow-cyan-500/20 group-hover:scale-105 transition-transform">
                        S
                    </div> */}
                    <div className="flex flex-col">
                        <span className={`text-xl font-bold tracking-tight font-heading ${isDark ? 'text-white' : 'text-slate-900'}`}>
                            YEM <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-600">SEYHA</span>
                        </span>
                        <span className="text-[10px] tracking-widest uppercase text-cyan-500 font-semibold flex items-center gap-1.5">
                            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-ping"></span>
                            Web Developer
                        </span>
                    </div>
                </Link>

                {/* Desktop Nav */}
                <nav className={`hidden md:flex items-center gap-1 lg:gap-2 px-4 py-1.5 rounded-full transition-colors ${isDark
                        ? 'bg-slate-900/60 border border-slate-800/80 shadow-inner'
                        : 'bg-slate-100/80 border border-slate-200/80 shadow-inner'
                    }`}>
                    {sections.map((section) => (
                        <Link
                            key={section.id}
                            to={section.id}
                            spy={true}
                            smooth={true}
                            duration={500}
                            offset={-80}
                            activeClass={
                                isDark
                                    ? "text-cyan-400 bg-slate-800/90 shadow-sm"
                                    : "text-cyan-600 bg-white shadow-sm"
                            }
                            className={`px-3.5 py-1.5 rounded-full text-xs lg:text-sm font-medium transition-all cursor-pointer ${isDark
                                    ? 'text-slate-300 hover:text-white hover:bg-slate-800/50'
                                    : 'text-slate-600 hover:text-slate-900 hover:bg-white/60'
                                }`}
                        >
                            {section.name}
                        </Link>
                    ))}
                </nav>

                {/* Right CTA & Theme Toggle */}
                <div className="hidden md:flex items-center gap-3">
                    {/* Theme Toggle Button */}
                    <button
                        onClick={toggleTheme}
                        aria-label="Toggle Theme"
                        title={isDark ? "Switch to Light Mode" : "Switch to Dark Mode"}
                        className={`p-2 rounded-xl transition-all duration-300 flex items-center justify-center border cursor-pointer ${isDark
                                ? 'bg-slate-900/80 border-slate-800 text-amber-300 hover:bg-slate-800 hover:scale-105'
                                : 'bg-slate-100 border-slate-200 text-indigo-600 hover:bg-slate-200 hover:scale-105'
                            }`}
                    >
                        {isDark ? (
                            <Sun size={18} className="transition-transform duration-300 hover:rotate-45" />
                        ) : (
                            <Moon size={18} className="transition-transform duration-300 hover:-rotate-12" />
                        )}
                    </button>

                    <Link
                        to="contact"
                        smooth={true}
                        duration={500}
                        offset={-80}
                        className="flex items-center gap-2 px-5 py-2 rounded-full text-xs font-semibold bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white shadow-md shadow-cyan-500/20 hover:shadow-cyan-500/40 hover:-translate-y-0.5 transition-all cursor-pointer"
                    >
                        <Send size={14} />
                        <span>Hire Me</span>
                    </Link>
                </div>

                {/* Mobile Menu & Theme Button */}
                <div className="md:hidden flex items-center gap-2">
                    <button
                        onClick={toggleTheme}
                        aria-label="Toggle Theme"
                        className={`p-2 rounded-xl border transition ${isDark
                                ? 'bg-slate-900 border-slate-800 text-amber-300'
                                : 'bg-slate-100 border-slate-200 text-indigo-600'
                            }`}
                    >
                        {isDark ? <Sun size={19} /> : <Moon size={19} />}
                    </button>

                    <button
                        onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                        aria-label="Toggle Menu"
                        className={`p-2 rounded-xl border transition ${isDark
                                ? 'bg-slate-900 border-slate-800 text-slate-300 hover:text-white'
                                : 'bg-slate-100 border-slate-200 text-slate-700 hover:text-black'
                            }`}
                    >
                        {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
                    </button>
                </div>
            </div>

            {/* Mobile Dropdown Menu */}
            {mobileMenuOpen && (
                <div className={`md:hidden px-6 py-6 border-b transition-all duration-300 ${isDark
                        ? 'bg-[#0a1224]/95 backdrop-blur-2xl border-slate-800 text-slate-300'
                        : 'bg-white/95 backdrop-blur-2xl border-slate-200 text-slate-700 shadow-xl'
                    }`}>
                    <div className="flex flex-col gap-2.5">
                        {sections.map((section) => (
                            <Link
                                key={section.id}
                                to={section.id}
                                smooth={true}
                                duration={500}
                                offset={-80}
                                onClick={() => setMobileMenuOpen(false)}
                                className={`px-4 py-2.5 rounded-xl text-sm font-medium transition ${isDark
                                        ? 'hover:text-cyan-400 hover:bg-slate-800/60'
                                        : 'hover:text-cyan-600 hover:bg-slate-100'
                                    }`}
                            >
                                {section.name}
                            </Link>
                        ))}
                        <Link
                            to="contact"
                            smooth={true}
                            duration={500}
                            offset={-80}
                            onClick={() => setMobileMenuOpen(false)}
                            className="mt-3 flex items-center justify-center gap-2 w-full py-3 rounded-xl text-sm font-semibold bg-gradient-to-r from-cyan-500 to-blue-600 text-white shadow-lg shadow-cyan-500/20"
                        >
                            <Send size={16} />
                            <span>Get in Touch</span>
                        </Link>
                    </div>
                </div>
            )}
        </header>
    );
}