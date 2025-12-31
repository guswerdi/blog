import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';
import { remark } from 'remark';
import html from 'remark-html';

const postsDirectory = path.join(process.cwd(), 'content/posts');

export interface Post {
    title: string;
    slug: { current: string };
    excerpt?: string;
    mainImage?: {
        asset?: {
            url: string;
        };
        alt?: string;
    };
    categories: string[];
    publishedAt: string;
    author?: {
        name: string;
        bio?: string;
    };
    body: string;
    metaTitle?: string;
    metaDescription?: string;
}

export function getAllPosts(): Post[] {
    // Get all markdown files
    const fileNames = fs.readdirSync(postsDirectory);

    const posts = fileNames
        .filter(fileName => fileName.endsWith('.md'))
        .map(fileName => {
            // Read markdown file
            const slug = fileName.replace(/\.md$/, '');
            const fullPath = path.join(postsDirectory, fileName);
            const fileContents = fs.readFileSync(fullPath, 'utf8');

            // Parse frontmatter
            const { data, content } = matter(fileContents);

            // Convert markdown to HTML
            const processedContent = remark()
                .use(html, { sanitize: false })
                .processSync(content);
            const body = processedContent.toString();

            return {
                title: data.title,
                slug: { current: slug },
                excerpt: data.excerpt,
                mainImage: data.image ? {
                    asset: { url: data.image },
                    alt: data.title
                } : undefined,
                categories: data.categories || [],
                publishedAt: data.publishedAt,
                author: data.author,
                body,
                metaTitle: data.metaTitle,
                metaDescription: data.metaDescription
            } as Post;
        })
        .sort((a, b) => {
            // Sort by date, newest first
            return new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime();
        });

    return posts;
}

export function getPostBySlug(slug: string): Post | null {
    try {
        const fullPath = path.join(postsDirectory, `${slug}.md`);
        const fileContents = fs.readFileSync(fullPath, 'utf8');

        const { data, content } = matter(fileContents);

        // Convert markdown to HTML
        const processedContent = remark()
            .use(html, { sanitize: false })
            .processSync(content);
        const body = processedContent.toString();

        return {
            title: data.title,
            slug: { current: slug },
            excerpt: data.excerpt,
            mainImage: data.image ? {
                asset: { url: data.image },
                alt: data.title
            } : undefined,
            categories: data.categories || [],
            publishedAt: data.publishedAt,
            author: data.author,
            body,
            metaTitle: data.metaTitle,
            metaDescription: data.metaDescription
        } as Post;
    } catch (error) {
        return null;
    }
}
