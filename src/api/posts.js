import axios from 'axios';
import { useCallback, useState } from 'react';

export const useFetchPosts = () => {
  const [state, setState] = useState({
    posts: [],
    postsIsLoading: false,
    postsError: null,
  });

  const fetchPosts = useCallback(async () => {
    setState(prev => ({ ...prev, postsIsLoading: true }));

    try {
      const res = await axios.get('https://cloud.codesupply.co/endpoint/react/data.json');

      setState(prev => ({
        ...prev,
        posts: res.data,
        postsIsLoading: false,
      }));
    } catch (error) {
      setState(prev => ({
        ...prev,
        postsError: error,
        postsIsLoading: false,
      }));
    }
  }, []);

  return {
    ...state,
    fetchPosts,
  };
};
