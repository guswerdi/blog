"use client";

import React, { useRef } from "react";
import { motion, useScroll, useTransform, useSpring, useMotionValue, useAnimationFrame } from "framer-motion";
import { wrap } from "@motionone/utils";

interface ParallaxProps {
    children: React.ReactNode;
    baseVelocity: number;
}

function ParallaxText({ children, baseVelocity = 100 }: ParallaxProps) {
    const baseX = useMotionValue(0);
    const { scrollY } = useScroll();
    const scrollVelocity = useVelocity(scrollY);
    const smoothVelocity = useSpring(scrollVelocity, {
        damping: 50,
        stiffness: 400
    });
    const velocityFactor = useTransform(smoothVelocity, [0, 1000], [0, 5], {
        clamp: false
    });

    const x = useTransform(baseX, (v) => `${wrap(-20, -45, v)}%`);

    const directionFactor = useRef<number>(1);
    useAnimationFrame((t, delta) => {
        let moveBy = directionFactor.current * baseVelocity * (delta / 1000);

        if (velocityFactor.get() < 0) {
            directionFactor.current = -1;
        } else if (velocityFactor.get() > 0) {
            directionFactor.current = 1;
        }

        moveBy += directionFactor.current * moveBy * velocityFactor.get();
        baseX.set(baseX.get() + moveBy);
    });

    return (
        <div className="overflow-hidden m-0 whitespace-nowrap flex flex-nowrap">
            <motion.div className="font-playfair font-bold uppercase text-6xl md:text-9xl flex whitespace-nowrap child-mr-8" style={{ x }}>
                <span className="block mr-12">{children} </span>
                <span className="block mr-12">{children} </span>
                <span className="block mr-12">{children} </span>
                <span className="block mr-12">{children} </span>
            </motion.div>
        </div>
    );
}

// Helper to get scroll velocity (missing from basic framer motion imports in some versions, ensuring compat)
function useVelocity(value: any) {
    const velocity = useMotionValue(0);
    const prevValue = useRef(value.get());

    useAnimationFrame(() => {
        const currentValue = value.get();
        const delta = currentValue - prevValue.current;
        velocity.set(delta);
        prevValue.current = currentValue;
    });
    return velocity;
}

export default function Marquee() {
    return (
        <section className="py-24 bg-sand text-jungle overflow-hidden opacity-90">
            <ParallaxText baseVelocity={-2}>EAT • STAY • DISCOVER • CULTURE •</ParallaxText>
            <ParallaxText baseVelocity={2}>LUXURY • NATURE • WELLNESS • ART •</ParallaxText>
        </section>
    );
}
