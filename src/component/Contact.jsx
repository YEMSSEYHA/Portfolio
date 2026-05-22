import React from 'react';
// Import ពី react-icons
import { FaEnvelope, FaTelegramPlane, FaGithub, FaFacebook, FaTiktok } from 'react-icons/fa';

const ContactItem = ({ icon: Icon, label, value }) => (
    <div className="flex items-center gap-4 border border-gray-200 rounded-2xl p-5 w-full sm:w-72 shadow-sm hover:shadow-lg transition-shadow bg-white">
        <div className="bg-gray-100 p-3 rounded-full text-gray-700">
            <Icon size={24} />
        </div>
        <div className="text-left">
            <p className="font-font-family text-bold text-gray-400 uppercase tracking-wider">{label}</p>
            <p className="font-semibold text-gray-800">{value}</p>
        </div>
    </div>
);

const Contact = () => {
    return (
        <section className="py-20 px-6 text-center bg-gray-50">
            <p className="text-gray-500 font-medium uppercase tracking-[0.2em] text-sm">
                Get in Touch
            </p>
            <h2 className="text-4xl font-font-family text-bold mt-2 mb-12 text-gray-900">
                Contact Me
            </h2>

            {/* Main Contact Methods */}
            <div className="flex flex-col sm:flex-row justify-center items-center gap-6">
                <ContactItem icon={FaEnvelope} label="E-mail" value="seyhafk900@gmail.com" />
                <ContactItem icon={FaTelegramPlane} label="Telegram" value="@SEYHACAMBO" />
                <ContactItem icon={FaGithub} label="GitHup" value="Yem Seyha" />
            </div>

            {/* Social Media Links */}
            {/* Social Media Links */}
            <div className="flex justify-center gap-6 mt-16">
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
                        className="bg-gray-800 text-white p-4 rounded-full hover:bg-black transition-all transform hover:scale-110"
                    >
                        <item.Icon size={18} />
                    </a>
                ))}
            </div>
        </section>
    );
};

export default Contact;