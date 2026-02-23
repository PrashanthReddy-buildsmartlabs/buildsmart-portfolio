import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ExternalLink, Github, X, Maximize2, Code } from 'lucide-react';

export default function ProjectCard({ project, index = 0 }) {
    const [isModalOpen, setIsModalOpen] = useState(false);

    return (
        <>
            <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="glass-card flex flex-col h-full group relative"
            >
                <div
                    className="relative overflow-hidden aspect-video bg-slate-200 dark:bg-slate-800 cursor-pointer"
                    onClick={() => setIsModalOpen(true)}
                >
                    <div className="absolute inset-0 bg-gradient-to-t from-dark-900/80 to-transparent z-10" />
                    {project.image ? (
                        <img
                            src={project.image}
                            alt={project.title}
                            className="object-cover w-full h-full transition-transform duration-500 group-hover:scale-110 group-hover:blur-[2px]"
                        />
                    ) : (
                        <div className="w-full h-full flex items-center justify-center text-slate-400">
                            <span className="text-sm">Screenshot Placeholder</span>
                        </div>
                    )}

                    <div className="absolute inset-0 z-20 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                        <div className="p-3 bg-dark-900/50 rounded-full backdrop-blur-sm border border-gold/30 text-gold shadow-lg shadow-gold/20">
                            <Maximize2 className="w-6 h-6" />
                        </div>
                    </div>

                    <div className="absolute top-3 left-3 z-30 flex gap-2 flex-wrap">
                        {project.tags?.map((tag) => (
                            <span
                                key={tag}
                                className="px-2 py-1 text-xs font-medium rounded-full bg-dark-900/60 text-gold-400 backdrop-blur-md border border-gold-500/30"
                            >
                                {tag}
                            </span>
                        ))}
                    </div>
                </div>

                <div className="p-6 flex flex-col flex-grow">
                    <h3 className="text-xl font-bold mb-2 group-hover:text-gold transition-colors cursor-pointer" onClick={() => setIsModalOpen(true)}>
                        {project.title}
                    </h3>
                    <p className="text-sm text-slate-600 dark:text-slate-400 mb-6 flex-grow line-clamp-2">
                        {project.description}
                    </p>

                    <div className="flex items-center gap-3 mt-auto pt-4 border-t border-slate-100 dark:border-slate-800">
                        {project.demoUrl && (
                            <a
                                href={project.demoUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex-1 inline-flex justify-center items-center gap-2 py-2 px-4 bg-gold text-dark-900 font-medium rounded-lg hover:bg-gold-500 transition-colors text-sm"
                            >
                                <ExternalLink className="w-4 h-4" />
                                Live Demo
                            </a>
                        )}
                        {project.githubUrl && (
                            <a
                                href={project.githubUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex justify-center items-center p-2 text-slate-700 dark:text-slate-300 bg-slate-100 dark:bg-slate-800 rounded-lg hover:text-gold hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors"
                            >
                                <Github className="w-5 h-5" />
                            </a>
                        )}
                    </div>
                </div>
            </motion.div>

            <AnimatePresence>
                {isModalOpen && (
                    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 overflow-hidden">
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            onClick={() => setIsModalOpen(false)}
                            className="absolute inset-0 bg-dark-900/80 backdrop-blur-sm cursor-pointer"
                        />

                        <motion.div
                            initial={{ opacity: 0, scale: 0.95, y: 20 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.95, y: 20 }}
                            className="relative w-full max-w-4xl bg-white dark:bg-dark-800 rounded-2xl shadow-2xl overflow-hidden glass-panel border border-gold-500/20 z-10 flex flex-col max-h-[90vh]"
                        >
                            <button
                                onClick={() => setIsModalOpen(false)}
                                className="absolute top-4 right-4 z-50 p-2 bg-dark-900/50 hover:bg-gold hover:text-dark-900 text-white rounded-full backdrop-blur-md transition-colors"
                                aria-label="Close modal"
                            >
                                <X className="w-5 h-5" />
                            </button>

                            <div className="overflow-y-auto w-full flex-grow custom-scrollbar">
                                <div className="w-full h-64 sm:h-80 md:h-[400px] bg-slate-200 dark:bg-slate-900 relative">
                                    {project.image ? (
                                        <img src={project.image} alt={project.title} className="w-full h-full object-cover" />
                                    ) : null}
                                    <div className="absolute inset-0 bg-gradient-to-t from-dark-900 via-transparent to-transparent" />

                                    <div className="absolute bottom-0 left-0 p-6 md:p-10 w-full z-20">
                                        <div className="flex gap-2 mb-3 flex-wrap">
                                            {project.tags?.map((tag) => (
                                                <span key={tag} className="px-3 py-1 text-xs font-bold rounded-full bg-gold text-dark-900 shadow-md">
                                                    {tag}
                                                </span>
                                            ))}
                                        </div>
                                        <h2 className="text-3xl md:text-5xl font-extrabold text-white mb-2 drop-shadow-lg">{project.title}</h2>
                                    </div>
                                </div>

                                <div className="p-6 md:p-10 bg-white dark:bg-dark-800">
                                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                                        <div className="md:col-span-2">
                                            <h3 className="text-xl font-bold mb-4">About this project</h3>
                                            <p className="text-slate-600 dark:text-slate-300 leading-relaxed max-w-none">
                                                {project.description}
                                                <br /><br />
                                                [Detailed case study or extended description can go here for the modal view. This modal gives recruiters and clients an extended look at the design decisions, architecture challenges, and tools used to build the product.]
                                            </p>
                                        </div>
                                        <div className="space-y-6">
                                            <div className="bg-slate-50 dark:bg-dark-900/50 p-6 rounded-xl border border-slate-100 dark:border-slate-800">
                                                <h4 className="font-bold text-sm text-slate-400 uppercase tracking-wider mb-4">Tech Stack</h4>
                                                <ul className="space-y-3">
                                                    {project.tags?.map((tag) => (
                                                        <li key={tag} className="flex items-center gap-3 text-sm font-medium">
                                                            <Code className="w-4 h-4 text-gold" /> {tag}
                                                        </li>
                                                    ))}
                                                </ul>
                                            </div>

                                            <div className="pt-6 border-t border-slate-200 dark:border-slate-700 space-y-3">
                                                {project.demoUrl && (
                                                    <a href={project.demoUrl} target="_blank" rel="noopener noreferrer" className="btn-primary w-full shadow-lg shadow-gold/20 flex justify-center items-center">
                                                        Launch Live Demo <ExternalLink className="w-4 h-4 ml-2" />
                                                    </a>
                                                )}
                                                {project.githubUrl && (
                                                    <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className="btn-secondary w-full flex justify-center items-center">
                                                        View Source Code <Github className="w-4 h-4 ml-2" />
                                                    </a>
                                                )}
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>
        </>
    );
}
