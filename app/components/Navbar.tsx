'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import { motion, useScroll, useMotionValueEvent, AnimatePresence } from 'framer-motion';
import { Menu, Search, X, Instagram, Facebook, Twitter } from 'lucide-react';

export default function Navbar() {
    const pathname = usePathname();
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const { scrollY } = useScroll();

    useMotionValueEvent(scrollY, "change", (latest) => {
        if (latest > 50) {
            setIsScrolled(true);
        } else {
            setIsScrolled(false);
        }
    });

    // Determine initial color based on route (Home = Dark Text, Article = White Text)
    const isHome = pathname === '/';

    // Dynamic styles
    const navBackground = isScrolled
        ? 'bg-sand/80 backdrop-blur-md shadow-sm border-b border-jungle/5'
        : 'bg-transparent';

    const textColor = isScrolled || isMenuOpen
        ? 'text-jungle'
        : isHome
            ? 'text-jungle'
            : 'text-white';

    const buttonStyle = isScrolled || isHome || isMenuOpen
        ? 'border-jungle text-jungle hover:bg-jungle hover:text-white'
        : 'border-white text-white hover:bg-white hover:text-jungle';

    const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

    return (
        <>
            <motion.nav
                className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${navBackground}`}
                initial={{ y: -100 }}
                animate={{ y: 0 }}
                transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            >
                <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">

                    {/* Left: Menu Trigger */}
                    <div className="flex items-center gap-4">
                        <button
                            onClick={toggleMenu}
                            className={`p-2 rounded-full hover:bg-black/5 transition-colors ${textColor} z-50 relative`}
                        >
                            {isMenuOpen ? <X size={24} strokeWidth={1.5} /> : <Menu size={24} strokeWidth={1.5} />}
                        </button>
                    </div>

                    {/* Center: Brand */}
                    <Link href="/" className={`absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-xl font-playfair tracking-[0.25em] uppercase transition-colors duration-500 ${textColor} z-50 ${isMenuOpen ? 'opacity-0' : 'opacity-100'}`}>
                        Bali Curated
                    </Link>

                    {/* Right: Actions */}
                    <div className="flex items-center gap-4">
                        {!isMenuOpen && (
                            <>
                                <button className={`hidden md:block px-5 py-1.5 text-xs font-bold uppercase tracking-widest border rounded-full transition-all duration-300 ${buttonStyle}`}>
                                    Subscribe
                                </button>
                                <button className={`p-2 rounded-full hover:bg-black/5 transition-colors ${textColor}`}>
                                    <Search size={22} strokeWidth={1.5} />
                                </button>
                            </>
                        )}
                    </div>

                </div>
            </motion.nav>

            {/* Full Screen Menu Overlay */}
            <AnimatePresence>
                {isMenuOpen && (
                    <motion.div
                        initial={{ x: '-100%' }}
                        animate={{ x: 0 }}
                        exit={{ x: '-100%' }}
                        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                        className="fixed inset-0 bg-sand z-40 flex flex-col justify-center px-8 md:px-24"
                    >
                        <div className="max-w-7xl w-full mx-auto grid grid-cols-1 md:grid-cols-2 gap-12">
                            <div className="flex flex-col gap-6">
                                <span className="text-terracotta text-sm uppercase tracking-widest font-bold mb-4">Menu</span>
                                <Link href="/" onClick={toggleMenu} className="text-5xl md:text-7xl font-playfair text-jungle hover:text-terracotta transition-colors">Home</Link>
                                <Link href="/design-demo" onClick={toggleMenu} className="text-5xl md:text-7xl font-playfair text-jungle hover:text-terracotta transition-colors">Stories</Link>
                                <Link href="#" onClick={toggleMenu} className="text-5xl md:text-7xl font-playfair text-jungle hover:text-terracotta transition-colors">Travel Guide</Link>
                                <Link href="#" onClick={toggleMenu} className="text-5xl md:text-7xl font-playfair text-jungle hover:text-terracotta transition-colors">About Us</Link>
                            </div>

                            <div className="flex flex-col justify-end items-start gap-8 border-t border-jungle/10 pt-8 md:border-t-0 md:pt-0">
                                <div className="max-w-sm">
                                    <h4 className="font-playfair text-2xl mb-4 text-jungle">Subscribe to our newsletter</h4>
                                    <p className="text-slate-600 mb-6 font-sans">Get the latest luxury travel tips regarding Bali right in your inbox.</p>
                                    <div className="flex gap-2">
                                        <input type="email" placeholder="Email Address" className="bg-transparent border-b border-jungle focus:outline-none w-full py-2 placeholder:text-slate-400 font-sans" />
                                        <button className="text-xs uppercase tracking-widest font-bold text-jungle hover:text-terracotta">Send</button>
                                    </div>
                                </div>

                                <div className="flex gap-6 mt-8">
                                    <Instagram className="text-jungle hover:text-terracotta transition-colors cursor-pointer" size={24} />
                                    <Facebook className="text-jungle hover:text-terracotta transition-colors cursor-pointer" size={24} />
                                    <Twitter className="text-jungle hover:text-terracotta transition-colors cursor-pointer" size={24} />
                                </div>
                            </div>
                        </div>

                        {/* Background Decoration */}
                        <div className="absolute right-0 top-0 h-full w-1/3 bg-jungle/5 -skew-x-12 hidden lg:block pointer-events-none" />

                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
}
