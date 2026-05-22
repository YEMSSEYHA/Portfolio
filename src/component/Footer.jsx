import React from 'react';
import { FaFacebook, FaGithub, FaEnvelope, FaTelegramPlane, FaTiktok } from 'react-icons/fa';

const Footer = () => {
    const links = ["About", "Skills", "Projects", "Services", "Contact"];

    return (
        <footer className="bg-gray-100 py-12 px-6 border-t border-gray-200">
            <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 text-center md:text-left">

                {/* ផ្នែកទី១៖ ឈ្មោះ និងតួនាទី */}
                <div>
                    <h2 className="text-3xl font-family text-bold text-gray-900">Yem Seyha</h2>
                    <p className="text-gray-600 mt-1">Web Developer</p>
                </div>

                {/* ផ្នែកទី២៖ Quick Links */}
                <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-4">Quick Links</h3>
                    <ul className="space-y-2">
                        {links.map((link) => (
                            <li key={link}>
                                <a href={`#${link.toLowerCase()}`} className="text-gray-600 hover:text-black transition">
                                    {link}
                                </a>
                            </li>
                        ))}
                    </ul>
                </div>

                {/* ផ្នែកទី៣៖ Connect With Me */}
                <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-4">Connect With Me</h3>
                    <div className="flex gap-5 mt-8">
                        {[
                            { Icon: FaFacebook, url: "https://www.facebook.com/share/18sWSkcqew/?mibextid=wwXIfr" },
                            { Icon: FaGithub, url: "https://github.com/seyhayem" },
                            { Icon: FaTiktok, url: "https://www.tiktok.com/@puha077?_r=1&_t=ZS-96ZbN9P9DUe" },
                            { Icon: FaTelegramPlane, url: "https://t.me/SEYHACAMBO" }
                        ].map((item, idx) => (
                            <a
                                key={idx}
                                href={item.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="bg-gray-800 text-white p-3 rounded-full hover:bg-black transition-all transform hover:scale-110"
                            >
                                <item.Icon size={18} />
                            </a>
                        ))}
                    </div>
                </div>
            </div>

            {/* បន្ទាត់ និងរក្សាសិទ្ធិ */}
            <div className="max-w-6xl mx-auto mt-12 pt-8 border-t border-gray-300 text-center text-gray-500 text-sm">
                © 2026 Yem Seyha All Rights Reserved.
            </div>
        </footer>
    );
};

export default Footer;