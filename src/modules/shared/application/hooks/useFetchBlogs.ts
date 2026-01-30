import { useEffect, useCallback } from 'react';
import useBlñogStore from '@/src/modules/marketing/application/store/useBlogStore';
import { fetchBlogs, filterBlogs } from '@/src/modules/marketing/infrastructure/actions/blogs/blogs.actions';
import { UseFetchBlogsProps } from '@/src/modules/marketing/domain/types/blog';
import useBlogStore from '@/src/modules/marketing/application/store/useBlogStore';

const useFetchBlogs = ({ currentPage, searchTerm }: UseFetchBlogsProps) => {
  const { setBlogs, setIsLoading, setTotalPages } = useBlogStore();

  useEffect(() => {
    console.log('currentPage:', currentPage, 'searchTerm:', searchTerm);
    if (searchTerm === '') {
      const fetchAndSetBlogs = async () => {
        setIsLoading(true);
        try {
          const data = await fetchBlogs(currentPage, searchTerm);
          if (data.blogsPerPage) {
            setBlogs(data.blogsPerPage);
            setTotalPages(data.meta.totalPages);
          }
        } catch (error) {
          console.error('Error fetching blogs:', error);
        } finally {
          setIsLoading(false);
        }
      };
      fetchAndSetBlogs();
    } else {
      const fetchAndSetFilteredBlogs = async () => {
        setIsLoading(true);
        try {
          const data = await filterBlogs(searchTerm, currentPage);
          console.log(data);
          if (data.blogsPerPage) {
            setBlogs(data.blogsPerPage);
            setTotalPages(data.meta.totalPages);
          }
        } catch (error) {
          console.error('Error fetching filtered blogs:', error);
        } finally {
          setIsLoading(false);
        }
      };
      fetchAndSetFilteredBlogs();
    }
  }, [currentPage, searchTerm, setBlogs, setIsLoading]);
};

export default useFetchBlogs;
