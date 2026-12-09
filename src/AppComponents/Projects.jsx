import { useState, useMemo } from "react";
import { projects } from "../AppData/PortfolioData";

export default function Projects() {
    const [selectedCategory, setSelectedCategory] = useState("All");
    const [activeProject, setActiveProject] = useState(null);

    const filteredProjects = useMemo(() => {
        if (selectedCategory === "All") return projects;
        return projects.filter((p) => p.category === selectedCategory);
    }, [selectedCategory]);

    return (
        <section id="projects" className="space-y-6 scroll-mt-20">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <h2 className="text-2xl font-bold">Projects Showcase</h2>
                <div className="flex gap-2">
                    {["All", "WebProg", "USERDES", "Outsystems", "Java"].map((cat) => (
                        <button
                            key={cat}
                            onClick={() => setSelectedCategory(cat)}
                            className={`px-3.5 py-1.5 rounded-lg text-sm font-medium cursor-pointer transition ${
                                selectedCategory === cat
                                    ? "bg-indigo-600 text-white"
                                    : "bg-slate-200 dark:bg-slate-800 hover:bg-slate-300 dark:hover:bg-slate-700"
                            }`}
                        >
                            {cat}
                        </button>
                    ))}
                </div>
            </div>

            <div className="grid sm:grid-cols-2 gap-6">
                {filteredProjects.map((project) => (
                    <div
                        key={project.id}
                        className="p-5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 flex flex-col justify-between space-y-4 shadow-xs"
                    >
                        <div className="space-y-2">
                            <span className="text-xs font-semibold uppercase tracking-wide text-indigo-600 dark:text-indigo-400">
                                {project.category}
                            </span>
                            <h3 className="text-xl font-bold">{project.title}</h3>
                            <p className="text-sm text-slate-600 dark:text-slate-400">
                                {project.description}
                            </p>
                            <div className="flex flex-wrap gap-2 pt-2">
                                {project.tags.map((tag) => (
                                    <span
                                        key={tag}
                                        className="px-2.5 py-0.5 text-xs rounded-md bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300"
                                    >
                                        {tag}
                                    </span>
                                ))}
                            </div>
                        </div>
                        <button
                            onClick={() => setActiveProject(project)}
                            className="text-sm font-semibold text-indigo-600 dark:text-indigo-400 hover:underline self-start cursor-pointer"
                        >
                            View Details
                        </button>
                    </div>
                ))}
            </div>

            {/* Project Details Modal */}
            {activeProject && (
                <div
                    className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4"
                    onClick={() => setActiveProject(null)}
                >
                    <div
                        className="bg-white dark:bg-slate-900 max-w-md w-full p-6 rounded-2xl space-y-4 border border-slate-200 dark:border-slate-700 shadow-xl"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <span className="text-xs font-semibold uppercase text-indigo-600 dark:text-indigo-400">
                            {activeProject.category}
                        </span>
                        <h3 className="text-xl font-bold">{activeProject.title}</h3>
                        <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                            {activeProject.details}
                        </p>
                        <div className="flex justify-between items-center pt-3 border-t border-slate-200 dark:border-slate-800">
                            <a
                                href={activeProject.repoLink}
                                target="_blank"
                                rel="noreferrer"
                                className="text-sm font-semibold text-indigo-600 dark:text-indigo-400 hover:underline"
                            >
                                Go To Project
                            </a>
                            <button
                                onClick={() => setActiveProject(null)}
                                className="px-4 py-1.5 rounded-lg bg-slate-200 dark:bg-slate-800 text-sm font-medium cursor-pointer"
                            >
                                Close
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </section>
    );
}
