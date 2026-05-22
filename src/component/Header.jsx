import React from 'react';
import { Link } from 'react-scroll'; // Import Link

export default function Header() {
    // រៀបចំឈ្មោះឱ្យត្រូវនឹង id ដែលអ្នកបានដាក់ក្នុង App.jsx
    const sections = [
        { name: "HOME", id: "home" },
        { name: "ABOUT", id: "about" },
        { name: "SKILL", id: "skill" },
        { name: "PROJECT", id: "project" },
        { name: "SERVICES", id: "services" },
        { name: "CONTACT", id: "contact" }
    ];

    return (
        <header className='sticky top-0 z-50 bg-[#092137] border-b-2 border-gray-700'>
            <div className="flex justify-between items-center p-4">
                <h2 className='text-3xl font-family text-info pl-4'>Yem Seyha</h2>
                <div className="flex gap-6 cursor-pointer">
                    {sections.map((section) => (
                        <Link
                            key={section.id}
                            to={section.id}
                            smooth={true}
                            duration={500}
                            offset={-80} // កែតម្រូវចម្ងាយឱ្យចំកណ្តាល header
                            className='hover:text-cyan-400 transition'
                        >
                            {section.name}
                        </Link>
                    ))}
                </div>
                <button className="btn btn-outline btn-info rounded-lg">Toggle</button>
            </div>
        </header>
    )
}