import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getAllPosts, getPostBySlug } from '@/lib/markdown';
import TableOfContents from '@/app/components/TableOfContents';
import ArticleHero from '@/app/components/ArticleHero';
import RelatedArticles from '@/app/components/RelatedArticles';
import SEOHead from '@/app/components/SEOHead';
import NewsletterFooter from '@/app/components/NewsletterFooter';

// Fetch post data from mock data
async function getPost(slug: string) {
    return getPostBySlug(slug);
}

// Generate static params for faster build/navigation
export async function generateStaticParams() {
    const posts = getAllPosts();
    return posts.map((post) => ({ slug: post.slug.current }));
}

export async function generateMetadata(props: { params: Promise<{ slug: string }> }): Promise<Metadata> {
    const params = await props.params;
    const post = await getPost(params.slug);
    if (!post) {
        return {
            title: 'Not Found | BaliCurated'
        }
    }
    return {
        title: post.metaTitle ? `${post.metaTitle} | BaliCurated` : `${post.title} | BaliCurated`,
        description: post.metaDescription || post.excerpt || 'A visual journey into the heart of Bali luxury.',
        openGraph: {
            images: post.mainImage?.asset?.url ? [post.mainImage.asset.url] : [],
        }
    };
}

export default async function ArticlePage(props: { params: Promise<{ slug: string }> }) {
    const params = await props.params;
    const post = await getPost(params.slug);

    if (!post) {
        return <div>Post not found</div>;
    }

    return (
        <article className="relative text-slate-900 font-serif">
            {/* Parallax Hero */}
            <ArticleHero
                title={post.title}
                image={post.mainImage?.asset?.url || ''}
                category={post.categories?.[0]}
            />

            {/* Content - overlays the fixed hero */}
            <div className="relative bg-white z-20">
                <div className="max-w-7xl mx-auto px-4 md:px-8 py-12 md:py-20">
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">

                        {/* Left Sidebar - Social Icons */}
                        <aside className="hidden lg:flex lg:col-span-2 flex-col items-center pt-4 sticky top-24 self-start">
                            <div className="flex flex-col gap-6 text-slate-400">
                                <a href="#" className="hover:text-slate-900 transition-colors">
                                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" /></svg>
                                </a>
                                <a href="#" className="hover:text-slate-900 transition-colors">
                                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z" /></svg>
                                </a>
                                <a href="#" className="hover:text-slate-900 transition-colors">
                                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z" /></svg>
                                </a>
                            </div>
                        </aside>

                        {/* Center Content */}
                        <div className="lg:col-span-8 font-serif text-slate-900">

                            {/* Article Header - Mobile Only */}
                            <div className="flex flex-col items-center text-center mb-8 lg:hidden">
                                <div className="mb-3 tracking-widest uppercase text-xs font-bold text-slate-500 font-sans">
                                    {new Date(post.publishedAt).toLocaleDateString(undefined, { month: 'short', day: '2-digit', year: 'numeric' })}
                                </div>

                                <div className="mb-4 text-lg italic text-slate-700">
                                    Author: <span className="font-bold text-slate-900 not-italic">{post.author?.name || 'Staff Writer'}</span>
                                </div>
                            </div>

                            {/* Lead-in / Excerpt */}
                            {post.excerpt && (
                                <div className="max-w-2xl mx-auto text-center text-lg md:text-xl italic leading-relaxed text-slate-600 mb-6">
                                    {post.excerpt}
                                </div>
                            )}

                            {/* Dotted Separator */}
                            <div className="flex justify-center mb-8">
                                <div className="w-32 border-b-2 border-dotted border-slate-300" />
                            </div>

                            {/* Main Content */}
                            <div className="prose prose-lg md:prose-xl prose-slate max-w-2xl mx-auto
                            prose-headings:font-serif prose-headings:font-normal prose-headings:text-slate-900 prose-headings:mt-12 prose-headings:mb-4
                            prose-h2:text-3xl prose-h2:md:text-4xl prose-h2:border-b prose-h2:border-slate-200 prose-h2:pb-3
                            prose-h3:text-2xl prose-h3:md:text-3xl prose-h3:text-slate-700
                            prose-p:font-serif prose-p:leading-[1.9] prose-p:tracking-normal prose-p:text-slate-800 prose-p:mb-10
                            prose-blockquote:font-serif prose-blockquote:italic prose-blockquote:text-slate-600 prose-blockquote:border-l-4 prose-blockquote:border-sky-400 prose-blockquote:bg-slate-50 prose-blockquote:pl-6 prose-blockquote:pr-4 prose-blockquote:py-4 prose-blockquote:my-10 prose-blockquote:rounded-r-lg
                            prose-a:text-sky-600 prose-a:no-underline hover:prose-a:underline
                            prose-ul:my-8 prose-ul:pl-6 prose-li:font-serif prose-li:mb-3 prose-li:marker:text-sky-500
                            prose-strong:text-slate-900 prose-strong:font-bold
                            prose-em:text-slate-700
                            prose-img:rounded-none prose-img:shadow-none prose-img:w-full prose-img:my-10
                            first-letter:text-[4rem] md:first-letter:text-[5rem] first-letter:leading-[0.8] first-letter:font-serif first-letter:text-slate-900 first-letter:float-left first-letter:mr-3 first-letter:mt-1 first-letter:pr-1"
                                dangerouslySetInnerHTML={{ __html: (post.body || '') as string }}
                            />

                            <div className="my-12 border-t border-slate-200 pt-10 text-center max-w-2xl mx-auto">

                                <RelatedArticles />
                            </div>
                        </div>

                        {/* Right Sidebar - Meta */}
                        <aside className="hidden lg:flex lg:col-span-2 flex-col items-start pt-4 sticky top-24 self-start text-right w-full">
                            {/* Date */}
                            <div className="w-full text-right mb-6">
                                <div className="text-xs uppercase tracking-widest text-slate-400 font-sans">
                                    {new Date(post.publishedAt).toLocaleDateString(undefined, { month: 'short' })}
                                </div>
                                <div className="text-5xl font-bold text-terracotta leading-none">
                                    {new Date(post.publishedAt).getDate().toString().padStart(2, '0')}
                                </div>
                                <div className="text-xs text-slate-400 font-sans">
                                    {new Date(post.publishedAt).getFullYear()}
                                </div>
                            </div>

                            <div className="w-full border-b border-dotted border-slate-300 mb-6" />

                            {/* Author */}
                            <div className="w-full text-right mb-6">
                                <div className="text-xs uppercase tracking-widest text-slate-400 font-sans mb-1">Author:</div>
                                <div className="font-serif italic text-slate-700">{post.author?.name || 'Staff Writer'}</div>
                            </div>

                            <div className="w-full border-b border-dotted border-slate-300 mb-6" />

                            {/* Categories */}
                            <div className="w-full text-right flex flex-col gap-2">
                                {post.categories?.map((cat: string, i: number) => (
                                    <span key={i} className="text-xs uppercase tracking-widest text-slate-500 font-sans hover:text-terracotta cursor-pointer transition-colors">
                                        {cat}
                                    </span>
                                ))}
                            </div>
                        </aside>

                    </div>
                </div>
            </div>

            <NewsletterFooter />
        </article>
    );
}
