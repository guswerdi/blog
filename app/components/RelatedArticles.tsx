import Link from 'next/link';

// Placeholder for Related Articles
export default function RelatedArticles() {
    return (
        <section className="mt-16 pt-8 border-t border-gray-200">
            <h3 className="text-2xl font-playfair text-slate-800 mb-6">Read Next</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {[1, 2].map((item) => (
                    <Link href="#" key={item} className="group block">
                        <div className="bg-gray-100 h-48 rounded mb-4 overflow-hidden">
                            {/* Image placeholder */}
                            <div className="w-full h-full bg-slate-200 group-hover:scale-105 transition-transform duration-500" />
                        </div>
                        <h4 className="text-xl font-playfair text-slate-800 group-hover:text-jungle transition-colors">
                            Another Amazing Bali Destination
                        </h4>
                        <p className="text-gray-600 mt-2 text-sm">
                            Discover hidden gems and luxury stays in the heart of the jungle...
                        </p>
                    </Link>
                ))}
            </div>
        </section>
    );
}
