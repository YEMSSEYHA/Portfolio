import { Award, GraduationCap } from 'lucide-react';
import React from 'react'

export default function About() {
    return (

        <div className="relative min-h-screen w-full flex items-center justify-center bg-[#ffffff] text-slate-800 px-6 md:px-16 py-16 overflow-hidden">

            <div className="max-w-4xl w-full flex flex-col items-center text-center z-10">

                {/* Top Subtitle & Main Title */}
                <span className="text-lg font-medium text-slate-500 tracking-wide mb-2 block">
                    Get To Know More
                </span>
                <h2 className="text-4xl font-font-family text-bold text-slate-900  mb-12 ">
                    About Me
                </h2>

                {/* Profile Picture with Tech Rings */}
                <div className="relative w-55 h-55 sm:w-65 sm:h-65 flex justify-center items-center mb-12">
                    {/* Outer Halftone Tech Rings */}
                    <div className="absolute w-60 h-60 sm:w-72.5 sm:h-72.5 rounded-full border-3 border-dashed border-sky-400/30 animate-[spin_60s_linear_infinite]"></div>
                    <div className="absolute w-55 h-55 sm:w-56 sm:h-56 rounded-full border border-sky-300 animate-[spin_30s_linear_infinite_reverse]"></div>

                    <div className="absolute w-55 h-55 sm:w-64 sm:h-64 rounded-full border border-sky-500 animate-[spin_30s_linear_infinite_reverse]"></div>

                    {/* Radial Glowing Background behind Avatar */}
                    <div className="absolute w-40 h-40 sm:w-55 sm:h-55 bg-gradient-to-rfrom-cyan-400 to-blue-500 rounded-full blur-lg"></div>

                    {/* Avatar Container */}
                    <div className="relative w-40 h-40 sm:w-50 sm:h-50 rounded-full p-1 bg-gradient-to-trfrom-cyan-400 via-blue-400 to-indigo-500 shadow-xl shadow-cyan-500/10">
                        <div className="w-full h-full rounded-full overflow-hidden border-2 border-blue-500/50 bg-slate-100">
                            {/* ប្តូរ src ទៅជា Link រូបភាពពិតប្រាកដរបស់អ្នក */}
                            <img
                                src="/public/kk.jpg"
                                alt="Yem Seyha"
                                className="w-full h-full object-cover object-center"
                            />
                        </div>
                    </div>
                </div>

                {/* Info Grid Cards */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full max-w-3xl mb-10 items-stretch">

                    {/* Card 1: Experience (Left) */}
                    <div className="bg-white border border-slate-200 hover:border-sky-400 transition-all duration-300 p-6 rounded-2xl flex flex-col items-center justify-center shadow-sm hover:shadow-md">
                        <Award className="text-slate-900 mb-3" size={28} />
                        <h3 className="font-font-family text-bold text-slate-900 text-lg mb-1">Experience</h3>
                        <p className="text-sm text-sky-600 font-medium">3 Month</p>
                        <p className="text-xs text-slate-500 mt-0.5">Web Developer</p>
                    </div>

                    {/* Card 2: Education (Center - Higher Desktop Feature) */}
                    <div className="bg-white border border-slate-300 hover:border-sky-500 transition-all duration-300 p-6 rounded-2xl flex flex-col items-center justify-center shadow-sm hover:shadow-md md:-translate-y-2 md:scale-105 ring-2 ring-sky-500/5">
                        <GraduationCap className="text-slate-900 mb-3" size={30} />
                        <h3 className="font-font-family text-bold text-slate-900 text-lg mb-1">Education</h3>
                        <p className="text-sm text-sky-600 font-medium">Bachelors Degree</p>
                        <p className="text-xs text-slate-500 mt-0.5">Information Techology</p>
                    </div>

                    {/* Card 3: Experience (Right) */}
                    <div className="bg-white border border-slate-200 hover:border-sky-400 transition-all duration-300 p-6 rounded-2xl flex flex-col items-center justify-center shadow-sm hover:shadow-md">
                        <Award className="text-slate-900 mb-3" size={28} />
                        <h3 className="font-font-family text-bold text-slate-900 text-lg mb-1">Experience</h3>
                        <p className="text-sm text-sky-600 font-medium">1 Year</p>
                        <p className="text-xs text-slate-500 mt-0.5">Cameramen and Video-Editor</p>
                    </div>

                </div>

                {/* Biography Text Paragraph */}
                <div className="max-w-3xl px-4">
                    <p className="text-slate-600 text-base sm:text-lg leading-relaxed text-justify md:text-center font-normal">
                        My name is <span className="font-semibold text-slate-900">Yem Seyha</span>. I am a student at The University Of South-East Asia.
                        My major is Information Technology. I consider myself a responsible and orderly person.
                        I like to research new technology features and apply into my living life, so I'm looking forward for my first work experience.
                    </p>
                </div>

            </div>
        </div>
    );

}
