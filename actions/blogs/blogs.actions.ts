'use server';

import { BlogResponse } from '@/src/modules/marketing/domain/types/blog';

export const fetchBlogs = async (page: number, searchTerm: string): Promise<BlogResponse> => {
  let url = `${process.env.NEXT_PUBLIC_BLOG_BACKEND_URL}/blogs?page=${page}`;
  if (searchTerm) {
    url += `&search=${encodeURIComponent(searchTerm)}`;
  }

  try {
    const response = await fetch(url, {
      method: 'GET',
      cache: 'no-store', // Evita el caché para obtener datos actualizados.
    });
    if (!response.ok) {
      throw new Error(`Failed to fetch blogs: ${response.status} ${response.statusText}`);
    }
    const data = await response.json();
    console.log('blogs', data);
    return data;
  } catch (error: any) {
    throw new Error(`Failed to fetch blogs. Error: ${error.message}`);
  }
};

export const filterBlogs = async (searchTerm: string, page: number): Promise<BlogResponse> => {
  try {
    console.log(searchTerm);
    const response = await fetch(
      `${process.env.NEXT_PUBLIC_BLOG_BACKEND_URL}/blogs?page=${encodeURIComponent(page)}&keyword=${encodeURIComponent(searchTerm)}`,
      {
        method: 'GET',
        cache: 'no-store',
      },
    );

    if (!response.ok) {
      throw new Error(`Failed to fetch blogs: ${response.status} ${response.statusText}`);
    }

    const data: BlogResponse = await response.json();
    return data;
  } catch (error: any) {
    throw new Error(`Failed to fetch blogs. Error: ${error.message}`);
  }
};
