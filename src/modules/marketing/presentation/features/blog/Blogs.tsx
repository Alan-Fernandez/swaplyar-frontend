'use client';
import React, { useState, useMemo, useCallback } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import PaginationButtons from '@/src/modules/shared/presentation/components/layouts/PaginationButtonsProps/PaginationButtonsProps';
import ImageCarousel from '@/src/modules/shared/presentation/components/ui/ImageCarousel/imageCarousel';
import SkeletonLoader from '@/src/modules/shared/presentation/components/layouts/SkeletonLoader/SkeletonLoader';
import BlogPostCard from './BlogPostCard/BlogPostCard';
import { gifImage } from '@/src/modules/shared/infrastructure/assets/img-database';
import useBlogStore from '@/src/modules/marketing/application/store/useBlogStore';
import useFetchBlogs from '@/src/modules/shared/application/hooks/useFetchBlogs';
import SearchInput from '@/src/modules/shared/presentation/components/ui/SearchInput/SearchInput';
import AnimatedBlurredCircles from '@/src/modules/shared/presentation/components/ui/animations/AnimatedBlurredCircles';
import { paypalEnArg } from '@/src/modules/shared/infrastructure/assets/imgDatabaseCloudinary';

interface BlogProps {
  currentPage: number;
}

function removeAccent(text: string) {
  return text.normalize('NFD').replace(/[\u0300-\u036f]/g, '');
}

const Blog: React.FC<BlogProps> = ({ currentPage }) => {
  const { blogs, isLoading, totalPages } = useBlogStore();
  const searchParams = useSearchParams();
  const router = useRouter();
  const searchQuery = searchParams.get('search') || '';

  const [searchTerm, setSearchTerm] = useState(searchQuery);

  const filteredBlogs = useMemo(() => {
    if (searchTerm === '') return blogs;
    return blogs.filter((post) =>
      removeAccent(post.title.toLowerCase()).includes(removeAccent(searchTerm.toLowerCase())),
    );
  }, [blogs, searchTerm]);

  const handleSearchChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const term = e.target.value;
      setSearchTerm(term);
      router.replace(`/es/blog?page=1&search=${term}`, { scroll: false });
    },
    [router],
  );

  useFetchBlogs({
    currentPage,
    searchTerm,
  });

  return (
    <>
      <div className="relative flex flex-col items-center justify-center">
        <AnimatedBlurredCircles tope="top-[0px]" />

        {/* Contenedor externo con padding */}
        <div className="w-full px-4 sm:px-6 lg:px-20">
          {/* Contenedor centrado con max-w sin padding incluido */}
          <div className="mx-auto w-full max-w-[1200px] pt-4 sm:pt-6">
            <h1 className="mb-4 text-left font-titleFont text-[61.04px] font-semibold leading-[73.25px] text-inputLight dark:text-darkText">
              BLOG
            </h1>

            <ImageCarousel
              images={blogs.map((post) => ({
                blog_id: post.blog_id,
                slug: post.slug,
                title: post.title,
                description: post.description,
                image: post.image || paypalEnArg,
                date: new Date().toISOString(),
                category: post.category,
              }))}
            />

            <SearchInput searchTerm={searchTerm} onSearchChange={handleSearchChange} results={filteredBlogs} />

            {!isLoading ? (
              blogs.length >= 1 ? (
                <div className="mt-6 grid w-full grid-cols-1 justify-items-center gap-6 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3 2xl:grid-cols-3">
                  {blogs.map((post) => (
                    <BlogPostCard
                      key={post.blog_id}
                      blog_id={post.blog_id}
                      slug={post.slug}
                      description={post.description}
                      title={post.title}
                      category={post.category}
                      image={post.image || paypalEnArg}
                      date={post?.date}
                    />
                  ))}
                </div>
              ) : (
                <SkeletonLoader />
              )
            ) : (
              <SkeletonLoader />
            )}
          </div>
        </div>

        {totalPages > 1 && (
          <PaginationButtons route="blog" totalPages={totalPages} isLoading={isLoading} currentPage={currentPage} />
        )}

        <div
          className="mt-12 flex h-[272px] w-full flex-col items-center justify-center overflow-hidden bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: `url(${gifImage})` }}
        >
          <div className="w-full text-center font-textFont text-[21px] font-extrabold leading-loose text-darkText">
            Mantente al día
          </div>
          <div className="w-full text-center font-textFont text-[21px] font-extrabold leading-loose text-darkText">
            Regístrate para recibir novedades en tu correo electrónico
          </div>
          <div className="mt-4 inline-flex h-[46px] w-[300px] items-center justify-center gap-2.5 rounded-[50px] bg-darkText px-3.5 py-3">
            <div className="font-titleFont text-base font-semibold text-lightText">Suscribete</div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Blog;
