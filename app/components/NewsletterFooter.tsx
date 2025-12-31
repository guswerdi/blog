"use client";

import React, { useState } from 'react';
import { ArrowRight, Instagram, Facebook, Twitter } from 'lucide-react';

export default function NewsletterFooter() {
    const [email, setEmail] = useState('');

    return (
        <footer className="bg-jungle text-sand pt-24 pb-8">
            <div className="max-w-7xl mx-auto px-4 md:px-8">

                {/* Main Grid */}
                <div className="grid grid-cols-1 md:grid-cols-12 gap-12 mb-16">

                    {/* Brand Column (Col Span 4) */}
                    <div className="md:col-span-4">
                        <h2 className="text-4xl font-playfair mb-6">BALI CURATED</h2>
                        <p className="text-sand/70 leading-relaxed font-light max-w-sm">
                            An editorial ode to the Island of Gods. Uncovering luxury, culture, and nature for the modern traveler.
                        </p>
                    </div>

                    {/* Links Column (Col Span 2) */}
                    <div className="md:col-span-2">
                        <h3 className="text-xs font-bold tracking-widest uppercase text-terracotta mb-6">Explore</h3>
                        <ul className="space-y-4 font-light text-sand/80">
                            {['Eat & Drink', 'Stays', 'Wellness', 'Culture', 'Journal'].map((item) => (
                                <li key={item}>
                                    <a href="#" className="hover:text-white transition-colors">{item}</a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Legal/Info Column (Col Span 2) */}
                    <div className="md:col-span-2">
                        <h3 className="text-xs font-bold tracking-widest uppercase text-terracotta mb-6">Company</h3>
                        <ul className="space-y-4 font-light text-sand/80">
                            {['About Us', 'Contact', 'Advertise', 'Privacy Policy'].map((item) => (
                                <li key={item}>
                                    <a href="#" className="hover:text-white transition-colors">{item}</a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Newsletter Column (Col Span 4) */}
                    <div className="md:col-span-4">
                        <h3 className="text-xs font-bold tracking-widest uppercase text-terracotta mb-6">The Dispatch</h3>
                        <p className="text-sand/70 mb-6 font-light">
                            Join our inner circle for weekly curated guides.
                        </p>
                        <form className="flex border-b border-sand/30 pb-2">
                            <input
                                type="email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                placeholder="EMAIL ADDRESS"
                                className="bg-transparent text-sand placeholder:text-sand/30 focus:outline-none w-full tracking-wider font-light"
                            />
                            <button className="text-terracotta hover:text-white transition-colors">
                                <ArrowRight size={20} />
                            </button>
                        </form>
                    </div>

                </div>

                {/* Bottom Bar */}
                <div className="border-t border-sand/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
                    <p className="text-xs text-sand/40 tracking-widest">
                        © 2024 BALI CURATED. ALL RIGHTS RESERVED.
                    </p>
                    <div className="flex gap-6">
                        <Instagram size={18} className="text-sand/60 hover:text-white cursor-pointer transition-colors" />
                        <Facebook size={18} className="text-sand/60 hover:text-white cursor-pointer transition-colors" />
                        <Twitter size={18} className="text-sand/60 hover:text-white cursor-pointer transition-colors" />
                    </div>
                </div>

            </div>
        </footer>
    );
}
