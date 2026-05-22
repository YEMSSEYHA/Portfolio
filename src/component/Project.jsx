import React from 'react'

export default function Project() {
    const projects = [
        {
            title: 'Restaurant Website',
            description: 'Responsive personal portfolio built with HTML, CSS, and JavaScript.',
            image: '/public/3.jpg', // ជំនួសដោយរូបភាព Restaurant របស់អ្នក
            github: '#',
            demo: '#'
        },
        {
            title: 'Delivery App',
            description: 'Delivery App built with Figma (UX/UI).',
            image: '/public/Pich-App.jpg', // ជំនួសដោយរូបភាព Delivery App របស់អ្នក
            github: '#',
            demo: '#'
        },
        {
            title: 'Posters',
            description: 'Posters built with Adobe Photoshop.',
            image: '/public/ចម្រើនព្រះជន្មព្រះមហាក្សត្រ២០២៦.jpg', // ជំនួសដោយរូបភាព Poster របស់អ្នក
            github: '#',
            demo: '#'
        },
        {
            title: 'Photo',
            description: 'Photos taken at Angkor Wat.',
            image: '/public/DSC00160 1.jpg', // ជំនួសដោយរូបភាពថតនៅអង្គរវត្ត
            github: '#',
            demo: '#'
        }
    ];
    return (
        <div className="bg-white text-slate-800 py-16 px-6 md:px-16 w-full h-150">
            <div className="max-w-6xl mx-auto">
                <section id="project" className="text-center">
                    <span className="text-sm font-medium text-slate-500 tracking-wide mb-2 block">
                        Browse My Recent
                    </span>
                    <h2 className="text-4xl font-family text-bold text-slate-900 tracking-tight mb-12">
                        Projects
                    </h2>

                    {/* Grid បង្ហាញគម្រោង */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                        {projects.map((project, index) => (
                            <div
                                key={index}
                                className="border border-slate-200 rounded-3xl p-5 bg-white flex flex-col hover:shadow-lg transition-all duration-300"
                            >
                                {/* ប្រអប់រូបភាពគម្រោង */}
                                <div className="w-full h-44 rounded-2xl overflow-hidden bg-slate-50 mb-5 border border-slate-100">
                                    <img
                                        src={project.image}
                                        alt={project.title}
                                        className="w-full h-full object-cover object-center hover:scale-105 transition-transform duration-500"
                                    />
                                </div>

                                {/* ឈ្មោះ និងការពិពណ៌នា */}
                                <div className="flex-1 flex flex-col justify-between">
                                    <div className="mb-5">
                                        <h3 className="text-lg font-font-family text-bold text-slate-900 mb-2">
                                            {project.title}
                                        </h3>
                                        <p className="text-sm text-slate-500 leading-relaxed px-2">
                                            {project.description}
                                        </p>
                                    </div>

                                    {/* ប៊ូតុងសកម្មភាព */}
                                    <div className="flex items-center justify-center gap-3">
                                        <a
                                            href={project.github}
                                            className="px-5 py-1.5 border border-slate-300 rounded-full text-xs font-semibold text-slate-700 hover:bg-slate-900 hover:text-white hover:border-slate-900 transition-all duration-200"
                                        >
                                            Github
                                        </a>
                                        <a
                                            href={project.demo}
                                            className="px-5 py-1.5 border border-slate-300 rounded-full text-xs font-semibold text-slate-700 hover:bg-slate-900 hover:text-white hover:border-slate-900 transition-all duration-200"
                                        >
                                            Live Demo
                                        </a>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </section>
            </div>
        </div>
    )

}
