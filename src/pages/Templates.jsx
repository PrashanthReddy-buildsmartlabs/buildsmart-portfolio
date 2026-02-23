import { motion } from 'framer-motion';
import TemplateCard from '../components/TemplateCard';

export default function Templates() {
    const templates = [
        {
            id: 1,
            title: 'Grand Banquet React Site',
            description: 'Premium static site generator for event venues with integrated booking, galleries, and virtual tours.',
            price: 500,
            features: [
                'React 18 & Vite Setup',
                'Tailwind CSS Pro styling',
                'Framer Motion animations',
                'Mobile-first responsive design'
            ],
            gumroadUrl: 'https://gumroad.com/l/example', // Replace with actual embed
            demoUrl: '#',
            image: 'https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&q=80&w=800'
        },
        {
            id: 2,
            title: 'SaaS Admin Dashboard',
            description: 'Production-ready React dashboard template with charts, data tables, and authentication UI.',
            price: 500,
            features: [
                'Light & Dark modes',
                'Recharts integration',
                'Authentication flows',
                'Figma design files included'
            ],
            gumroadUrl: 'https://gumroad.com/l/example2', // Replace
            demoUrl: '#',
            image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=800'
        },
        {
            id: 3,
            title: 'Minimal Developer Portfolio',
            description: 'A clean, stripped-down version of this very site. Perfect for junior developers starting out.',
            price: 500,
            features: [
                'Open source license',
                'Easy markdown blog setup',
                'Project showcase grid',
                'Contact form ready'
            ],
            gumroadUrl: null, // Free download
            demoUrl: '#',
            image: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&q=80&w=800'
        }
    ];

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 flex flex-col min-h-screen">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-center max-w-3xl mx-auto mb-16"
            >
                <h1 className="text-4xl md:text-5xl font-extrabold mb-6">
                    Premium <span className="text-gold">React Templates</span>
                </h1>
                <p className="text-lg text-slate-600 dark:text-slate-400">
                    Production-tested components and layouts. Buy once, use forever.
                    Save weeks of development time with my custom templates.
                </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
                {templates.map((template, index) => (
                    <TemplateCard key={template.id} template={template} index={index} />
                ))}
            </div>

            <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                className="mt-auto p-8 glass-panel rounded-2xl text-center max-w-4xl mx-auto"
            >
                <h3 className="text-2xl font-bold mb-4">Need Customization?</h3>
                <p className="text-slate-600 dark:text-slate-400 mb-6">
                    I offer dedicated customization services for any template purchased here.
                    From simple brand color changes to full backend integrations.
                </p>
                <a href="/services" className="btn-primary inline-flex">
                    View My Services
                </a>
            </motion.div>
        </div>
    );
}
