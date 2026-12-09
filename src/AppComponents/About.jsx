import { profile, skills } from "../AppData/PortfolioData";

export default function About() {
    return (
        <section id="about" className="space-y-6 scroll-mt-20">
            <h2 className="text-2xl font-bold">About & Skills</h2>
            <p className="text-slate-600 dark:text-slate-400 leading-relaxed max-w-3xl">
                {profile.about}
            </p>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                {skills.map(({ id, name, category }) => (
                    <div
                        key={id}
                        className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-xs"
                    >
                        <p className="font-semibold">{name}</p>
                        <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">{category}</p>
                    </div>
                ))}
            </div>
        </section>
    );
}
