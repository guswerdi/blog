"use client";

import Image from 'next/image';
import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';

export default function Hero() {
    const containerRef = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start start", "end start"]
    });

    const scale = useTransform(scrollYProgress, [0, 1], [0.8, 1.2]);
    const width = useTransform(scrollYProgress, [0, 0.5], ["70%", "100%"]);
    const yText = useTransform(scrollYProgress, [0, 1], [0, 200]);
    const opacityText = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

    return (
        <section ref={containerRef} className="relative h-[150vh] bg-sand">
            <div className="sticky top-0 h-screen flex flex-col items-center justify-center overflow-hidden">

                {/* Background Typography */}
                <motion.h1
                    style={{ y: yText, opacity: opacityText }}
                    className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[15vw] md:text-[20vw] font-playfair font-bold text-slate-200/50 pointer-events-none z-0 tracking-tighter"
                >
                    BALI
                </motion.h1>

                {/* The Portal Image */}
                <motion.div
                    style={{ width }}
                    className="relative z-10 h-[60vh] md:h-[70vh] aspect-[16/9] shadow-2xl"
                >
                    <div className="relative w-full h-full overflow-hidden">
                        <motion.div style={{ scale }} className="w-full h-full relative">
                            <Image
                                src="/images/bali-hero.jpg"
                                alt="Bali Landscape"
                                fill
                                priority
                                className="object-cover"
                                placeholder="blur"
                                blurDataURL="/images/bali-hero-blur.jpg"
                            />
                        </motion.div>
                        {/* Gradient Overlay */}
                        <div className="absolute inset-0 bg-black/10" />
                    </div>
                </motion.div>

                {/* Foreground Content */}
                <motion.div
                    style={{ opacity: opacityText }}
                    className="absolute bottom-12 left-8 md:object-left md:bottom-24 md:left-24 z-20"
                >
                    <p className="text-terracotta font-bold tracking-[0.3em] text-sm md:text-base mb-2">EST. 2024</p>
                    <h2 className="text-5xl md:text-7xl font-playfair text-jungle drop-shadow-none">
                        Curated <br />
                        <span className="italic font-light">Collection</span>
                    </h2>
                </motion.div>

            </div>
        </section>
    );
}
