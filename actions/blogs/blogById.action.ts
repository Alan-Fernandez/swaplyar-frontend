'use server';
import { BlogPostCardProps } from '@/data/types/blogs/blog';

export async function fetchBlogBySlug(slug: string): Promise<BlogPostCardProps | null> {
  try {
    const response = await fetch(`${process.env.NEXT_PUBLIC_BLOG_BACKEND_URL}/blogs/${slug}`, {
      method: 'GET',
      cache: 'no-store',
    });

    if (!response.ok) {
      return null;
    }

    return await response.json();
  } catch (error) {
    console.error('Error fetching blog:', error);
    return null;
  }
}
