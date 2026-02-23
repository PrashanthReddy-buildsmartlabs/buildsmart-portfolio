import { motion } from 'framer-motion';
import { Lightbulb, Code2, Database, LayoutTemplate } from 'lucide-react';

export default function Ideas() {
    const categories = [
        {
            title: "Web Applications",
            icon: <LayoutTemplate className="w-6 h-6 text-gold" />,
            ideas: [
                { name: "SaaS Admin Dashboard", desc: "A robust dashboard for managing users and data." },
                { name: "E-Commerce Storefront", desc: "A modern, fast template for selling physical or digital goods." },
                { name: "Real Estate Portal", desc: "Property listing template with advanced filtering." },
            ]
        },
        {
            title: "Mobile Applications",
            icon: <Code2 className="w-6 h-6 text-gold" />,
            ideas: [
                { name: "Fitness Tracker App", desc: "React Native app for logging workouts and diet." },
                { name: "Local Delivery App", desc: "Driver and Customer tracking app template." },
            ]
        },
        {
            title: "Desktop Applications",
            icon: <Database className="w-6 h-6 text-gold" />,
            ideas: [
                { name: "Inventory Management System", desc: "Electron-based desktop app for local shop management." },
                { name: "Cybersecurity Utility Tool", desc: "Post-quantum cryptography or malware scanning standalone." }
            ]
        }
    ];

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 flex flex-col min-h-screen">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-center max-w-3xl mx-auto mb-16"
            >
                <span className="inline-flex items-center justify-center p-3 bg-gold/10 text-gold rounded-full mb-4">
                    <Lightbulb className="w-8 h-8" />
                </span>
                <h1 className="text-4xl md:text-5xl font-extrabold mb-6">
                    Project <span className="text-gold">Ideas</span>
                </h1>
                <p className="text-lg text-slate-600 dark:text-slate-400">
                    Looking for inspiration or need a starting point? Browse these concepts. I can build any of these fully custom tailored to your business.
                </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {categories.map((category, idx) => (
                    <motion.div
                        key={idx}
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.4, delay: idx * 0.1 }}
                        className="glass-card p-6 border-t-4 border-t-gold text-left"
                    >
                        <div className="flex items-center gap-3 mb-6 border-b border-slate-100 dark:border-slate-800 pb-4">
                            <div className="p-2 bg-slate-50 dark:bg-dark-900 rounded-lg">
                                {category.icon}
                            </div>
                            <h2 className="text-xl font-bold">{category.title}</h2>
                        </div>

                        <ul className="space-y-6">
                            {category.ideas.map((idea, i) => (
                                <li key={i}>
                                    <h3 className="font-semibold text-slate-900 dark:text-white mb-1">{idea.name}</h3>
                                    <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed">{idea.desc}</p>
                                </li>
                            ))}
                        </ul>
                    </motion.div>
                ))}
            </div>

            <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                className="mt-20 p-8 glass-panel rounded-2xl text-center max-w-4xl mx-auto border-dashed border-2 bg-transparent border-gold/40"
            >
                <h3 className="text-xl font-bold mb-3">Have a different idea?</h3>
                <p className="text-slate-600 dark:text-slate-400 mb-6">
                    I do full custom builds for web, mobile, and desktop starting at ₹5,000.
                </p>
                <a href="/contact" className="btn-primary inline-flex">
                    Let's discuss your project
                </a>
            </motion.div>
        </div>
    );
}
