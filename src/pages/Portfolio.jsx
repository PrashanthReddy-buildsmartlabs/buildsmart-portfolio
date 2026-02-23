import { motion } from 'framer-motion';
import ProjectCard from '../components/ProjectCard';

export default function Portfolio() {
    const allProjects = [
        {
            id: 1,
            title: 'Malware Shield Pro',
            description: 'Advanced heuristic scanning and real-time threat detection for enterprise environments. Isolated sandbox execution.',
            tags: ['React', 'Electron', 'Python', 'C++'],
            demoUrl: '#',
            githubUrl: '#',
            image: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&q=80&w=800'
        },
        {
            id: 2,
            title: 'WebVuln Scanner',
            description: 'Automated DAST tool for identifying OWASP Top 10 vulnerabilities in modern web applications.',
            tags: ['Next.js', 'Go', 'Docker'],
            demoUrl: '#',
            githubUrl: '#',
            image: 'https://images.unsplash.com/photo-1555949963-ff9fe0c870eb?auto=format&fit=crop&q=80&w=800'
        },
        {
            id: 3,
            title: 'NeuroSign ASL AI',
            description: 'Real-time American Sign Language translation using edge-optimized vision models.',
            tags: ['React Native', 'TensorFlow', 'WebRTC'],
            demoUrl: '#',
            githubUrl: '#',
            image: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&q=80&w=800'
        },
        {
            id: 4,
            title: 'Grand Banquet Site',
            description: 'Premium static site generator for event venues with integrated booking and virtual tours.',
            tags: ['React', 'Vite', 'Tailwind'],
            demoUrl: '#',
            githubUrl: '#',
            image: 'https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&q=80&w=800'
        },
        {
            id: 5,
            title: 'Sync PWA',
            description: 'Progressive Web App for synchronized multi-device media playback and collaboration.',
            tags: ['PWA', 'Socket.io', 'React'],
            demoUrl: '#',
            githubUrl: '#',
            image: 'https://images.unsplash.com/photo-1611162617474-5b21e879e113?auto=format&fit=crop&q=80&w=800'
        },
        {
            id: 6,
            title: 'Quantum Comm System',
            description: 'Quantum-threat-resilient secure communication framework using post-quantum cryptography.',
            tags: ['Rust', 'WebAssembly', 'React'],
            demoUrl: '#',
            githubUrl: '#',
            image: 'https://images.unsplash.com/photo-1635070041078-e363dbe005cb?auto=format&fit=crop&q=80&w=800'
        },
    ];

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-center max-w-3xl mx-auto mb-16"
            >
                <h1 className="text-4xl md:text-5xl font-extrabold mb-6">
                    Selected <span className="text-gold">Works</span>
                </h1>
                <p className="text-lg text-slate-600 dark:text-slate-400">
                    A showcase of my recent projects, demonstrating expertise in full-stack development, AI integration, and cybersecurity. Built by BuildSmart.Labs.
                </p>
            </motion.div>

            {/* Masonry-style Grid using CSS Columns or Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 auto-rows-fr">
                {allProjects.map((project, index) => (
                    <ProjectCard key={project.id} project={project} index={index} />
                ))}
            </div>
        </div>
    );
}
