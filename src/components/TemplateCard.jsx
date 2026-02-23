import { motion } from 'framer-motion';
import { ExternalLink, Star, Download } from 'lucide-react';
import { useEffect } from 'react';

export default function TemplateCard({ template, index = 0 }) {
    // Try to load Gumroad script if it's a Gumroad product
    useEffect(() => {
        if (template.gumroadUrl && typeof window !== 'undefined') {
            const script = document.createElement('script');
            script.src = 'https://gumroad.com/js/gumroad.js';
            script.async = true;
            document.body.appendChild(script);
            return () => {
                if (document.body.contains(script)) {
                    document.body.removeChild(script);
                }
            };
        }
    }, [template.gumroadUrl]);

    return (
        <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className="glass-card flex flex-col h-full border border-gold-500/20 hover:border-gold-500/60 transition-colors"
        >
            {/* Image Container */}
            <div className="relative overflow-hidden aspect-[4/3] bg-slate-200 dark:bg-slate-800">
                <div className="absolute inset-0 bg-gradient-to-t from-dark-900/40 to-transparent z-10" />
                {template.image ? (
                    <img
                        src={template.image}
                        alt={template.title}
                        className="object-cover w-full h-full"
                    />
                ) : (
                    <div className="w-full h-full flex items-center justify-center text-slate-400">
                        <span className="text-sm">Thumbnail Placeholder</span>
                    </div>
                )}

                {/* Price Badge */}
                <div className="absolute top-4 right-4 z-20">
                    <span className="px-3 py-1.5 text-sm font-bold rounded-md bg-gold text-dark-900 shadow-lg shadow-gold/20">
                        {template.price === 0 ? 'FREE' : `₹${template.price}`}
                    </span>
                </div>
            </div>

            {/* Content */}
            <div className="p-6 flex flex-col flex-grow">
                <div className="flex items-start justify-between mb-3">
                    <h3 className="text-xl font-bold">{template.title}</h3>
                    <div className="flex gap-1 text-gold">
                        {[1, 2, 3, 4, 5].map((i) => (
                            <Star key={i} className="w-4 h-4 fill-current" />
                        ))}
                    </div>
                </div>

                <p className="text-sm text-slate-600 dark:text-slate-400 mb-6 flex-grow">
                    {template.description}
                </p>

                {/* Features List */}
                <ul className="mb-6 space-y-2 text-sm text-slate-500 dark:text-slate-400">
                    {template.features?.map((feature, i) => (
                        <li key={i} className="flex items-center gap-2">
                            <span className="w-1.5 h-1.5 rounded-full bg-gold"></span>
                            {feature}
                        </li>
                    ))}
                </ul>

                {/* Action Buttons */}
                <div className="flex flex-col gap-3 mt-auto">
                    {template.gumroadUrl ? (
                        <a
                            href={template.gumroadUrl}
                            target="_blank"
                            data-gumroad-overlay-checkout="true"
                            rel="noopener noreferrer"
                            className="w-full inline-flex justify-center items-center gap-2 py-3 px-4 bg-gold text-dark-900 font-bold rounded-lg hover:bg-gold-500 hover:shadow-lg hover:shadow-gold/20 transition-all text-base"
                        >
                            Buy Now
                        </a>
                    ) : (
                        <button className="w-full inline-flex justify-center items-center gap-2 py-3 px-4 bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-white font-bold rounded-lg hover:bg-slate-200 dark:hover:bg-slate-700 transition-all text-base">
                            <Download className="w-5 h-5" />
                            Download Free Form
                        </button>
                    )}
                    <a
                        href={template.demoUrl || '#'}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-full inline-flex justify-center items-center gap-2 py-3 px-4 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 font-medium rounded-lg hover:bg-slate-50 dark:hover:bg-dark-800 transition-colors text-sm"
                    >
                        <ExternalLink className="w-4 h-4" />
                        Live Preview
                    </a>
                </div>
            </div>
        </motion.div>
    );
}
