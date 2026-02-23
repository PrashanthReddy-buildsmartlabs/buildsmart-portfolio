import { motion } from 'framer-motion';
import { CheckCircle2, Code2, Wrench, Smartphone } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Services() {
    const services = [
        {
            id: 1,
            title: 'Full Custom Application Work',
            icon: <Code2 className="w-8 h-8 text-gold" />,
            price: '₹5,000 - ₹10,000+',
            description: 'End-to-end development of bespoke Web, Mobile, or Desktop applications tailored to your specific business needs from scratch.',
            features: [
                'Web Platforms (React/Next.js)',
                'Mobile Apps (React Native)',
                'Desktop Apps (Electron)',
                'Custom Backend & Databases',
                'Premium UI/UX Design'
            ],
            highlighted: true
        },
        {
            id: 2,
            title: 'Template Configuration & Tweaks',
            icon: <Wrench className="w-8 h-8 text-gold" />,
            price: '₹1,500 (Base 500 + 1000)',
            description: 'Bought one of my templates but need it tweaked? I will customize colors, add sections, setup your hosting and integrate your APIs.',
            features: [
                'Template setup & deployment',
                'Brand color adaptation',
                'Content population',
                'Minor layout changes',
                'Additional features negotiable'
            ],
            highlighted: false
        },
        {
            id: 3,
            title: 'UI/UX & Specialized Platforms',
            icon: <Smartphone className="w-8 h-8 text-gold" />,
            price: 'Custom Quote',
            description: 'Need something highly specialized like an AI wrapper, a real-time messaging system, or a high-performance corporate landing page?',
            features: [
                'Scalable Architectures',
                'Performance optimization',
                '3rd Party integrations',
                'SEO structure setup',
                'Ongoing maintenance plans'
            ],
            highlighted: false
        }
    ];

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-center max-w-3xl mx-auto mb-16"
            >
                <h1 className="text-4xl md:text-5xl font-extrabold mb-6">
                    Development <span className="text-gold">Services</span>
                </h1>
                <p className="text-lg text-slate-600 dark:text-slate-400">
                    From basic template modification to elite custom builds across all platforms. BuildSmart.Labs delivers quality at competitive prices.
                </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {services.map((service, index) => (
                    <motion.div
                        key={service.id}
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.4, delay: index * 0.1 }}
                        className={`glass-card p-8 flex flex-col h-full relative ${service.highlighted ? 'border-gold shadow-lg shadow-gold/10' : ''
                            }`}
                    >
                        {service.highlighted && (
                            <div className="absolute top-0 right-0 transform translate-x-2 -translate-y-2">
                                <span className="bg-gold text-dark-900 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wide">
                                    Most Popular
                                </span>
                            </div>
                        )}

                        <div className="mb-6 p-4 bg-slate-50 dark:bg-slate-800/50 rounded-2xl w-fit">
                            {service.icon}
                        </div>

                        <h3 className="text-2xl font-bold mb-2">{service.title}</h3>
                        <div className="text-xl font-medium text-gold mb-4">{service.price}</div>
                        <p className="text-slate-600 dark:text-slate-400 mb-8 flex-grow">
                            {service.description}
                        </p>

                        <ul className="mb-8 space-y-3">
                            {service.features.map((feature, i) => (
                                <li key={i} className="flex items-start gap-3">
                                    <CheckCircle2 className="w-5 h-5 text-gold shrink-0 mt-0.5" />
                                    <span className="text-slate-700 dark:text-slate-300 text-sm">{feature}</span>
                                </li>
                            ))}
                        </ul>

                        <Link
                            to="/contact"
                            className={`mt-auto w-full text-center py-3 px-4 rounded-lg font-bold transition-all ${service.highlighted
                                    ? 'bg-gold text-dark-900 hover:bg-gold-500'
                                    : 'bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-white hover:bg-slate-200 dark:hover:bg-slate-700'
                                }`}
                        >
                            Get a Quote
                        </Link>
                    </motion.div>
                ))}
            </div>
        </div>
    );
}
