import React from 'react';
import { 
    Layout, 
    Palette, 
    Image as ImageIcon, 
    Camera, 
    Check, 
    ArrowRight, 
    Briefcase
} from 'lucide-react';
import { Link } from 'react-scroll';
import { useTheme } from '../context/ThemeContext';

export default function Services() {
    const { isDark } = useTheme();

    const services = [
        {
            icon: Layout,
            title: "Frontend Web Development",
            badge: "Core Expertise",
            description: "Building responsive, modern, and lightning-fast web applications using React, JavaScript, and Tailwind CSS. Focused on seamless user experiences and clean code.",
            features: [
                "Custom Single-Page React Applications",
                "Mobile-First Responsive Design",
                "Interactive UI & Micro-animations",
                "SEO-friendly Structure & Performance"
            ],
            accent: isDark ? "from-cyan-500/20 to-blue-500/20" : "from-cyan-500/10 to-blue-500/10",
            iconColor: "text-cyan-500",
            borderHover: isDark ? "hover:border-cyan-500/50" : "hover:border-cyan-500/50 hover:shadow-md"
        },
        {
            icon: Palette,
            title: "UI/UX Design & Prototyping",
            badge: "Figma Master",
            description: "Designing intuitive interfaces that balance aesthetics with usability. Crafting user flows, wireframes, and clickable interactive prototypes in Figma.",
            features: [
                "Mobile App & Web Wireframing",
                "Interactive Clickable Prototypes",
                "Design Systems & Component Libraries",
                "User-Centered Flow Optimization"
            ],
            accent: isDark ? "from-blue-500/20 to-indigo-500/20" : "from-blue-500/10 to-indigo-500/10",
            iconColor: "text-blue-500",
            borderHover: isDark ? "hover:border-blue-500/50" : "hover:border-blue-500/50 hover:shadow-md"
        },
        {
            icon: ImageIcon,
            title: "Graphic & Poster Design",
            badge: "Photoshop Pro",
            description: "Creating striking marketing visuals, social media promotional materials, and celebratory posters with advanced Adobe Photoshop manipulation.",
            features: [
                "National & Cultural Celebration Posters",
                "Social Media Marketing Banners",
                "Logo & Brand Visual Elements",
                "Digital Photo Retouching & Compositing"
            ],
            accent: isDark ? "from-purple-500/20 to-pink-500/20" : "from-purple-500/10 to-pink-500/10",
            iconColor: "text-purple-500",
            borderHover: isDark ? "hover:border-purple-500/50" : "hover:border-purple-500/50 hover:shadow-md"
        },
        {
            icon: Camera,
            title: "Photography & Video Editing",
            badge: "Multimedia",
            description: "Producing engaging visual media. From documenting the beauty of ancient temples and landscapes to crafting dynamic social reels in CapCut.",
            features: [
                "Documentary & Landscape Photography",
                "Cultural & Event Photo Shoots",
                "CapCut Dynamic Video Editing",
                "Color Grading & Audio Synchronization"
            ],
            accent: isDark ? "from-amber-500/20 to-orange-500/20" : "from-amber-500/10 to-orange-500/10",
            iconColor: "text-amber-500",
            borderHover: isDark ? "hover:border-amber-500/50" : "hover:border-amber-500/50 hover:shadow-md"
        }
    ];

    return (
        <section className={`relative py-20 px-4 sm:px-6 lg:px-8 border-t transition-colors duration-300 overflow-hidden ${
            isDark ? 'bg-[#070d19] border-slate-900' : 'bg-white border-slate-200/80'
        }`}>
            {/* Ambient Lighting */}
            <div className={`absolute top-1/2 right-10 w-96 h-96 rounded-full blur-3xl pointer-events-none ${
                isDark ? 'bg-cyan-500/5' : 'bg-cyan-500/10'
            }`}></div>

            <div className="max-w-6xl w-full mx-auto relative z-10">

                {/* Section Header */}
                <div className="text-center max-w-2xl mx-auto mb-16">
                    <span className={`inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full text-xs font-semibold uppercase tracking-wider mb-3 ${
                        isDark ? 'bg-slate-900 border border-slate-800 text-cyan-400' : 'bg-slate-100 border border-slate-200 text-cyan-600 shadow-sm'
                    }`}>
                        <Briefcase size={13} />
                        What I Offer
                    </span>
                    <h2 className={`text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight font-heading ${
                        isDark ? 'text-white' : 'text-slate-900'
                    }`}>
                        Services & <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-600">Solutions</span>
                    </h2>
                    <p className={`text-sm sm:text-base mt-3 ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
                        Providing comprehensive digital solutions ranging from clean code to creative visuals
                    </p>
                </div>

                {/* Services Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
                    {services.map((service, index) => {
                        const Icon = service.icon;
                        return (
                            <div
                                key={index}
                                className={`group p-7 rounded-3xl backdrop-blur-md border ${service.borderHover} transition-all duration-300 hover:-translate-y-1 hover:shadow-xl flex flex-col justify-between ${
                                    isDark
                                        ? 'bg-slate-900/60 border-slate-800/80 shadow-black/20'
                                        : 'bg-white border-slate-200/90 shadow-slate-200/60'
                                }`}
                            >
                                <div>
                                    {/* Icon & Badge Header */}
                                    <div className="flex items-center justify-between mb-5">
                                        <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${service.accent} border flex items-center justify-center ${service.iconColor} group-hover:scale-110 transition-transform ${
                                            isDark ? 'border-slate-700/60 shadow-inner' : 'border-slate-200 shadow-sm'
                                        }`}>
                                            <Icon size={28} />
                                        </div>
                                        <span className={`text-[11px] font-semibold px-3 py-1 rounded-full border ${
                                            isDark
                                                ? 'bg-slate-800 text-cyan-300 border-slate-700/60'
                                                : 'bg-cyan-50 text-cyan-700 border-cyan-200'
                                        }`}>
                                            {service.badge}
                                        </span>
                                    </div>

                                    {/* Title & Description */}
                                    <h3 className={`font-heading font-bold text-xl transition-colors mb-3 ${
                                        isDark 
                                            ? 'text-white group-hover:text-cyan-300' 
                                            : 'text-slate-900 group-hover:text-cyan-600'
                                    }`}>
                                        {service.title}
                                    </h3>

                                    <p className={`text-sm leading-relaxed mb-6 ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
                                        {service.description}
                                    </p>

                                    {/* Feature Points */}
                                    <ul className="space-y-2.5 mb-8">
                                        {service.features.map((feature, fIdx) => (
                                            <li key={fIdx} className={`flex items-center gap-2.5 text-xs sm:text-sm ${
                                                isDark ? 'text-slate-300' : 'text-slate-700'
                                            }`}>
                                                <div className={`w-4 h-4 rounded-full flex items-center justify-center shrink-0 ${
                                                    isDark ? 'bg-cyan-500/20 text-cyan-400' : 'bg-cyan-100 text-cyan-700'
                                                }`}>
                                                    <Check size={11} />
                                                </div>
                                                <span>{feature}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>

                                {/* Inquire Link */}
                                <div className={`pt-4 border-t ${isDark ? 'border-slate-800/80' : 'border-slate-100'}`}>
                                    <Link
                                        to="contact"
                                        smooth={true}
                                        duration={500}
                                        offset={-80}
                                        className="inline-flex items-center gap-2 text-xs font-semibold text-cyan-500 hover:text-cyan-600 transition-colors cursor-pointer group-hover:translate-x-1 duration-200"
                                    >
                                        <span>Request this Service</span>
                                        <ArrowRight size={14} />
                                    </Link>
                                </div>

                            </div>
                        );
                    })}
                </div>

            </div>
        </section>
    );
}
