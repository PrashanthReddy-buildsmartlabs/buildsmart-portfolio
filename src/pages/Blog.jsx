import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import ReactMarkdown from 'react-markdown';
import { Calendar, Clock, ChevronDown } from 'lucide-react';

const mockPosts = [
    {
        id: 1,
        title: 'Architecting Scalable Web Applications',
        date: 'Feb 24, 2026',
        readTime: '5 min read',
        content: `
Building an elite-tier application isn't just about the frontend; it's about the entire architecture. At **BuildSmart.Labs**, I focus on building systems that scale from day one.

## The Approach
1. **System Design:** Defining clear boundaries between the client (React/Next.js) and the server (Node.js/Go).
2. **Component Architecture:** Creating highly reusable UI components that enforce a strict design system.
3. **Database Optimization:** Whether using PostgreSQL or a NoSQL solution like Firebase, indexing and schema design are critical.

This workflow ensures that when your business grows, your application doesn't become a bottleneck.
    `
    },
    {
        id: 2,
        title: 'Why I Use Firebase for MVP Backends',
        date: 'Feb 10, 2026',
        readTime: '4 min read',
        content: `
When a client comes to me with an idea, speed is everything. We need to validate the concept before we spend heavily on custom infrastructure.

### The Benefits
- Real-time listeners out of the box
- Clean, secure authentication layers
- Serverless functions for custom logic execution

For 90% of ideas, Firebase handles the scale perfectly up until Series A, allowing me to deliver high-quality MERN/Serverless products quickly.
    `
    },
    {
        id: 3,
        title: 'Designing for the Dark Mode Era',
        date: 'Jan 28, 2026',
        readTime: '6 min read',
        content: `
Dark mode isn't just about inverting colors. It's about depth, contrast, and visual hierarchy.

Notice the use of deep slates (\`bg-slate-900\`) combined with subtle glassmorphic panels (\`backdrop-blur-md\`). We don't use pure black (\`#000000\`) because it causes eye strain when reading text.

By layering shades of gray and introducing a vibrant accent—like the **Gold (#D4AF37)** used by BuildSmart.Labs—we create a premium feel that looks great in any lighting condition.
    `
    }
];

export default function Blog() {
    const [visiblePosts, setVisiblePosts] = useState(2);
    const [loading, setLoading] = useState(false);

    const loadMore = () => {
        setLoading(true);
        setTimeout(() => {
            setVisiblePosts(prev => Math.min(prev + 1, mockPosts.length));
            setLoading(false);
        }, 800);
    };

    return (
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-center mb-16"
            >
                <h1 className="text-4xl md:text-5xl font-extrabold mb-6">
                    Development <span className="text-gold">Insights</span>
                </h1>
                <p className="text-lg text-slate-600 dark:text-slate-400">
                    Thoughts on React, System Architecture, UI design, and engineering digital products.
                </p>
            </motion.div>

            <div className="space-y-12">
                {mockPosts.slice(0, visiblePosts).map((post, index) => (
                    <motion.article
                        key={post.id}
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: index * 0.1 }}
                        className="glass-card p-8 md:p-10"
                    >
                        <h2 className="text-3xl font-bold mb-4 hover:text-gold transition-colors cursor-pointer">
                            {post.title}
                        </h2>

                        <div className="flex items-center gap-4 text-sm text-slate-500 dark:text-slate-400 mb-8 border-b border-slate-200 dark:border-slate-800 pb-4">
                            <span className="flex items-center gap-1">
                                <Calendar className="w-4 h-4" />
                                {post.date}
                            </span>
                            <span className="flex items-center gap-1">
                                <Clock className="w-4 h-4" />
                                {post.readTime}
                            </span>
                        </div>

                        <div className="prose prose-slate dark:prose-invert prose-gold max-w-none">
                            <ReactMarkdown>{post.content}</ReactMarkdown>
                        </div>
                    </motion.article>
                ))}
            </div>

            {visiblePosts < mockPosts.length && (
                <div className="mt-12 text-center">
                    <button
                        onClick={loadMore}
                        disabled={loading}
                        className="btn-secondary inline-flex items-center gap-2"
                    >
                        {loading ? (
                            <span className="animate-pulse">Loading...</span>
                        ) : (
                            <>
                                Read More
                                <ChevronDown className="w-5 h-5" />
                            </>
                        )}
                    </button>
                </div>
            )}
        </div>
    );
}
