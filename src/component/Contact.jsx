import React, { useState } from 'react';
import { 
    Mail, 
    Send, 
    Copy, 
    Check, 
    MapPin, 
    MessageSquare, 
    ExternalLink 
} from 'lucide-react';
import { FaTelegramPlane, FaGithub, FaFacebook, FaTiktok } from 'react-icons/fa';
import { useTheme } from '../context/ThemeContext';

export default function Contact() {
    const { isDark } = useTheme();
    const [copiedEmail, setCopiedEmail] = useState(false);
    const [formSubmitted, setFormSubmitted] = useState(false);
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        subject: '',
        message: ''
    });

    const handleCopyEmail = () => {
        navigator.clipboard.writeText('seyhafk900@gmail.com');
        setCopiedEmail(true);
        setTimeout(() => setCopiedEmail(false), 3000);
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        const mailtoUrl = `mailto:seyhafk900@gmail.com?subject=${encodeURIComponent(formData.subject || 'Portfolio Contact Inquiry')}&body=${encodeURIComponent(`From: ${formData.name} (${formData.email})\n\nMessage:\n${formData.message}`)}`;
        window.location.href = mailtoUrl;
        setFormSubmitted(true);
        setTimeout(() => {
            setFormData({ name: '', email: '', subject: '', message: '' });
            setFormSubmitted(false);
        }, 6000);
    };

    const contactMethods = [
        {
            icon: Mail,
            label: "Email Address",
            value: "seyhafk900@gmail.com",
            action: handleCopyEmail,
            actionLabel: copiedEmail ? "Copied!" : "Copy",
            actionIcon: copiedEmail ? Check : Copy,
            color: "text-cyan-500",
            bg: isDark ? "bg-cyan-500/10 border-cyan-500/20" : "bg-cyan-50 border-cyan-200"
        },
        {
            icon: FaTelegramPlane,
            label: "Telegram",
            value: "@SEYHACAMBO",
            link: "https://t.me/SEYHACAMBO",
            actionLabel: "Message",
            actionIcon: ExternalLink,
            color: "text-sky-500",
            bg: isDark ? "bg-sky-500/10 border-sky-500/20" : "bg-sky-50 border-sky-200"
        },
        {
            icon: FaGithub,
            label: "GitHub",
            value: "github.com/seyhayem",
            link: "https://github.com/seyhayem",
            actionLabel: "Follow",
            actionIcon: ExternalLink,
            color: isDark ? "text-slate-300" : "text-slate-700",
            bg: isDark ? "bg-slate-700/20 border-slate-700/40" : "bg-slate-100 border-slate-200"
        },
        {
            icon: MapPin,
            label: "Location",
            value: "Siem Reap, Cambodia",
            color: "text-emerald-500",
            bg: isDark ? "bg-emerald-500/10 border-emerald-500/20" : "bg-emerald-50 border-emerald-200"
        }
    ];

    const socials = [
        { icon: FaFacebook, href: "https://www.facebook.com/share/18sWSkcqew/?mibextid=wwXIfr", label: "Facebook", hover: "hover:text-blue-500 hover:border-blue-500/40" },
        { icon: FaTelegramPlane, href: "https://t.me/SEYHACAMBO", label: "Telegram", hover: "hover:text-sky-500 hover:border-sky-500/40" },
        { icon: FaGithub, href: "https://github.com/seyhayem", label: "GitHub", hover: isDark ? "hover:text-white hover:border-white/40" : "hover:text-black hover:border-slate-400" },
        { icon: FaTiktok, href: "https://www.tiktok.com/@puha077?_r=1&_t=ZS-96ZbN9P9DUe", label: "TikTok", hover: "hover:text-pink-500 hover:border-pink-500/40" }
    ];

    return (
        <section className={`relative py-20 px-4 sm:px-6 lg:px-8 border-t transition-colors duration-300 overflow-hidden ${
            isDark ? 'bg-slate-950/80 border-slate-900' : 'bg-slate-50 border-slate-200/80'
        }`}>
            {/* Ambient Background */}
            <div className={`absolute top-1/2 left-1/4 w-96 h-96 rounded-full blur-3xl pointer-events-none ${
                isDark ? 'bg-cyan-500/5' : 'bg-cyan-500/10'
            }`}></div>

            <div className="max-w-6xl w-full mx-auto relative z-10">

                {/* Section Header */}
                <div className="text-center max-w-2xl mx-auto mb-16">
                    <span className={`inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full text-xs font-semibold uppercase tracking-wider mb-3 ${
                        isDark ? 'bg-slate-900 border border-slate-800 text-cyan-400' : 'bg-white border border-slate-200 text-cyan-600 shadow-sm'
                    }`}>
                        <MessageSquare size={13} />
                        Get In Touch
                    </span>
                    <h2 className={`text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight font-heading ${
                        isDark ? 'text-white' : 'text-slate-900'
                    }`}>
                        Let's Work <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-600">Together</span>
                    </h2>
                    <p className={`text-sm sm:text-base mt-3 ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
                        Have a project in mind, need a developer, or just want to connect? Reach out anytime!
                    </p>
                </div>

                {/* Content Grid */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">

                    {/* Left: Contact Info & Channels */}
                    <div className="lg:col-span-5 space-y-6">
                        
                        <div className={`p-6 rounded-3xl backdrop-blur-md border transition-colors ${
                            isDark
                                ? 'bg-slate-900/60 border-slate-800/80'
                                : 'bg-white border-slate-200 shadow-sm'
                        }`}>
                            <h3 className={`font-heading font-bold text-xl mb-2 ${isDark ? 'text-white' : 'text-slate-900'}`}>
                                Direct Contact Channels
                            </h3>
                            <p className={`text-xs sm:text-sm leading-relaxed mb-6 ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
                                Feel free to reach out via email or message directly on Telegram for rapid responses.
                            </p>

                            <div className="space-y-3.5">
                                {contactMethods.map((method, idx) => {
                                    const Icon = method.icon;
                                    const ActionIcon = method.actionIcon;
                                    return (
                                        <div
                                            key={idx}
                                            className={`p-3.5 rounded-2xl border flex items-center justify-between group transition ${
                                                isDark
                                                    ? 'bg-slate-950/70 border-slate-800/80 hover:border-slate-700'
                                                    : 'bg-slate-50 border-slate-200 hover:border-slate-300'
                                            }`}
                                        >
                                            <div className="flex items-center gap-3.5 overflow-hidden">
                                                <div className={`w-10 h-10 rounded-xl ${method.bg} border flex items-center justify-center shrink-0 ${method.color}`}>
                                                    <Icon size={18} />
                                                </div>
                                                <div className="overflow-hidden">
                                                    <p className={`text-[10px] uppercase font-semibold tracking-wider ${
                                                        isDark ? 'text-slate-500' : 'text-slate-400'
                                                    }`}>
                                                        {method.label}
                                                    </p>
                                                    <p className={`text-xs sm:text-sm font-medium truncate ${
                                                        isDark ? 'text-slate-200' : 'text-slate-800'
                                                    }`}>
                                                        {method.value}
                                                    </p>
                                                </div>
                                            </div>

                                            {method.action && (
                                                <button
                                                    onClick={method.action}
                                                    className={`shrink-0 ml-2 px-2.5 py-1 rounded-lg text-xs font-semibold flex items-center gap-1 border transition cursor-pointer ${
                                                        isDark
                                                            ? 'bg-slate-800 hover:bg-slate-700 text-cyan-400 border-slate-700'
                                                            : 'bg-white hover:bg-slate-100 text-cyan-600 border-slate-300 shadow-xs'
                                                    }`}
                                                >
                                                    {ActionIcon && <ActionIcon size={12} />}
                                                    <span>{method.actionLabel}</span>
                                                </button>
                                            )}

                                            {method.link && (
                                                <a
                                                    href={method.link}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    className={`shrink-0 ml-2 px-2.5 py-1 rounded-lg text-xs font-semibold flex items-center gap-1 border transition cursor-pointer ${
                                                        isDark
                                                            ? 'bg-slate-800 hover:bg-slate-700 text-cyan-400 border-slate-700'
                                                            : 'bg-white hover:bg-slate-100 text-cyan-600 border-slate-300 shadow-xs'
                                                    }`}
                                                >
                                                    {ActionIcon && <ActionIcon size={12} />}
                                                    <span>{method.actionLabel}</span>
                                                </a>
                                            )}
                                        </div>
                                    );
                                })}
                            </div>

                            {/* Social Presence */}
                            <div className={`mt-8 pt-6 border-t ${isDark ? 'border-slate-800/80' : 'border-slate-100'}`}>
                                <p className={`text-xs font-semibold uppercase tracking-wider mb-4 ${
                                    isDark ? 'text-slate-400' : 'text-slate-500'
                                }`}>
                                    Follow & Connect On Socials
                                </p>
                                <div className="flex items-center gap-3">
                                    {socials.map((s, idx) => (
                                        <a
                                            key={idx}
                                            href={s.href}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            title={s.label}
                                            className={`w-10 h-10 rounded-xl border flex items-center justify-center transition-all duration-300 hover:scale-110 ${s.hover} ${
                                                isDark
                                                    ? 'bg-slate-950 border-slate-800 text-slate-400'
                                                    : 'bg-slate-50 border-slate-200 text-slate-600 shadow-xs'
                                            }`}
                                        >
                                            <s.icon size={17} />
                                        </a>
                                    ))}
                                </div>
                            </div>

                        </div>

                    </div>

                    {/* Right: Interactive Message Form */}
                    <div className="lg:col-span-7">
                        <div className={`p-6 sm:p-8 rounded-3xl backdrop-blur-md border shadow-xl transition-colors ${
                            isDark
                                ? 'bg-slate-900/60 border-slate-800/80 shadow-black/20'
                                : 'bg-white border-slate-200 shadow-slate-200/50'
                        }`}>
                            <h3 className={`font-heading font-bold text-xl mb-1 ${isDark ? 'text-white' : 'text-slate-900'}`}>
                                Send a Message
                            </h3>
                            <p className={`text-xs sm:text-sm mb-6 ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
                                Fill out the form below to send an inquiry directly to my inbox.
                            </p>

                            {formSubmitted && (
                                <div className="mb-6 p-4 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-600 dark:text-emerald-300 text-sm flex items-center gap-3 animate-fadeIn">
                                    <Check size={18} className="shrink-0 text-emerald-500" />
                                    <span>Thank you! Your email client has been prepared. I will reply to you as soon as possible.</span>
                                </div>
                            )}

                            <form onSubmit={handleSubmit} className="space-y-4">
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                    <div>
                                        <label className={`block text-xs font-semibold mb-1.5 uppercase tracking-wide ${
                                            isDark ? 'text-slate-300' : 'text-slate-700'
                                        }`}>
                                            Your Name <span className="text-rose-500">*</span>
                                        </label>
                                        <input
                                            type="text"
                                            required
                                            placeholder="Seyha, John Doe..."
                                            value={formData.name}
                                            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                            className={`w-full px-4 py-2.5 rounded-xl border text-sm outline-none transition ${
                                                isDark
                                                    ? 'bg-slate-950/80 border-slate-800 text-white placeholder-slate-600 focus:border-cyan-500'
                                                    : 'bg-slate-50 border-slate-200 text-slate-900 placeholder-slate-400 focus:border-cyan-500 focus:bg-white'
                                            }`}
                                        />
                                    </div>
                                    <div>
                                        <label className={`block text-xs font-semibold mb-1.5 uppercase tracking-wide ${
                                            isDark ? 'text-slate-300' : 'text-slate-700'
                                        }`}>
                                            Your Email <span className="text-rose-500">*</span>
                                        </label>
                                        <input
                                            type="email"
                                            required
                                            placeholder="example@mail.com"
                                            value={formData.email}
                                            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                            className={`w-full px-4 py-2.5 rounded-xl border text-sm outline-none transition ${
                                                isDark
                                                    ? 'bg-slate-950/80 border-slate-800 text-white placeholder-slate-600 focus:border-cyan-500'
                                                    : 'bg-slate-50 border-slate-200 text-slate-900 placeholder-slate-400 focus:border-cyan-500 focus:bg-white'
                                            }`}
                                        />
                                    </div>
                                </div>

                                <div>
                                    <label className={`block text-xs font-semibold mb-1.5 uppercase tracking-wide ${
                                        isDark ? 'text-slate-300' : 'text-slate-700'
                                    }`}>
                                        Subject
                                    </label>
                                    <input
                                        type="text"
                                        placeholder="Web Development Project / Freelance Opportunity"
                                        value={formData.subject}
                                        onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                                        className={`w-full px-4 py-2.5 rounded-xl border text-sm outline-none transition ${
                                            isDark
                                                ? 'bg-slate-950/80 border-slate-800 text-white placeholder-slate-600 focus:border-cyan-500'
                                                : 'bg-slate-50 border-slate-200 text-slate-900 placeholder-slate-400 focus:border-cyan-500 focus:bg-white'
                                        }`}
                                    />
                                </div>

                                <div>
                                    <label className={`block text-xs font-semibold mb-1.5 uppercase tracking-wide ${
                                        isDark ? 'text-slate-300' : 'text-slate-700'
                                    }`}>
                                        Message <span className="text-rose-500">*</span>
                                    </label>
                                    <textarea
                                        rows={5}
                                        required
                                        placeholder="Hello Seyha, I would like to discuss a project regarding..."
                                        value={formData.message}
                                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                                        className={`w-full px-4 py-2.5 rounded-xl border text-sm outline-none transition resize-none ${
                                            isDark
                                                ? 'bg-slate-950/80 border-slate-800 text-white placeholder-slate-600 focus:border-cyan-500'
                                                : 'bg-slate-50 border-slate-200 text-slate-900 placeholder-slate-400 focus:border-cyan-500 focus:bg-white'
                                        }`}
                                    ></textarea>
                                </div>

                                <button
                                    type="submit"
                                    className="w-full sm:w-auto flex items-center justify-center gap-2 px-8 py-3 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white font-semibold text-sm shadow-md shadow-cyan-500/25 hover:shadow-cyan-500/40 hover:-translate-y-0.5 transition-all cursor-pointer"
                                >
                                    <Send size={15} />
                                    <span>Send Message</span>
                                </button>
                            </form>
                        </div>
                    </div>

                </div>

            </div>
        </section>
    );
}