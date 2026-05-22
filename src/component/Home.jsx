
import React from 'react';
import { FaFacebook, FaGithub, FaTelegramPlane, FaTiktok } from 'react-icons/fa';

export default function Home() {
    return (
        <div className="relative h-150 w-full flex items-center justify-center bg-gradient-to-brfrom-[#0a192f] via-[#0f2444] to-[#081225] text-white px-6 md:px-16 overflow-hidden">

            {/* Decorative Network Grid Background Effect */}
            <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#38bdf8_1px,transparent_1px)] bg-size-[16px_16px]"></div>

            <div className="max-w-6xl w-full flex flex-col-reverse md:flex-row items-center justify-between gap-12 z-10">

                {/* Left Side: Content */}
                <div className="flex-1 text-left max-w-xl">
                    {/* Tag */}
                    <span className="inline-block bg-[#172a45] text-xs font-semibold tracking-wider uppercase px-3 py-1 rounded text-slate-300 mb-4 border border-slate-700/50">
                        SEYHA YEM
                    </span>

                    {/* Main Headings */}
                    <h1 className="text-2xl  tracking-tight mb-2">
                        HELLO I'M SEYHA
                    </h1>
                    <h2 className="text-2xl md:text-3xl font-bold tracking-wide mb-6">
                        I'M A <span className="text-[#00d2ff]">WEB DEVELOPER</span>
                    </h2>

                    {/* Description */}
                    <p className="text-slate-400 text-base md:text-lg leading-relaxed mb-8">
                        From wire-frames to production-ready code. As a hybrid Designer and Developer,
                        I ensure every pixel serves a purpose and every line of-code enhances the user journey.
                    </p>

                    {/* Call to Action & Socials */}
                    <div className="flex flex-wrap items-center gap-4">
                        {/* Contact Button */}
                        <button className="flex items-center gap-2 bg-[#2563eb] hover:bg-blue-600 transition-colors px-6 py-2.5 rounded-full font-medium text-sm tracking-wide shadow-lg shadow-blue-500/20">
                            Contact Info
                            <span className="text-xs">➔</span>
                        </button>

                        {/* Social Icons Container */}
                        <div className="flex items-center gap-3">
                            <a href="https://www.facebook.com/share/18sWSkcqew/?mibextid=wwXIfr" className="w-10 h-10 rounded-full flex items-center justify-center bg-[#2563eb]/20 hover:bg-[#2563eb] border border-blue-500/30 text-white transition-all duration-300">
                                <FaFacebook size={18} />
                            </a>
                            <a href="https://github.com/seyhayem" className="w-10 h-10 rounded-full flex items-center justify-center bg-[#2563eb]/20 hover:bg-[#2563eb] border border-blue-500/30 text-white transition-all duration-300">
                                <FaGithub size={18} />
                            </a>
                            <a href="https://www.tiktok.com/@puha077?_r=1&_t=ZS-96ZbN9P9DUe" className="w-10 h-10 rounded-full flex items-center justify-center bg-[#2563eb]/20 hover:bg-[#2563eb] border border-blue-500/30 text-white transition-all duration-300">
                                <FaTiktok size={18} />
                            </a>
                            <a href="https://t.me/SEYHACAMBO" className="w-10 h-10 rounded-full flex items-center justify-center bg-[#2563eb]/20 hover:bg-[#2563eb] border border-blue-500/30 text-white transition-all duration-300">
                                <FaTelegramPlane size={18} />
                            </a>
                        </div>
                    </div>
                </div>

                {/* Right Side: Profile Picture with Tech Rings */}
                <div className="flex-1 flex justify-center items-center relative">

                    {/* Outer Halftone Tech Rings */}
                    <div className="absolute w-72 h-72 sm:w-5 sm:h-85 rounded-full border-2 border-dashed border-yellow-500/50 animate-[spin_40s_linear_infinite]"></div>
                    <div className="absolute w-72 h-72 sm:w-5 sm:h-85 rounded-full border-2 border-dashed border-pink-500/50 animate-[spin_50s_linear_infinite]"></div>
                    <div className="absolute w-72 h-72 sm:w-5 sm:h-85 rounded-full border-2 border-dashed border-red-500/50 animate-[spin_70s_linear_infinite]"></div>
                    <div className="absolute w-72 h-72 sm:w-5 sm:h-85 rounded-full border-2 border-dashed border-sky-500/50 animate-[spin_90s_linear_infinite]"></div>

                    <div className="absolute w-65 h-65 sm:w-77.5  sm:h-77.5 rounded-full border border-sky-400/20 animate-[spin_30s_linear_infinite_reverse]"></div>

                    {/* Radial Glowing Background behind Avatar */}
                    <div className="absolute w-48 h-48 sm:w-65 sm:h-65 bg-gradient-to-rfrom-cyan-500/30 to-blue-600/30 rounded-full blur-xl"></div>

                    {/* Avatar Container */}
                    <div className="relative w-50 h-50 sm:w-62.5 sm:h-62.5 rounded-full p-1.5bg-gradient-to-tr from-cyan-400 via-blue-500 to-indigo-600 shadow-2xl shadow-cyan-500/20">
                        <div className="w-full h-full rounded-full overflow-hidden border-4 border-[#0a192f] bg-[#1e3a8a]">
                            {/* ប្តូរ src ទៅជា Link រូបភាពពិតប្រាកដរបស់អ្នក */}
                            <img
                                src="/public/នក.jpg"
                                alt="Seyha Yem"
                                className="w-full h-full object-cover object-top"
                            />
                        </div>
                    </div>

                </div>

            </div>
        </div>
    );
}