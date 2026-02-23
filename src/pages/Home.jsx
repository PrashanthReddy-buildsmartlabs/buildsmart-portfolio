import { motion } from 'framer-motion';
import { ArrowRight, Sparkles, Terminal, Mail, Phone, MapPin, Quote } from 'lucide-react';
import { Link } from 'react-router-dom';
import ProjectCard from '../components/ProjectCard';

export default function Home() {
    const featuredProjects = [
        {
            id: 1,
            title: 'Enterprise Management System',
            description: 'Comprehensive dashboard for resource tracking, user roles, and advanced analytics reporting.',
            tags: ['React', 'Node.js', 'PostgreSQL'],
            demoUrl: '#',
            githubUrl: '#',
            image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=800'
        },
        {
            id: 2,
            title: 'E-Commerce Platform',
            description: 'High-performance storefront with integrated payment gateways, cart management, and admin controls.',
            tags: ['Next.js', 'Stripe', 'Tailwind'],
            demoUrl: '#',
            githubUrl: '#',
            image: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&q=80&w=800'
        },
        {
            id: 3,
            title: 'Mobile Delivery App',
            description: 'Cross-platform mobile application for real-time order tracking and driver routing.',
            tags: ['React Native', 'Firebase', 'Maps API'],
            demoUrl: '#',
            githubUrl: '#',
            image: 'https://images.unsplash.com/photo-1512428559087-560fa5ceab42?auto=format&fit=crop&q=80&w=800'
        }
    ];

    const testimonials = [
        { text: "Bhanu delivered our custom dashboard ahead of schedule. The code quality and responsive design exceeded our expectations.", author: "Tech Startup CEO" },
        { text: "The premium template we bought saved us weeks of work. Getting the basic customization service was incredibly fast and smooth.", author: "Agency Director" },
        { text: "Highly recommend BuildSmart.Labs for any complex web application. The performance optimization on our site is phenomenal.", author: "E-commerce Founder" },
    ];

    return (
        <div className="flex flex-col min-h-screen">
            {/* Hero Section */}
            <section className="relative pt-32 pb-20 overflow-hidden">
                <div className="absolute inset-0 z-0">
                    <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[500px] opacity-20 bg-gold-500 rounded-full blur-[120px] mix-blend-screen" />
                </div>

                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-panel mb-8 border-gold-500/30 text-gold-600 dark:text-gold-400 font-medium text-sm shadow-md"
                    >
                        <Sparkles className="w-4 h-4" />
                        <span>Welcome to BuildSmart.Labs</span>
                    </motion.div>

                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.1 }}
                        className="text-5xl md:text-7xl font-extrabold tracking-tight mb-6"
                    >
                        Engineering <br className="hidden md:block" />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-gold-400 to-gold-600">
                            Digital Excellence
                        </span>
                    </motion.h1>

                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                        className="text-lg md:text-xl text-slate-600 dark:text-slate-400 max-w-2xl mx-auto mb-10"
                    >
                        Hi, I'm Bhanu Prasad Rao. I craft premium web, mobile, and desktop applications.
                        Hire me for custom builds starting at ₹5,000, or purchase my production-ready templates.
                    </motion.p>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.3 }}
                        className="flex flex-col sm:flex-row items-center justify-center gap-4"
                    >
                        <Link to="/services" className="btn-primary w-full sm:w-auto text-lg px-8">
                            Hire Me for Custom Dev
                            <ArrowRight className="w-5 h-5 ml-2" />
                        </Link>
                        <Link to="/templates" className="btn-secondary w-full sm:w-auto text-lg px-8">
                            <Terminal className="w-5 h-5 mr-2" />
                            Browse Templates
                        </Link>
                    </motion.div>
                </div>
            </section>

            {/* Quick Links Banner */}
            <section className="border-y border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-dark-800/50 py-8">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex flex-wrap justify-center gap-4 md:gap-12">
                        <Link to="/ideas" className="text-slate-600 dark:text-slate-300 hover:text-gold font-medium transition-colors flex items-center gap-2">
                            💡 Need Project Ideas?
                        </Link>
                        <Link to="/portfolio" className="text-slate-600 dark:text-slate-300 hover:text-gold font-medium transition-colors flex items-center gap-2">
                            🚀 View Portfolio
                        </Link>
                        <Link to="/about" className="text-slate-600 dark:text-slate-300 hover:text-gold font-medium transition-colors flex items-center gap-2">
                            👨‍💻 About Bhanu
                        </Link>
                        <Link to="/contact" className="text-slate-600 dark:text-slate-300 hover:text-gold font-medium transition-colors flex items-center gap-2">
                            ✉️ Contact Now
                        </Link>
                    </div>
                </div>
            </section>

            {/* Featured Projects Section */}
            <section className="py-20">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-between items-end mb-12">
                        <div>
                            <h2 className="text-3xl md:text-4xl font-bold mb-4">Featured Work</h2>
                            <p className="text-slate-600 dark:text-slate-400 max-w-2xl">
                                A selection of high-performance applications built from scratch.
                            </p>
                        </div>
                        <Link to="/portfolio" className="hidden md:flex items-center text-gold hover:text-gold-500 font-medium transition-colors">
                            View All Projects
                            <ArrowRight className="w-4 h-4 ml-1" />
                        </Link>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {featuredProjects.map((project, index) => (
                            <ProjectCard key={project.id} project={project} index={index} />
                        ))}
                    </div>
                </div>
            </section>

            {/* Visual Gallery / Setup Showcase */}
            <section className="py-20 bg-slate-50 dark:bg-dark-800/50 border-y border-slate-200 dark:border-slate-800">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <h2 className="text-3xl font-bold text-center mb-12">Design & Engineering Gallery</h2>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 auto-rows-[200px]">
                        {/* Mosaic Grid Items */}
                        <div className="col-span-2 row-span-2 rounded-2xl overflow-hidden relative group">
                            <img src="https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&q=80&w=1200" alt="Setup" className="w-full h-full object-cover transition duration-500 group-hover:scale-105" />
                            <div className="absolute inset-0 bg-dark-900/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                                <span className="text-white font-bold text-lg border border-white/30 backdrop-blur-sm px-4 py-2 rounded-xl">Workspace Setup</span>
                            </div>
                        </div>
                        <div className="rounded-2xl overflow-hidden relative group">
                            <img src="https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&q=80&w=600" alt="Code" className="w-full h-full object-cover transition duration-500 group-hover:scale-105" />
                        </div>
                        <div className="rounded-2xl overflow-hidden relative group">
                            <img src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=600" alt="Dashboard" className="w-full h-full object-cover transition duration-500 group-hover:scale-105" />
                        </div>
                        <div className="col-span-2 rounded-2xl overflow-hidden relative group">
                            <img src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=1000" alt="Analytics" className="w-full h-full object-cover transition duration-500 group-hover:scale-105 flex items-center justify-center border" />
                            <div className="absolute inset-0 bg-dark-900/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                                <span className="text-white font-bold text-lg border border-white/30 backdrop-blur-sm px-4 py-2 rounded-xl">Data Visualization</span>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Testimonials */}
            <section className="py-20">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <h2 className="text-3xl font-bold text-center mb-16">Client Success Stories</h2>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {testimonials.map((t, idx) => (
                            <motion.div
                                key={idx}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: idx * 0.1 }}
                                className="glass-card p-8 flex flex-col items-center text-center relative pt-12"
                            >
                                <div className="absolute -top-6 bg-gold text-dark-900 p-3 rounded-full shadow-lg">
                                    <Quote className="w-6 h-6 fill-current" />
                                </div>
                                <p className="text-slate-600 dark:text-slate-300 italic mb-6">"{t.text}"</p>
                                <h4 className="font-bold text-slate-900 dark:text-white mt-auto">{t.author}</h4>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Quick Contact Banner */}
            <section className="py-20 border-t border-slate-200 dark:border-slate-800 bg-gold/5 dark:bg-gold/5">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <h2 className="text-3xl font-bold mb-10">Start Your Project Today</h2>
                    <div className="flex flex-col md:flex-row justify-center gap-8 md:gap-16">
                        <a href="tel:9703321133" className="flex flex-col items-center gap-3 group">
                            <div className="w-16 h-16 rounded-full bg-white dark:bg-dark-800 border-2 border-gold flex items-center justify-center group-hover:scale-110 transition-transform shadow-lg">
                                <Phone className="w-7 h-7 text-gold" />
                            </div>
                            <div>
                                <div className="font-bold text-lg">Call Me</div>
                                <div className="text-slate-500 dark:text-slate-400">9703321133</div>
                            </div>
                        </a>
                        <a href="mailto:buildsmart.labs@gmail.com" className="flex flex-col items-center gap-3 group">
                            <div className="w-16 h-16 rounded-full bg-white dark:bg-dark-800 border-2 border-gold flex items-center justify-center group-hover:scale-110 transition-transform shadow-lg">
                                <Mail className="w-7 h-7 text-gold" />
                            </div>
                            <div>
                                <div className="font-bold text-lg">Email Me</div>
                                <div className="text-slate-500 dark:text-slate-400">buildsmart.labs@gmail.com</div>
                            </div>
                        </a>
                        <div className="flex flex-col items-center gap-3 group">
                            <div className="w-16 h-16 rounded-full bg-white dark:bg-dark-800 border-2 border-gold flex items-center justify-center group-hover:scale-110 transition-transform shadow-lg">
                                <MapPin className="w-7 h-7 text-gold" />
                            </div>
                            <div>
                                <div className="font-bold text-lg">Location</div>
                                <div className="text-slate-500 dark:text-slate-400">Hyderabad, Telangana, India</div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
}
