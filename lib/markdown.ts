import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';
import { remark } from 'remark';
import gfm from 'remark-gfm';
import html from 'remark-html';
import { isPublicPricingSlug } from './structured-data';
import { sanitizePublicHtml, sanitizePublicMetaText } from './public-text';

const contentDirectory = path.join(process.cwd(), 'content', 'blog');
const defaultBlogImage = '/images/iapmesuisse-blog-default-20260620.jpg';

export interface BlogPost {
  slug: string;
  title: string;
  date: string;
  excerpt: string;
  seoTitle?: string;
  seoDescription?: string;
  author: string;
  image: string;
  content: string;
  /** Set on articles checked to hold no amount: words like "prix", "Kosten" or a lone "CHF" are then kept. */
  keepPriceWords?: boolean;
}

export function getBlogPosts(locale: string): BlogPost[] {
  const localeDir = path.join(contentDirectory, locale);

  if (!fs.existsSync(localeDir)) {
    return [];
  }

  const files = fs.readdirSync(localeDir).filter((f) => f.endsWith('.md'));

  const posts = files.map((filename) => {
    const filePath = path.join(localeDir, filename);
    const fileContents = fs.readFileSync(filePath, 'utf8');
    const { data, content } = matter(fileContents);

    const slug = data.slug || filename.replace(/\.md$/, '');

    return {
      slug,
      title: sanitizePublicMetaText(data.title || '', locale),
      date: data.date || '',
      excerpt: sanitizePublicMetaText(data.excerpt || '', locale),
      author: data.author || 'IAPME Suisse',
      image: data.image || defaultBlogImage,
      content,
    };
  });

  return posts
    .filter((post) => !isPublicPricingSlug(post.slug))
    .sort((a, b) => (a.date > b.date ? -1 : 1));
}

export async function getBlogPost(
  locale: string,
  slug: string
): Promise<BlogPost | null> {
  const localeDir = path.join(contentDirectory, locale);

  if (!fs.existsSync(localeDir)) {
    return null;
  }

  const files = fs.readdirSync(localeDir).filter((f) => f.endsWith('.md'));

  for (const filename of files) {
    const filePath = path.join(localeDir, filename);
    const fileContents = fs.readFileSync(filePath, 'utf8');
    const { data, content } = matter(fileContents);

    const postSlug = data.slug || filename.replace(/\.md$/, '');

    if (postSlug === slug) {
      const processedContent = await remark().use(gfm).use(html).process(content);

      return {
        slug: postSlug,
        title: sanitizePublicMetaText(data.title || '', locale),
        date: data.date || '',
        excerpt: sanitizePublicMetaText(data.excerpt || '', locale),
        seoTitle: data.seoTitle ? sanitizePublicMetaText(data.seoTitle, locale) : undefined,
        seoDescription: data.seoDescription ? sanitizePublicMetaText(data.seoDescription, locale) : undefined,
        author: data.author || 'IAPME Suisse',
        image: data.image || defaultBlogImage,
        keepPriceWords: data.keepPriceWords === true,
        content: sanitizePublicHtml(processedContent.toString(), locale, { keepBareTerms: data.keepPriceWords === true }),
      };
    }
  }

  return null;
}
