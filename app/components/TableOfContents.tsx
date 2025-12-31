"use client";

import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

interface TOCProps {
    headings: {
        _key: string;
        text: string;
        level: string; // 'h2' | 'h3'
    }[];
}

export default function TableOfContents({ headings }: TOCProps) {
    const [activeId, setActiveId] = useState<string>('');

    // Smooth scroll to heading
    const scrollToHeading = (id: string) => {
        const element = document.getElementById(id);
        if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
            setActiveId(id);
        }
    };

    // Intersection Observer to update active heading on scroll
    useEffect(() => {
        const observers: IntersectionObserver[] = [];
        headings.forEach((heading) => {
            const id = heading._key; // Assuming _key is used as ID in the rendered content
            const element = document.getElementById(id);
            if (element) {
                const observer = new IntersectionObserver(
                    (entries) => {
                        if (entries[0].isIntersecting) {
                            setActiveId(id);
                        }
                    },
                    { rootMargin: '-100px 0px -66%' }
                );
                observer.observe(element);
                observers.push(observer);
            }
        });

        return () => observers.forEach((obs) => obs.disconnect());
    }, [headings]);

    if (headings.length === 0) return null;

    return (
        <nav className="sticky top-24 p-6 bg-sand/30 rounded-lg backdrop-blur-sm">
            <h3 className="font-playfair text-xl text-slate-800 mb-4">Table of Contents</h3>
            <ul className="space-y-3">
                {headings.map((heading) => (
                    <li
                        key={heading._key}
                        className={`cursor-pointer transition-colors duration-200 ${heading.level === 'h3' ? 'pl-4 text-sm' : 'text-base font-medium'
                            } ${activeId === heading._key ? 'text-jungle' : 'text-slate-600 hover:text-jungle/70'
                            }`}
                    >
                        <button
                            onClick={() => scrollToHeading(heading._key)}
                            className="text-left"
                        >
                            {heading.text}
                        </button>
                    </li>
                ))}
            </ul>
        </nav>
    );
}
