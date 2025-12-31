import Image from 'next/image';
import Link from 'next/link';

interface Post {
    title: string;
    slug: { current: string };
    mainImage?: any;
    categories: string[];
}

// Map indices to grid layouts to maintain the "Bento" look
const gridLayouts = [
    "md:col-span-2",             // 0: Large (Top Left)
    "md:col-span-1 md:row-span-2", // 1: Tall (Right)
    "md:col-span-1",             // 2: Small (Bottom Left)
    "md:col-span-1",             // 3: Small (Bottom Middle)
    "md:col-span-2",             // 4: Wide (Bottom)
];

export default function BentoGrid({ posts }: { posts: Post[] }) {
    if (!posts || posts.length === 0) {
        return (
            <div className="text-center py-20 border border-dashed border-sand/20 rounded-3xl">
                <p className="text-sand/50 font-playfair italic">No stories published yet.</p>
            </div>
        );
    }

    return (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 auto-rows-[300px]">
            {posts.filter(post => post?.slug?.current).map((post, i) => {
                // Cycle through layouts if we have more than 5 posts
                const layoutClass = gridLayouts[i % gridLayouts.length];

                return (
                    <Link
                        href={`/${post.slug.current}`}
                        key={post.slug.current}
                        className={`group relative rounded-3xl overflow-hidden ${layoutClass} bg-slate-900 border border-white/10`}
                    >
                        {post.mainImage?.asset?.url && (
                            <Image
                                src={post.mainImage.asset.url}
                                alt={post.title}
                                fill
                                className="object-cover transition-transform duration-700 group-hover:scale-110 opacity-80 group-hover:opacity-100"
                            />
                        )}
                        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent p-6 flex flex-col justify-end">
                            <span className="text-xs font-bold text-sand/90 uppercase tracking-widest mb-2">
                                {post.categories?.[0] || 'Editorial'}
                            </span>
                            <h3 className="text-2xl font-playfair text-white group-hover:text-sand transition-colors leading-tight">
                                {post.title}
                            </h3>
                        </div>
                    </Link>
                );
            })}
        </div>
    );
}
