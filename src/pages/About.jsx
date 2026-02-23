import { motion } from 'framer-motion';
import { Calendar, MapPin, Award, CheckCircle } from 'lucide-react';

export default function About() {
    const timeline = [
        {
            year: '2022',
            title: 'Began Computing Journey',
            description: 'Started exploring software development basics, focusing on web technologies and algorithmic problem solving.'
        },
        {
            year: '2023',
            title: 'First Freelance Projects',
            description: 'Built static sites, robust dashboards, and simple applications for local businesses and clients.'
        },
        {
            year: '2024 - 2025',
            title: 'Deep Dive into Architecture',
            description: 'Progressed into building complex applications including malware scanners, post-quantum cryptography tools, and cross-platform mobile apps.'
        },
        {
            year: '2026',
            title: 'Founder of BuildSmart.Labs',
            description: 'Established my own development studio in Hyderabad to deliver highly customized, premium software solutions across web, mobile, and desktop formats.'
        }
    ];

    const skills = [
        { name: 'React & Next.js (Web)', level: 95 },
        { name: 'React Native (Mobile)', level: 90 },
        { name: 'Electron & C++ (Desktop)', level: 85 },
        { name: 'Node.js & Backend Architecture', level: 90 },
        { name: 'UI/UX & Tailwind CSS', level: 95 },
        { name: 'Cybersecurity & AI Integration', level: 80 },
    ];

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">

            {/* Header */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-center max-w-3xl mx-auto mb-20"
            >
                <h1 className="text-4xl md:text-5xl font-extrabold mb-6">
                    Meet <span className="text-gold">Bhanu Prasad Rao</span>
                </h1>
                <p className="text-lg text-slate-600 dark:text-slate-400">
                    Founder of BuildSmart.Labs and an elite software engineer dedicated to crafting premium digital experiences from the ground up.
                </p>
            </motion.div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 mb-20">

                {/* Timeline */}
                <motion.div
                    initial={{ opacity: 0, x: -30 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.6 }}
                >
                    <div className="flex items-center gap-2 mb-8 border-b border-slate-200 dark:border-slate-800 pb-4">
                        <Calendar className="w-6 h-6 text-gold" />
                        <h2 className="text-2xl font-bold">Timeline & Experience</h2>
                    </div>

                    <div className="space-y-8 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-slate-300 dark:before:via-slate-700 before:to-transparent">
                        {timeline.map((item, id) => (
                            <div key={id} className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
                                <div className="flex items-center justify-center w-10 h-10 rounded-full border border-white dark:border-dark-900 bg-gold-500 text-dark-900 shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 shadow-sm z-10">
                                    <div className="w-3 h-3 bg-white rounded-full"></div>
                                </div>
                                <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] glass-panel p-6 rounded-2xl">
                                    <span className="font-bold text-gold flex items-center gap-1 text-sm mb-1">
                                        {item.year}
                                    </span>
                                    <h3 className="font-bold text-lg mb-2">{item.title}</h3>
                                    <p className="text-slate-600 dark:text-slate-400 text-sm">{item.description}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </motion.div>

                {/* Skills & Quick Bio */}
                <motion.div
                    initial={{ opacity: 0, x: 30 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.6 }}
                >
                    <div className="flex items-center gap-2 mb-8 border-b border-slate-200 dark:border-slate-800 pb-4">
                        <Award className="w-6 h-6 text-gold" />
                        <h2 className="text-2xl font-bold">Skills Profile</h2>
                    </div>

                    <div className="glass-panel p-8 rounded-2xl mb-8">
                        <div className="flex items-center gap-3 mb-6">
                            <div className="w-16 h-16 rounded-full bg-slate-200 dark:bg-slate-700 overflow-hidden border-2 border-gold flex items-center justify-center">
                                {/* Replace with your photo URL */}
                                <span className="text-xs text-slate-400">Photo</span>
                            </div>
                            <div>
                                <h3 className="text-xl font-bold">Bhanu Prasad Rao</h3>
                                <div className="flex items-center gap-1 text-slate-500 dark:text-slate-400 text-sm mt-1">
                                    <MapPin className="w-4 h-4" />
                                    Hyderabad, Telangana, India
                                </div>
                            </div>
                        </div>
                        <p className="text-slate-600 dark:text-slate-400 text-sm mb-6 leading-relaxed">
                            At BuildSmart.Labs, I specialize in full-stack architecture and engineering. Whether it is a highly responsive web portal, a cross-platform mobile application, or a robust desktop utility, I deliver pixel-perfect, scalable solutions tailored to exact client requirements.
                        </p>
                    </div>

                    {/* Skill Bars */}
                    <div className="space-y-6">
                        {skills.map((skill, index) => (
                            <div key={index}>
                                <div className="flex justify-between items-center mb-2">
                                    <span className="text-sm font-semibold flex items-center gap-2">
                                        <CheckCircle className="w-4 h-4 text-gold" />
                                        {skill.name}
                                    </span>
                                    <span className="text-xs text-slate-500">{skill.level}%</span>
                                </div>
                                <div className="w-full bg-slate-200 dark:bg-slate-800 rounded-full h-2">
                                    <motion.div
                                        initial={{ width: 0 }}
                                        whileInView={{ width: `${skill.level}%` }}
                                        viewport={{ once: true }}
                                        transition={{ duration: 1, delay: 0.2 }}
                                        className="bg-gold h-2 rounded-full"
                                    />
                                </div>
                            </div>
                        ))}
                    </div>

                </motion.div>

            </div>
        </div>
    );
}
