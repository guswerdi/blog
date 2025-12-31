"use client";

import React from 'react';
import { Utensils, BedDouble, Map as MapIcon, Landmark, Waves, Sparkles } from 'lucide-react';

const categories = [
    { name: 'Eat & Drink', icon: Utensils, slug: 'eat' },
    { name: 'Luxury Stays', icon: BedDouble, slug: 'stay' },
    { name: 'Adventure', icon: MapIcon, slug: 'explore' },
    { name: 'Culture', icon: Landmark, slug: 'culture' },
    { name: 'Beaches', icon: Waves, slug: 'beaches' },
    { name: 'Wellness', icon: Sparkles, slug: 'wellness' },
];

export default function CategoriesScroll() {
    return (
        <div className="w-full overflow-x-auto pb-8 pt-2 scrollbar-hide">
            <div className="flex px-4 md:px-8 space-x-6 min-w-max">
                {categories.map((cat, index) => (
                    <button
                        key={cat.slug}
                        className="group relative flex flex-col items-center justify-center p-6 w-32 h-32 md:w-40 md:h-40 border border-slate-200 hover:border-jungle/50 rounded-2xl bg-white/40 backdrop-blur-sm transition-all duration-300 hover:shadow-lg hover:-translate-y-1"
                    >
                        <div className="absolute inset-0 bg-gradient-to-br from-white/40 to-white/0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity" />
                        <cat.icon
                            className="w-8 h-8 md:w-10 md:h-10 text-slate-500 group-hover:text-jungle transition-colors duration-300 mb-3"
                            strokeWidth={1.5}
                        />
                        <span className="font-playfair text-slate-700 group-hover:text-slate-900 text-sm md:text-base font-medium z-10">
                            {cat.name}
                        </span>
                    </button>
                ))}
            </div>
        </div>
    );
}
