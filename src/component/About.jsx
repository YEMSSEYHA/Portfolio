import React from 'react';
import { Award, GraduationCap, Camera, Code2, Sparkles, MapPin, CheckCircle2 } from 'lucide-react';
import { Link } from 'react-scroll';
import { useTheme } from '../context/ThemeContext';

export default function About() {
    const { isDark } = useTheme();

    const highlights = [
        {
            icon: GraduationCap,
            title: "Education",
            subtitle: "Bachelor's Degree",
            detail: "Information Technology",
            institution: "University of South-East Asia",
            accent: isDark ? "from-cyan-500/20 to-blue-500/20" : "from-cyan-500/10 to-blue-500/10",
            border: isDark ? "hover:border-cyan-500/50" : "hover:border-cyan-500/50 hover:shadow-cyan-500/10",
            iconColor: "text-cyan-500"
        },
        {
            icon: Code2,
            title: "Web Development",
            subtitle: "Frontend Focus",
            detail: "React, Tailwind CSS, JS",
            institution: "Hands-on Project Experience",
            accent: isDark ? "from-blue-500/20 to-indigo-500/20" : "from-blue-500/10 to-indigo-500/10",
            border: isDark ? "hover:border-blue-500/50" : "hover:border-blue-500/50 hover:shadow-blue-500/10",
            iconColor: "text-blue-500"
        },
        {
            icon: Camera,
            title: "Multimedia & Design",
            subtitle: "Creative Media",
            detail: "Figma UI/UX & Video Editing",
            institution: "Photoshop & CapCut Expertise",
            accent: isDark ? "from-purple-500/20 to-pink-500/20" : "from-purple-500/10 to-pink-500/10",
            border: isDark ? "hover:border-purple-500/50" : "hover:border-purple-500/50 hover:shadow-purple-500/10",
            iconColor: "text-purple-500"
        }
    ];

    const traits = [
        "Detail-oriented & Pixel-perfect Mindset",
        "Fast Learner & Curious Problem Solver",
        "Clean, Maintainable & Modular Code",
        "Collaborative & Reliable Team Player"
    ];

    return (
        <section className={`relative py-20 px-4 sm:px-6 lg:px-8 border-t transition-colors duration-300 overflow-hidden ${
            isDark ? 'bg-slate-950/60 border-slate-900' : 'bg-slate-50/70 border-slate-200/80'
        }`}>
            {/* Subtle background glow */}
            <div className={`absolute top-1/2 left-0 w-96 h-96 rounded-full blur-3xl pointer-events-none ${
                isDark ? 'bg-cyan-500/5' : 'bg-cyan-500/10'
            }`}></div>
            <div className={`absolute bottom-0 right-0 w-96 h-96 rounded-full blur-3xl pointer-events-none ${
                isDark ? 'bg-blue-500/5' : 'bg-blue-500/10'
            }`}></div>

            <div className="max-w-6xl w-full mx-auto relative z-10">

                {/* Section Header */}
                <div className="text-center max-w-2xl mx-auto mb-16">
                    <span className={`inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full text-xs font-semibold uppercase tracking-wider mb-3 ${
                        isDark ? 'bg-slate-900 border border-slate-800 text-cyan-400' : 'bg-white border border-slate-200 text-cyan-600 shadow-sm'
                    }`}>
                        <Sparkles size={13} />
                        Get To Know Me
                    </span>
                    <h2 className={`text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight font-heading ${
                        isDark ? 'text-white' : 'text-slate-900'
                    }`}>
                        About <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-600">Me</span>
                    </h2>
                    <p className={`text-sm sm:text-base mt-3 ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
                        Bridging the gap between software development and visual design
                    </p>
                </div>

                {/* 3 Highlight Cards */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-14">
                    {highlights.map((item, index) => {
                        const Icon = item.icon;
                        return (
                            <div
                                key={index}
                                className={`relative group p-6 rounded-2xl backdrop-blur-md border ${item.border} transition-all duration-300 hover:-translate-y-1 hover:shadow-xl flex flex-col justify-between ${
                                    isDark
                                        ? 'bg-slate-900/70 border-slate-800 shadow-black/20'
                                        : 'bg-white border-slate-200 shadow-slate-200/50'
                                }`}
                            >
                                <div className="flex items-center gap-4 mb-4">
                                    <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${item.accent} flex items-center justify-center ${item.iconColor} border ${
                                        isDark ? 'border-slate-700/50' : 'border-slate-200'
                                    } group-hover:scale-110 transition-transform`}>
                                        <Icon size={24} />
                                    </div>
                                    <div>
                                        <h3 className={`font-heading font-bold text-lg ${isDark ? 'text-white' : 'text-slate-900'}`}>{item.title}</h3>
                                        <span className="text-xs font-medium text-cyan-500">{item.subtitle}</span>
                                    </div>
                                </div>
                                <div className={`pt-2 border-t ${isDark ? 'border-slate-800/80' : 'border-slate-100'}`}>
                                    <p className={`text-sm font-semibold ${isDark ? 'text-slate-200' : 'text-slate-800'}`}>{item.detail}</p>
                                    <p className={`text-xs mt-1 ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>{item.institution}</p>
                                </div>
                            </div>
                        );
                    })}
                </div>

                {/* Biography & Core Competencies Container */}
                <div className={`grid grid-cols-1 lg:grid-cols-12 gap-8 items-center border rounded-3xl p-6 sm:p-10 backdrop-blur-md transition-colors ${
                    isDark
                        ? 'bg-slate-900/50 border-slate-800/80'
                        : 'bg-white border-slate-200 shadow-sm'
                }`}>
                    
                    {/* Left: Avatar / Portrait Card */}
                    <div className="lg:col-span-5 flex justify-center">
                        <div className={`relative w-60 sm:w-72 aspect-[4/5] rounded-2xl overflow-hidden border-2 group shadow-xl ${
                            isDark ? 'border-slate-800' : 'border-slate-200'
                        }`}>
                            <img
                                src="/2.JPG"
                                alt="Yem Seyha"
                                className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500 filter brightness-100"
                                onError={(e) => {
                                    e.currentTarget.src = "/kk.jpg";
                                }}
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/20 to-transparent"></div>
                            <div className="absolute bottom-4 left-4 right-4">
                                <div className="flex items-center gap-2 text-cyan-400 text-xs font-medium mb-1">
                                    <MapPin size={13} />
                                    <span>Siem Reap, Cambodia</span>
                                </div>
                                <h4 className="text-white font-bold text-base font-heading">Yem Seyha</h4>
                                <p className="text-slate-300 text-xs">University of South-East Asia</p>
                            </div>
                        </div>
                    </div>

                    {/* Right: Bio & Traits */}
                    <div className="lg:col-span-7 flex flex-col justify-center">
                        <h3 className={`text-2xl font-bold font-heading mb-4 ${
                            isDark ? 'text-white' : 'text-slate-900'
                        }`}>
                            Passionate Developer With An Eye For Design
                        </h3>

                        <p className={`text-base leading-relaxed mb-4 ${
                            isDark ? 'text-slate-300' : 'text-slate-700'
                        }`}>
                            Hello! My name is <strong className={isDark ? "text-white font-semibold" : "text-slate-900 font-semibold"}>Yem Seyha</strong>. I am an Information Technology student at <span className="text-cyan-500 font-medium">The University of South-East Asia</span> in Cambodia.
                        </p>

                        <p className={`text-sm sm:text-base leading-relaxed mb-6 ${
                            isDark ? 'text-slate-400' : 'text-slate-600'
                        }`}>
                            I specialize in crafting engaging, functional, and responsive web applications. With a foundation spanning both programming (React, JavaScript, Tailwind) and visual arts (Figma UI/UX, Photoshop, and video editing), I ensure every interface looks stunning and operates smoothly.
                        </p>

                        {/* Professional Traits */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8">
                            {traits.map((trait, idx) => (
                                <div key={idx} className={`flex items-center gap-2.5 text-xs sm:text-sm ${
                                    isDark ? 'text-slate-300' : 'text-slate-700'
                                }`}>
                                    <CheckCircle2 size={16} className="text-cyan-500 shrink-0" />
                                    <span>{trait}</span>
                                </div>
                            ))}
                        </div>

                        {/* CTA */}
                        <div className="flex flex-wrap items-center gap-4">
                            <Link
                                to="contact"
                                smooth={true}
                                duration={500}
                                offset={-80}
                                className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white font-semibold text-xs sm:text-sm shadow-md shadow-cyan-500/20 transition-all cursor-pointer"
                            >
                                Let's Talk
                            </Link>

                            <Link
                                to="skill"
                                smooth={true}
                                duration={500}
                                offset={-80}
                                className={`px-6 py-2.5 rounded-xl font-semibold text-xs sm:text-sm border transition-all cursor-pointer ${
                                    isDark
                                        ? 'bg-slate-800 hover:bg-slate-700 text-slate-200 border-slate-700'
                                        : 'bg-slate-100 hover:bg-slate-200 text-slate-800 border-slate-300'
                                }`}
                            >
                                View My Skills
                            </Link>
                        </div>

                    </div>

                </div>

            </div>
        </section>
    );
}
