import { useState, useEffect } from 'react';
import { Outlet, Link, useLocation } from 'react-router-dom';
import { Menu, X, Code, Moon, Sun } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function MainLayout() {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [isDark, setIsDark] = useState(true); // Default to dark mode for premium feel
    const location = useLocation();

    useEffect(() => {
        // Check local storage or system preference
        const storedTheme = localStorage.getItem('theme');
        if (storedTheme === 'light') {
            setIsDark(false);
            document.documentElement.classList.remove('dark');
        } else {
            document.documentElement.classList.add('dark');
        }
    }, []);

    const toggleTheme = () => {
        setIsDark(!isDark);
        if (isDark) {
            document.documentElement.classList.remove('dark');
            localStorage.setItem('theme', 'light');
        } else {
            document.documentElement.classList.add('dark');
            localStorage.setItem('theme', 'dark');
        }
    };

    const navLinks = [
        { name: 'Home', path: '/' },
        { name: 'Portfolio', path: '/portfolio' },
        { name: 'Templates', path: '/templates' },
        { name: 'Ideas', path: '/ideas' },
        { name: 'Services', path: '/services' },
        { name: 'About', path: '/about' },
        { name: 'Blog', path: '/blog' },
        { name: 'Contact', path: '/contact' },
    ];

    // Close mobile menu on route change
    useEffect(() => {
        setIsMenuOpen(false);
    }, [location]);

    return (
        <div className="flex flex-col min-h-screen">
            <header className="sticky top-0 z-50 glass-panel border-b border-transparent">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-between h-16">
                        <div className="flex items-center">
                            <Link to="/" className="flex items-center space-x-2">
                                <Code className="h-8 w-8 text-gold" />
                                <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gold to-gold-400">
                                    BuildSmart.Labs
                                </span>
                            </Link>
                        </div>

                        {/* Desktop Navigation */}
                        <nav className="hidden md:flex items-center space-x-8">
                            {navLinks.map((link) => (
                                <Link
                                    key={link.path}
                                    to={link.path}
                                    className={`text-sm font-medium transition-colors hover:text-gold ${location.pathname === link.path
                                        ? 'text-gold'
                                        : 'text-slate-600 dark:text-slate-300'
                                        }`}
                                >
                                    {link.name}
                                </Link>
                            ))}
                            <button
                                onClick={toggleTheme}
                                className="p-2 rounded-full hover:bg-slate-100 dark:hover:bg-dark-700 transition-colors"
                                aria-label="Toggle theme"
                            >
                                {isDark ? <Sun className="h-5 w-5 text-gold-400" /> : <Moon className="h-5 w-5 text-slate-600" />}
                            </button>
                        </nav>

                        {/* Mobile menu button */}
                        <div className="flex items-center md:hidden space-x-4">
                            <button
                                onClick={toggleTheme}
                                className="p-2 rounded-full hover:bg-slate-100 dark:hover:bg-dark-700 transition-colors"
                                aria-label="Toggle theme"
                            >
                                {isDark ? <Sun className="h-5 w-5 text-gold-400" /> : <Moon className="h-5 w-5 text-slate-600" />}
                            </button>
                            <button
                                onClick={() => setIsMenuOpen(!isMenuOpen)}
                                className="text-slate-600 dark:text-slate-300 hover:text-gold"
                            >
                                {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
                            </button>
                        </div>
                    </div>
                </div>

                {/* Mobile Navigation */}
                <AnimatePresence>
                    {isMenuOpen && (
                        <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            exit={{ opacity: 0, height: 0 }}
                            className="md:hidden glass-panel border-t-0"
                        >
                            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
                                {navLinks.map((link) => (
                                    <Link
                                        key={link.path}
                                        to={link.path}
                                        className={`block px-3 py-2 rounded-md text-base font-medium ${location.pathname === link.path
                                            ? 'bg-gold/10 text-gold'
                                            : 'text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-dark-700'
                                            }`}
                                    >
                                        {link.name}
                                    </Link>
                                ))}
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </header>

            <main className="flex-grow">
                <Outlet />
            </main>

            <footer className="bg-white dark:bg-dark-900 border-t border-slate-200 dark:border-slate-800">
                <div className="max-w-7xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
                    <div className="flex flex-col md:flex-row justify-between items-center">
                        <div className="flex items-center space-x-2 mb-4 md:mb-0">
                            <Code className="h-6 w-6 text-gold" />
                            <span className="text-lg font-bold">BuildSmart.Labs</span>
                        </div>
                        <p className="text-slate-500 dark:text-slate-400 text-sm">
                            © {new Date().getFullYear()} BuildSmart.Labs. Built by Bhanu Prasad Rao.
                        </p>
                    </div>
                </div>
            </footer>
        </div>
    );
}
