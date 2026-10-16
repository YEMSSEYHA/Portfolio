import React from "react";
import Header from "./component/Header";
import Home from "./component/Home";
import About from "./component/About";
import Skill from "./component/Skill";
import Project from "./component/Project";
import Services from "./component/Services";
import Contact from "./component/Contact";
import Footer from "./component/Footer";
import { useTheme } from "./context/ThemeContext";

export default function App() {
    const { isDark } = useTheme();

    return (
        <div className={`min-h-screen font-sans selection:bg-cyan-500 selection:text-black relative transition-colors duration-300 ${
            isDark ? 'bg-[#070d19] text-slate-200' : 'bg-[#f8fafc] text-slate-800'
        }`}>
            {/* Ambient Background Gradient Circles */}
            <div className={`fixed top-0 left-1/4 w-[600px] h-[600px] rounded-full blur-[140px] pointer-events-none -z-10 transition-opacity duration-500 ${
                isDark ? 'bg-cyan-500/5 opacity-100' : 'bg-cyan-500/10 opacity-70'
            }`}></div>
            <div className={`fixed bottom-0 right-1/4 w-[600px] h-[600px] rounded-full blur-[140px] pointer-events-none -z-10 transition-opacity duration-500 ${
                isDark ? 'bg-blue-600/5 opacity-100' : 'bg-blue-600/10 opacity-70'
            }`}></div>

            <Header />

            <main>
                <div id="home">
                    <Home />
                </div>
                <div id="about">
                    <About />
                </div>
                <div id="skill">
                    <Skill />
                </div>
                <div id="project">
                    <Project />
                </div>
                <div id="services">
                    <Services />
                </div>
                <div id="contact">
                    <Contact />
                </div>
            </main>

            <Footer />
        </div>
    );
}