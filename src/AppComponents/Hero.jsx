import { profile } from "../AppData/PortfolioData";

export default function Hero() {
    return (
        <section id="hero" className="relative overflow-hidden rounded-2xl pt-12 pb-16 px-6 text-center sm:text-left">
            {/* Background GIF */}
            <div
                className="absolute inset-0 bg-cover bg-center opacity-100 dark:opacity-70 pointer-events-none"
                style={{ backgroundImage: "url('https://media1.tenor.com/m/XDcp1VMRlSsAAAAd/sonic-evil-sonic-gif.gif')" }}
            />

            {/* Bottom Fade Overlay */}
            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-slate-50/0 to-slate-50 dark:via-slate-950/60 dark:to-slate-950 pointer-events-none" />

            {/* Content */}
            <div className="relative z-10 space-y-5">
                <p className="text-sm font-semibold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
                    {profile.role}
                </p>
                <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-slate-200">
                    Hi, I’m {profile.name}.
                </h1>
                <p className="max-w-2xl text-slate-200 dark:text-slate-400 text-base sm:text-lg leading-relaxed">
                    {profile.tagline}
                </p>
                <div className="flex flex-wrap gap-3 justify-center sm:justify-start pt-2">
                    <a
                        href="#projects"
                        className="px-5 py-2.5 rounded-lg bg-indigo-600 text-white font-medium hover:bg-indigo-700 transition"
                    >
                        View Projects
                    </a>
                    <a
                        href="#contact"
                        className="px-5 py-2.5 rounded-lg border border-white dark:border-slate-700 font-medium hover:bg-slate-100 dark:hover:bg-slate-800 transition"
                    >
                        Get in Touch
                    </a>
                </div>
            </div>
        </section>
    );
}

