import React, { useState } from 'react';
import { FolderGit2, Eye, X } from 'lucide-react';
import { FaGithub } from 'react-icons/fa';
import { useTheme } from '../context/ThemeContext';

export default function Project() {
    const [selectedCategory, setSelectedCategory] = useState('all');
    const [previewImage, setPreviewImage] = useState(null);
    const { isDark } = useTheme();

    const categories = [
        { id: 'all', label: 'All Projects' },
        { id: 'web', label: 'Web Dev' },
        { id: 'uiux', label: 'UI/UX Design' },
        { id: 'graphic', label: 'Graphics & Posters' },
        { id: 'media', label: 'Photography' }
    ];

    const projects = [
        {
            title: 'Restaurant Website',
            category: 'web',
            description: 'Responsive culinary and restaurant website featuring interactive menu exploration, seamless mobile adaptation, and modern CSS layout.',
            image: '/3.jpg',
            tags: ['HTML5', 'CSS3', 'JavaScript', 'Responsive UI'],
            github: 'https://github.com/seyhayem',
            demo: '#'
        },
        {
            title: 'Pich Delivery App UI/UX',
            category: 'uiux',
            description: 'Comprehensive mobile food delivery application designed in Figma. Features smooth onboarding, cart checkout, and restaurant tracking screens.',
            image: '/Pich-App.jpg',
            tags: ['Figma', 'UI/UX', 'Mobile App', 'Design System'],
            github: 'https://github.com/seyhayem',
            demo: '#'
        },
        {
            title: 'Royal Celebration Poster',
            category: 'graphic',
            description: 'High-resolution celebration artwork commemorating the Cambodian Royal Birthday, balancing traditional cultural elements and modern Photoshop typography.',
            image: '/ចម្រើនព្រះជន្មព្រះមហាក្សត្រ២០២៦.jpg',
            tags: ['Photoshop', 'Graphic Design', 'Khmer Art'],
            github: 'https://github.com/seyhayem',
            demo: '#'
        },
        {
            title: 'Angkor Heritage Photography',
            category: 'media',
            description: 'Fine-art documentary photography capturing the sacred towers and sunrise reflections of Angkor Wat in Siem Reap, Cambodia.',
            image: '/DSC001601.jpg',
            tags: ['Photography', 'Lightroom', 'Composition'],
            github: 'https://github.com/seyhayem',
            demo: '#'
        },
        {
            title: 'Apsara Cosmetic Branding',
            category: 'graphic',
            description: 'Modern aesthetic commercial banner and cosmetic brand packaging composition designed for digital social marketing.',
            image: '/Apsara-Cosmetic-YS.jpg',
            tags: ['Photoshop', 'Brand Identity', 'Product Art'],
            github: 'https://github.com/seyhayem',
            demo: '#'
        },
        {
            title: 'Temple Reflections & Landscapes',
            category: 'media',
            description: 'Landscape and architectural showcase highlighting the timeless stone masonry and natural aura of Cambodian historical monuments.',
            image: '/Temple.JPG',
            tags: ['Visual Media', 'Color Grading', 'Camera'],
            github: 'https://github.com/seyhayem',
            demo: '#'
        }
    ];

    const filteredProjects = selectedCategory === 'all'
        ? projects
        : projects.filter(p => p.category === selectedCategory);

    return (
        <section className={`relative py-20 px-4 sm:px-6 lg:px-8 border-t transition-colors duration-300 overflow-hidden ${
            isDark ? 'bg-slate-950/70 border-slate-900' : 'bg-slate-50/80 border-slate-200/80'
        }`}>
            {/* Ambient Lighting */}
            <div className={`absolute top-1/4 left-1/3 w-96 h-96 rounded-full blur-3xl pointer-events-none ${
                isDark ? 'bg-blue-500/5' : 'bg-blue-500/10'
            }`}></div>

            <div className="max-w-6xl w-full mx-auto relative z-10">

                {/* Section Header */}
                <div className="text-center max-w-2xl mx-auto mb-12">
                    <span className={`inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full text-xs font-semibold uppercase tracking-wider mb-3 ${
                        isDark ? 'bg-slate-900 border border-slate-800 text-cyan-400' : 'bg-white border border-slate-200 text-cyan-600 shadow-sm'
                    }`}>
                        <FolderGit2 size={13} />
                        Portfolio Showcase
                    </span>
                    <h2 className={`text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight font-heading ${
                        isDark ? 'text-white' : 'text-slate-900'
                    }`}>
                        Featured <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-600">Projects</span>
                    </h2>
                    <p className={`text-sm sm:text-base mt-3 ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
                        A curated selection of my work across Web Development, UI/UX, and Creative Media
                    </p>
                </div>

                {/* Category Filter Buttons */}
                <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 mb-12">
                    {categories.map((cat) => {
                        const isActive = selectedCategory === cat.id;
                        return (
                            <button
                                key={cat.id}
                                onClick={() => setSelectedCategory(cat.id)}
                                className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-medium transition-all cursor-pointer ${
                                    isActive
                                        ? 'bg-gradient-to-r from-cyan-500 to-blue-600 text-white shadow-md shadow-cyan-500/20'
                                        : isDark
                                            ? 'bg-slate-900/80 text-slate-400 hover:text-white hover:bg-slate-800 border border-slate-800'
                                            : 'bg-white text-slate-600 hover:text-slate-900 hover:bg-slate-50 border border-slate-200 shadow-sm'
                                }`}
                            >
                                {cat.label}
                            </button>
                        );
                    })}
                </div>

                {/* Projects Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
                    {filteredProjects.map((project, index) => (
                        <div
                            key={index}
                            className={`group rounded-2xl backdrop-blur-md border transition-all duration-300 hover:-translate-y-1 hover:shadow-xl flex flex-col overflow-hidden ${
                                isDark
                                    ? 'bg-slate-900/60 border-slate-800/80 hover:border-cyan-500/40 shadow-black/20'
                                    : 'bg-white border-slate-200/90 hover:border-cyan-500/50 shadow-slate-200/60'
                            }`}
                        >
                            {/* Project Thumbnail with Hover Overlay */}
                            <div className="relative w-full h-52 bg-slate-950 overflow-hidden">
                                <img
                                    src={project.image}
                                    alt={project.title}
                                    className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent opacity-60 group-hover:opacity-40 transition-opacity"></div>

                                {/* Zoom / Quick View Button */}
                                <button
                                    onClick={() => setPreviewImage(project.image)}
                                    title="View Full Image"
                                    className="absolute top-3 right-3 w-9 h-9 rounded-xl bg-slate-900/80 backdrop-blur-md text-white border border-slate-700/80 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity hover:bg-cyan-500 hover:text-slate-950 cursor-pointer"
                                >
                                    <Eye size={16} />
                                </button>
                            </div>

                            {/* Project Details */}
                            <div className="p-5 flex-1 flex flex-col justify-between">
                                <div>
                                    {/* Tech Tags */}
                                    <div className="flex flex-wrap gap-1.5 mb-3">
                                        {project.tags.map((tag, tIdx) => (
                                            <span
                                                key={tIdx}
                                                className={`text-[10px] font-semibold px-2 py-0.5 rounded-md border ${
                                                    isDark
                                                        ? 'bg-slate-800/90 text-cyan-300 border-slate-700/60'
                                                        : 'bg-cyan-50 text-cyan-700 border-cyan-200'
                                                }`}
                                            >
                                                {tag}
                                            </span>
                                        ))}
                                    </div>

                                    <h3 className={`font-heading font-bold text-lg transition-colors mb-2 ${
                                        isDark 
                                            ? 'text-white group-hover:text-cyan-300' 
                                            : 'text-slate-900 group-hover:text-cyan-600'
                                    }`}>
                                        {project.title}
                                    </h3>

                                    <p className={`text-xs sm:text-sm leading-relaxed ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
                                        {project.description}
                                    </p>
                                </div>

                                {/* Action Links */}
                                <div className={`flex items-center gap-3 pt-5 mt-4 border-t ${
                                    isDark ? 'border-slate-800/80' : 'border-slate-100'
                                }`}>
                                    <a
                                        href={project.github}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className={`flex-1 flex items-center justify-center gap-1.5 py-2 px-3 rounded-xl text-xs font-semibold border transition ${
                                            isDark
                                                ? 'bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white border-slate-700'
                                                : 'bg-slate-100 hover:bg-slate-200 text-slate-700 hover:text-slate-900 border-slate-200'
                                        }`}
                                    >
                                        <FaGithub size={14} />
                                        <span>Code</span>
                                    </a>
                                    <button
                                        onClick={() => setPreviewImage(project.image)}
                                        className="flex-1 flex items-center justify-center gap-1.5 py-2 px-3 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white text-xs font-semibold shadow-md shadow-cyan-500/20 transition cursor-pointer"
                                    >
                                        <Eye size={14} />
                                        <span>Preview</span>
                                    </button>
                                </div>

                            </div>
                        </div>
                    ))}
                </div>

            </div>

            {/* Image Preview Lightbox Modal */}
            {previewImage && (
                <div
                    className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-md p-4 animate-fadeIn"
                    onClick={() => setPreviewImage(null)}
                >
                    <div
                        className="relative max-w-4xl w-full max-h-[90vh] bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden p-2 shadow-2xl"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <button
                            onClick={() => setPreviewImage(null)}
                            className="absolute top-4 right-4 z-10 w-9 h-9 rounded-full bg-slate-950/80 text-white flex items-center justify-center border border-slate-700 hover:bg-rose-500 transition cursor-pointer"
                        >
                            <X size={18} />
                        </button>
                        <div className="w-full max-h-[82vh] overflow-auto flex items-center justify-center rounded-xl bg-slate-950">
                            <img
                                src={previewImage}
                                alt="Preview"
                                className="max-w-full max-h-[80vh] object-contain"
                            />
                        </div>
                    </div>
                </div>
            )}
        </section>
    );
}
