import { motion } from 'framer-motion';
import { Mail, MessageCircle, MapPin, Send } from 'lucide-react';
import { useState } from 'react';

export default function Contact() {
    const [formStatus, setFormStatus] = useState('idle');

    const handleSubmit = (e) => {
        e.preventDefault();
        setFormStatus('sending');

        // Simulate send
        setTimeout(() => {
            setFormStatus('success');
            e.target.reset();
            setTimeout(() => setFormStatus('idle'), 3000);
        }, 1500);
    };

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-center max-w-3xl mx-auto mb-16"
            >
                <span className="inline-block p-3 bg-gold/10 text-gold rounded-full mb-4">
                    <Mail className="w-8 h-8" />
                </span>
                <h1 className="text-4xl md:text-5xl font-extrabold mb-6">
                    Let's Work <span className="text-gold">Together</span>
                </h1>
                <p className="text-lg text-slate-600 dark:text-slate-400">
                    Have an idea for a custom project or need to tweak a template?
                    Drop me a message below or reach out directly.
                </p>
            </motion.div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">

                {/* Contact Form */}
                <motion.div
                    initial={{ opacity: 0, x: -30 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.6 }}
                    className="glass-card p-8"
                >
                    <h2 className="text-2xl font-bold mb-6">Send a Message</h2>
                    <form onSubmit={handleSubmit} className="space-y-6">
                        <div>
                            <label htmlFor="name" className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Name</label>
                            <input
                                type="text"
                                id="name"
                                name="name"
                                required
                                className="w-full px-4 py-3 rounded-lg bg-slate-50 dark:bg-dark-900 border border-slate-300 dark:border-slate-700 focus:outline-none focus:ring-2 focus:ring-gold-500 transition-shadow text-slate-900 dark:text-white"
                                placeholder="Your Name"
                            />
                        </div>
                        <div>
                            <label htmlFor="email" className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Email</label>
                            <input
                                type="email"
                                id="email"
                                name="email"
                                required
                                className="w-full px-4 py-3 rounded-lg bg-slate-50 dark:bg-dark-900 border border-slate-300 dark:border-slate-700 focus:outline-none focus:ring-2 focus:ring-gold-500 transition-shadow text-slate-900 dark:text-white"
                                placeholder="you@company.com"
                            />
                        </div>
                        <div>
                            <label htmlFor="message" className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Message</label>
                            <textarea
                                id="message"
                                name="message"
                                rows="4"
                                required
                                className="w-full px-4 py-3 rounded-lg bg-slate-50 dark:bg-dark-900 border border-slate-300 dark:border-slate-700 focus:outline-none focus:ring-2 focus:ring-gold-500 transition-shadow text-slate-900 dark:text-white resize-none"
                                placeholder="I'm looking to build a..."
                            ></textarea>
                        </div>

                        <button
                            type="submit"
                            disabled={formStatus === 'sending'}
                            className="btn-primary w-full flex justify-center items-center gap-2"
                        >
                            {formStatus === 'sending' ? 'Sending...' : 'Send Message'}
                            <Send className="w-4 h-4" />
                        </button>

                        {formStatus === 'success' && (
                            <p className="text-green-500 text-sm text-center mt-4">
                                Message sent successfully! I'll get back to you soon.
                            </p>
                        )}
                    </form>
                </motion.div>

                {/* Alternative Contact */}
                <motion.div
                    initial={{ opacity: 0, x: 30 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.6 }}
                    className="flex flex-col gap-6"
                >
                    <a href="mailto:buildsmart.labs@gmail.com" className="glass-panel p-8 rounded-2xl flex items-center gap-6 hover:border-gold-500/50 transition-colors group">
                        <div className="w-16 h-16 bg-slate-100 dark:bg-slate-800 rounded-full flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform">
                            <Mail className="w-8 h-8 text-gold" />
                        </div>
                        <div>
                            <h3 className="text-xl font-bold mb-1">Email Us</h3>
                            <p className="text-slate-600 dark:text-slate-400">buildsmart.labs@gmail.com</p>
                        </div>
                    </a>

                    <a href="tel:9703321133" className="glass-panel p-8 rounded-2xl flex items-center gap-6 hover:border-gold-500/50 transition-colors group">
                        <div className="w-16 h-16 bg-slate-100 dark:bg-slate-800 rounded-full flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform">
                            <MessageCircle className="w-8 h-8 text-green-500" />
                        </div>
                        <div>
                            <h3 className="text-xl font-bold mb-1">Phone / WhatsApp</h3>
                            <p className="text-slate-600 dark:text-slate-400">+91 9703321133</p>
                        </div>
                    </a>

                    <div className="glass-panel p-8 rounded-2xl flex items-center gap-6 group">
                        <div className="w-16 h-16 bg-slate-100 dark:bg-slate-800 rounded-full flex items-center justify-center shrink-0">
                            <MapPin className="w-8 h-8 text-gold" />
                        </div>
                        <div>
                            <h3 className="text-xl font-bold mb-1">Location</h3>
                            <p className="text-slate-600 dark:text-slate-400">Hyderabad, Telangana, India <br />(Available for remote work globally)</p>
                        </div>
                    </div>

                    <div className="mt-auto glass-card p-6 border-dashed border-2 bg-transparent text-center">
                        <h3 className="font-bold mb-2">Need a faster response?</h3>
                        <p className="text-sm text-slate-500 dark:text-slate-400 mb-4">
                            Call between 9 AM - 6 PM IST, or drop a WhatsApp message anytime.
                        </p>
                    </div>
                </motion.div>
            </div>
        </div>
    );
}
