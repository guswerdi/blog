'use client';

import { motion, useScroll, useTransform } from 'framer-motion';
import Image from 'next/image';
import { useRef } from 'react';

interface ArticleHeroProps {
    title: string;
    image: string;
    category?: string;
    excerpt?: string;
}

export default function ArticleHero({ title, image, category, excerpt }: ArticleHeroProps) {
    const ref = useRef(null);
    const { scrollYProgress } = useScroll({
        target: ref,
        offset: ["start start", "end start"]
    });

    const scale = useTransform(scrollYProgress, [0, 1], [1, 1.15]);
    const opacity = useTransform(scrollYProgress, [0, 0.6], [1, 0]);

    return (
        <div ref={ref} className="relative h-screen w-full">
            {/* Fixed Hero Background */}
            <div className="fixed inset-0 h-screen w-full -z-10">
                <motion.div style={{ scale }} className="absolute inset-0 bg-slate-900">
                    {image && (
                        <Image
                            src={image}
                            alt={title}
                            fill
                            className="object-cover"
                            priority
                        />
                    )}
                </motion.div>

                {/* Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-black/10 pointer-events-none" />

                {/* Hero Text */}
                <motion.div
                    style={{ opacity }}
                    className="absolute bottom-0 left-0 w-full p-4 md:p-12 lg:p-16 text-white pb-12 md:pb-20 pointer-events-none"
                >
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        className="max-w-7xl relative z-10"
                    >
                        <span className="inline-block bg-terracotta text-white text-xs md:text-sm tracking-[0.2em] mb-4 md:mb-6 uppercase font-bold px-3 py-1 font-inter">
                            {category || 'Feature'}
                        </span>
                        <h1 className="text-5xl md:text-8xl lg:text-9xl font-black font-inter mb-6 leading-[0.9] tracking-tighter uppercase drop-shadow-2xl">
                            {title}
                        </h1>
                    </motion.div>
                </motion.div>
            </div>
        </div>
    );
}
