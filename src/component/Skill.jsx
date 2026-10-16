import React, { useState } from 'react';
import {
    SiHtml5,
    SiJavascript,
    SiReact,
    SiTailwindcss,
    SiMysql,
    SiStrapi,
    SiFigma
} from 'react-icons/si';
import { DiCss3, DiPhotoshop } from 'react-icons/di';
import { Film, Wrench, Sparkles, Code2, Database, Palette } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

export default function Skill() {
    const [activeTab, setActiveTab] = useState('all');
    const { isDark } = useTheme();

    const categories = [
        { id: 'all', label: 'All Skills', icon: Sparkles },
        { id: 'frontend', label: 'Frontend', icon: Code2 },
        { id: 'backend', label: 'Backend & DB', icon: Database },
        { id: 'design', label: 'Design & Media', icon: Palette }
    ];

    const skills = [
        {
            name: 'React.js',
            category: 'frontend',
            icon: SiReact,
            color: 'text-[#61DAFB]',
            bgGlow: isDark ? 'group-hover:border-[#61DAFB]/40 group-hover:shadow-[#61DAFB]/10' : 'group-hover:border-[#61DAFB]/60 group-hover:shadow-md',
            level: 'Advanced',
            proficiency: 85,
            desc: 'Hooks, Component Architecture, State'
        },
        {
            name: 'JavaScript (ES6+)',
            category: 'frontend',
            icon: SiJavascript,
            color: 'text-[#F7DF1E]',
            bgGlow: isDark ? 'group-hover:border-[#F7DF1E]/40 group-hover:shadow-[#F7DF1E]/10' : 'group-hover:border-[#F7DF1E]/60 group-hover:shadow-md',
            level: 'Advanced',
            proficiency: 88,
            desc: 'DOM, Async/Await, Modular JS'
        },
        {
            name: 'Tailwind CSS',
            category: 'frontend',
            icon: SiTailwindcss,
            color: 'text-[#06B6D4]',
            bgGlow: isDark ? 'group-hover:border-[#06B6D4]/40 group-hover:shadow-[#06B6D4]/10' : 'group-hover:border-[#06B6D4]/60 group-hover:shadow-md',
            level: 'Advanced',
            proficiency: 90,
            desc: 'Responsive, Modern Layouts, Custom Themes'
        },
        {
            name: 'HTML5',
            category: 'frontend',
            icon: SiHtml5,
            color: 'text-[#E34F26]',
            bgGlow: isDark ? 'group-hover:border-[#E34F26]/40 group-hover:shadow-[#E34F26]/10' : 'group-hover:border-[#E34F26]/60 group-hover:shadow-md',
            level: 'Expert',
            proficiency: 95,
            desc: 'Semantic Tags, SEO Structure, Web Standards'
        },
        {
            name: 'CSS3',
            category: 'frontend',
            icon: DiCss3,
            color: 'text-[#1572B6]',
            bgGlow: isDark ? 'group-hover:border-[#1572B6]/40 group-hover:shadow-[#1572B6]/10' : 'group-hover:border-[#1572B6]/60 group-hover:shadow-md',
            level: 'Expert',
            proficiency: 92,
            desc: 'Flexbox, CSS Grid, Animations, Transitions'
        },
        {
            name: 'MySQL',
            category: 'backend',
            icon: SiMysql,
            color: 'text-[#4479A1]',
            bgGlow: isDark ? 'group-hover:border-[#4479A1]/40 group-hover:shadow-[#4479A1]/10' : 'group-hover:border-[#4479A1]/60 group-hover:shadow-md',
            level: 'Intermediate',
            proficiency: 75,
            desc: 'Relational DB, Queries, Schema Design'
        },
        {
            name: 'Strapi CMS',
            category: 'backend',
            icon: SiStrapi,
            color: 'text-[#8E75FF]',
            bgGlow: isDark ? 'group-hover:border-[#8E75FF]/40 group-hover:shadow-[#8E75FF]/10' : 'group-hover:border-[#8E75FF]/60 group-hover:shadow-md',
            level: 'Intermediate',
            proficiency: 78,
            desc: 'Headless CMS, REST APIs, Content Modeling'
        },
        {
            name: 'Figma',
            category: 'design',
            icon: SiFigma,
            color: 'text-[#F24E1E]',
            bgGlow: isDark ? 'group-hover:border-[#F24E1E]/40 group-hover:shadow-[#F24E1E]/10' : 'group-hover:border-[#F24E1E]/60 group-hover:shadow-md',
            level: 'Advanced',
            proficiency: 88,
            desc: 'UI/UX Design, Wireframing, Interactive Prototypes'
        },
        {
            name: 'Adobe Photoshop',
            category: 'design',
            icon: DiPhotoshop,
            color: 'text-[#31A8FF]',
            bgGlow: isDark ? 'group-hover:border-[#31A8FF]/40 group-hover:shadow-[#31A8FF]/10' : 'group-hover:border-[#31A8FF]/60 group-hover:shadow-md',
            level: 'Advanced',
            proficiency: 85,
            desc: 'Posters, Banner Design, Photo Retouching'
        },
        {
            name: 'CapCut & Video',
            category: 'design',
            icon: Film,
            color: 'text-[#00F2FE]',
            bgGlow: isDark ? 'group-hover:border-[#00F2FE]/40 group-hover:shadow-[#00F2FE]/10' : 'group-hover:border-[#00F2FE]/60 group-hover:shadow-md',
            level: 'Proficient',
            proficiency: 82,
            desc: 'Short-form Video, Cuts, Transitions, Audio Sync'
        },
        // {
        //     name: 'PHP&Laravel',
        //     category: 'backend',
        //     icon: SiPhp,
        //     color: 'text-[#00F2FE]',
        //     bgGlow: isDark ? 'group-hover:border-[#00F2FE]/40 group-hover:shadow-[#00F2FE]/10' : 'group-hover:border-[#00F2FE]/60 group-hover:shadow-md',
        //     level: 'Proficient',
        //     proficiency: 82,
        //     desc: 'Short-form Video, Cuts, Transitions, Audio Sync'
        // }
    ];

    const filteredSkills = activeTab === 'all'
        ? skills
        : skills.filter(s => s.category === activeTab);

    return (
        <section className={`relative py-20 px-4 sm:px-6 lg:px-8 border-t transition-colors duration-300 overflow-hidden ${isDark ? 'bg-[#070d19] border-slate-900' : 'bg-white border-slate-200/80'
            }`}>
            {/* Ambient Background Lights */}
            <div className={`absolute top-1/3 right-1/4 w-96 h-96 rounded-full blur-3xl pointer-events-none ${isDark ? 'bg-cyan-500/5' : 'bg-cyan-500/10'
                }`}></div>

            <div className="max-w-6xl w-full mx-auto relative z-10">

                {/* Section Header */}
                <div className="text-center max-w-2xl mx-auto mb-12">
                    <span className={`inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full text-xs font-semibold uppercase tracking-wider mb-3 ${isDark ? 'bg-slate-900 border border-slate-800 text-cyan-400' : 'bg-slate-100 border border-slate-200 text-cyan-600 shadow-sm'
                        }`}>
                        <Wrench size={13} />
                        Tech Stack & Tools
                    </span>
                    <h2 className={`text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight font-heading ${isDark ? 'text-white' : 'text-slate-900'
                        }`}>
                        My Technical <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-600">Skills</span>
                    </h2>
                    <p className={`text-sm sm:text-base mt-3 ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
                        Tools, frameworks, and software I use to bring ideas to life
                    </p>
                </div>

                {/* Filter Tabs */}
                <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 mb-12">
                    {categories.map((cat) => {
                        const Icon = cat.icon;
                        const isActive = activeTab === cat.id;
                        return (
                            <button
                                key={cat.id}
                                onClick={() => setActiveTab(cat.id)}
                                className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-medium transition-all cursor-pointer ${isActive
                                    ? 'bg-gradient-to-r from-cyan-500 to-blue-600 text-white shadow-md shadow-cyan-500/20'
                                    : isDark
                                        ? 'bg-slate-900/80 text-slate-400 hover:text-white hover:bg-slate-800 border border-slate-800'
                                        : 'bg-white text-slate-600 hover:text-slate-900 hover:bg-slate-50 border border-slate-200 shadow-sm'
                                    }`}
                            >
                                <Icon size={14} />
                                <span>{cat.label}</span>
                            </button>
                        );
                    })}
                </div>

                {/* Skills Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
                    {filteredSkills.map((skill, index) => {
                        const Icon = skill.icon;
                        return (
                            <div
                                key={index}
                                className={`group p-5 rounded-2xl backdrop-blur-md border ${skill.bgGlow} transition-all duration-300 hover:-translate-y-1 flex flex-col justify-between ${isDark
                                    ? 'bg-slate-900/60 border-slate-800/80'
                                    : 'bg-white border-slate-200 shadow-sm hover:shadow-md'
                                    }`}
                            >
                                <div>
                                    <div className="flex items-center justify-between mb-4">
                                        <div className={`w-12 h-12 rounded-xl border flex items-center justify-center group-hover:scale-110 transition-transform ${isDark
                                            ? 'bg-slate-950 border-slate-800 shadow-inner'
                                            : 'bg-slate-50 border-slate-200 shadow-sm'
                                            }`}>
                                            <Icon size={26} className={skill.color} />
                                        </div>
                                        <span className={`text-[11px] font-semibold px-2.5 py-0.5 rounded-full border ${isDark
                                            ? 'bg-slate-800 text-cyan-300 border-slate-700/60'
                                            : 'bg-cyan-50 text-cyan-700 border-cyan-200'
                                            }`}>
                                            {skill.level}
                                        </span>
                                    </div>

                                    <h3 className={`font-heading font-bold text-base transition-colors ${isDark
                                        ? 'text-white group-hover:text-cyan-300'
                                        : 'text-slate-900 group-hover:text-cyan-600'
                                        }`}>
                                        {skill.name}
                                    </h3>
                                    <p className={`text-xs mt-1 leading-relaxed ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
                                        {skill.desc}
                                    </p>
                                </div>

                                {/* Progress Indicator */}
                                <div className={`mt-5 pt-3 border-t ${isDark ? 'border-slate-800/60' : 'border-slate-100'}`}>
                                    <div className="flex justify-between items-center text-[11px] mb-1.5">
                                        <span className={isDark ? "text-slate-400" : "text-slate-500"}>Proficiency</span>
                                        <span className="font-mono text-cyan-500 font-semibold">{skill.proficiency}%</span>
                                    </div>
                                    <div className={`w-full h-1.5 rounded-full overflow-hidden ${isDark ? 'bg-slate-800' : 'bg-slate-100'}`}>
                                        <div
                                            className="h-full bg-gradient-to-r from-cyan-500 to-blue-500 rounded-full transition-all duration-1000"
                                            style={{ width: `${skill.proficiency}%` }}
                                        ></div>
                                    </div>
                                </div>

                            </div>
                        );
                    })}
                </div>

            </div>
        </section>
    );
}
