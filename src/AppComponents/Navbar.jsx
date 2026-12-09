import { useState } from "react";

export default function Navbar({ darkMode, setDarkMode }) {
    const [menuOpen, setMenuOpen] = useState(false);

    return (
        <nav className="sticky top-0 z-40 bg-white/85 dark:bg-slate-900/85 backdrop-blur border-b border-slate-200 dark:border-slate-800">
            <div className="max-w-5xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
                <a href="#hero" className="font-bold text-xl tracking-tight text-indigo-600 dark:text-indigo-400">
                    Edward's Personal Portfolio!
                </a>

                {/* Desktop Links */}
                <div className="hidden md:flex items-center gap-6 text-sm font-medium">
                    <a href="#about" className="hover:text-indigo-600 dark:hover:text-indigo-400 transition">About</a>
                    <a href="#projects" className="hover:text-indigo-600 dark:hover:text-indigo-400 transition">Projects</a>
                    <a href="#contact" className="hover:text-indigo-600 dark:hover:text-indigo-400 transition">Contact</a>
                    <button
                        onClick={() => setDarkMode(!darkMode)}
                        className="px-3 py-1.5 rounded-lg bg-slate-200 dark:bg-slate-800 text-xs font-semibold cursor-pointer hover:opacity-80 transition"
                    >
                        {darkMode ? "☀️ Light" : "🌙 Dark"}
                    </button>
                </div>

                {/* Mobile Controls */}
                <div className="flex items-center gap-2 md:hidden">
                    <button
                        onClick={() => setDarkMode(!darkMode)}
                        className="p-2 rounded-lg bg-slate-200 dark:bg-slate-800 text-xs"
                        aria-label="Toggle Dark Mode"
                    >
                        {darkMode ? "☀️" : "🌙"}
                    </button>
                    <button
                        onClick={() => setMenuOpen(!menuOpen)}
                        className="p-2 rounded-lg border border-slate-300 dark:border-slate-700"
                        aria-label="Toggle Menu"
                    >
                        {menuOpen ? "✕" : "☰"}
                    </button>
                </div>
            </div>

            {/* Mobile Dropdown */}
            {menuOpen && (
                <div className="md:hidden px-4 pb-4 pt-2 flex flex-col gap-3 text-sm font-medium bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800">
                    <a href="#about" onClick={() => setMenuOpen(false)}>About</a>
                    <a href="#projects" onClick={() => setMenuOpen(false)}>Projects</a>
                    <a href="#contact" onClick={() => setMenuOpen(false)}>Contact</a>
                </div>
            )}
        </nav>
    );
}
