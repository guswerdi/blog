import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';

interface Post {
    title: string;
    slug: { current: string };
    mainImage?: any;
    excerpt?: string;
    categories: string[];
}

export default function TrendingNow({ posts }: { posts: Post[] }) {
    // Filter out posts without valid slugs
    const validPosts = posts?.filter(post => post?.slug?.current) || [];

    if (!validPosts || validPosts.length === 0) return null;

    const featured = validPosts[0];
    const secondary = validPosts.slice(1);

    return (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Featured Post (Left, Spans 7 cols) */}
            <div className="lg:col-span-7 group">
                <Link href={`/${featured.slug.current}`}>
                    <div className="relative h-[500px] w-full overflow-hidden rounded-2xl mb-6">
                        {featured.mainImage?.asset?.url && (
                            <Image
                                src={featured.mainImage.asset.url}
                                alt={featured.title}
                                fill
                                className="object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                            />
                        )}
                        <div className="absolute top-4 left-4 bg-white/90 backdrop-blur px-3 py-1 text-xs font-bold uppercase tracking-widest text-jungle rounded-full">
                            {featured.categories?.[0] || 'Featured'}
                        </div>
                    </div>
                </Link>
                <Link href={`/${featured.slug.current}`}>
                    <h3 className="text-3xl md:text-4xl font-playfair text-slate-800 mb-3 group-hover:text-terracotta transition-colors">
                        {featured.title}
                    </h3>
                </Link>
                {featured.excerpt && (
                    <p className="text-slate-600 text-lg leading-relaxed max-w-xl">
                        {featured.excerpt}
                    </p>
                )}
            </div>

            {/* Secondary Posts (Right, Spans 5 cols) */}
            <div className="lg:col-span-5 flex flex-col gap-10 justify-center">
                {secondary.map((post) => (
                    <Link key={post.slug.current} href={`/${post.slug.current}`} className="group flex gap-6 items-center">
                        <div className="relative w-32 h-32 md:w-40 md:h-40 shrink-0 overflow-hidden rounded-xl bg-slate-100">
                            {post.mainImage?.asset?.url && (
                                <Image
                                    src={post.mainImage.asset.url}
                                    alt={post.title}
                                    fill
                                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                                />
                            )}
                        </div>
                        <div>
                            <span className="text-xs font-bold text-terracotta uppercase tracking-wider mb-2 block">
                                {post.categories?.[0] || 'Trending'}
                            </span>
                            <h4 className="text-xl md:text-2xl font-playfair text-slate-800 mb-2 group-hover:text-jungle transition-colors">
                                {post.title}
                            </h4>
                            <span className="flex items-center text-sm text-slate-500 group-hover:translate-x-1 transition-transform">
                                Read Article <ArrowUpRight className="ml-1 w-4 h-4" />
                            </span>
                        </div>
                    </Link>
                ))}
            </div>
        </div>
    );
}
