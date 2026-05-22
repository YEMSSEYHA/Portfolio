import React from 'react'

export default function Skill() {
    const skills = [
        { name: 'HTML', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg' },
        { name: 'CSS', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg' },
        { name: 'JS', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg' },
        { name: 'Figma', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/figma/figma-original.svg' },
        { name: 'PS', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/photoshop/photoshop-original.svg' },
        { name: 'Tailwindcss', logo: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQDML5CFq70Y9FJ52YnyCjfdyUA3g9B6is_jA&s' },

        { name: 'ReactJS', logo: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTFMLyuOH9l1U6vF20J_dD37peHb3AitOTA4A&s' },
        { name: 'MySql', logo: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRC2bnLwK46mEPhvxkJERdnX_IR5lXnLBpVaQ&s' },
        { name: 'Strapi', logo: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS5qWzpmXvjiwAjP4mfXcRsCwkPbnKkN0zjkw&s' },
        { name: 'CapCut', logo: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRLImLvX6CWREIQ3Y8IHq-nfzKGv7IsiKAtrA&s' },
    ];
    return (
        <div className="bg-white text-slate-800 py-16 px-6 md:px-16 w-full h-125">
            <div className="max-w-6xl mx-auto">

                <section id="skill" className="mb-24 text-center">
                    <span className="text-sm font-medium text-slate-500 tracking-wide mb-2 block">
                        Explore My
                    </span>
                    <h2 className="text-4xl font-font-family text-bold text-slate-900 tracking-tight mb-12">
                        Skills
                    </h2>

                    {/* Grid បង្ហាញជំនាញ */}
                    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-6 max-w-4xl mx-auto">
                        {skills.map((skill, index) => (
                            <div
                                key={index}
                                className="border border-slate-200 rounded-2xl p-6 flex flex-col items-center justify-center bg-white hover:shadow-md hover:border-slate-300 transition-all duration-300 group"
                            >
                                <div className="w-16 h-16 flex items-center justify-center mb-4 transition-transform duration-300 group-hover:scale-110">
                                    <img src={skill.logo} alt={skill.name} className="w-full h-full object-contain" />
                                </div>
                                <span className=" text-lg text-slate-500  group-hover:text-slate-800 transition-colors">
                                    {skill.name}
                                </span>
                            </div>
                        ))}
                    </div>
                </section>


            </div>
        </div>
    )
}
