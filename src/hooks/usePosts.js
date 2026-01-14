import { useMemo, useEffect, useState, useCallback } from 'react';
import { useFetchPosts } from '../api/posts';

const usePosts = () => {
  const [searchValue, setSearchValue] = useState('');
  const [postDetails, setPostDetails] = useState(null);

  const { fetchPosts, posts } = useFetchPosts();

  useEffect(() => {
    fetchPosts();
  }, [fetchPosts]);

  const searchedPosts = useMemo(() => {
    if (!searchValue) {
      return posts;
    }

    return posts.filter(
      post => post.title.toLowerCase().includes(searchValue.toLowerCase()) || post.text.toLowerCase().includes(searchValue.toLowerCase()),
    );
  }, [posts, searchValue]);

  const handlePostClick = useCallback(props => {
    setPostDetails(props);
  }, []);

  const handlePostDetailsClose = useCallback(() => {
    setPostDetails(null);
  }, []);

  return { searchedPosts, searchValue, setSearchValue, postDetails, handlePostClick, handlePostDetailsClose };
};

export default usePosts;
