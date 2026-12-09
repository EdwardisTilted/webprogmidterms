import { useState, useEffect } from "react";
import Navbar from "./AppComponents/Navbar";
import Hero from "./AppComponents/Hero";
import About from "./AppComponents/About";
import Projects from "./AppComponents/Projects";
import Contact from "./AppComponents/Contact";

export default function App() {
    const [darkMode, setDarkMode] = useState(() => {
        return localStorage.getItem("theme") === "dark";
    });

    useEffect(() => {
        const root = document.documentElement;
        if (darkMode) {
            root.classList.add("dark");
            localStorage.setItem("theme", "dark");
        } else {
            root.classList.remove("dark");
            localStorage.setItem("theme", "light");
        }
    }, [darkMode]);

    return (
        <div className="min-h-screen bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100 transition-colors duration-300">
            <Navbar darkMode={darkMode} setDarkMode={setDarkMode} />
            <main className="max-w-5xl mx-auto px-4 sm:px-6 space-y-24 py-12">
                <Hero />
                <About />
                <Projects />
                <Contact />
            </main>
            <footer className="text-center py-6 text-sm text-slate-500 border-t border-slate-200 dark:border-slate-800">
                © {new Date().getFullYear()} Edward. Built with React, Vite & Tailwind CSS.
            </footer>
        </div>
    );
}
