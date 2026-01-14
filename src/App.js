import './App.css';
import { useMemo } from 'react';
import useDevice from './hooks/useDevice';
import MainWrapper from './components/mainWrapper';
import PostsPage from './pages/posts';
import Header from './components/header';
import NavBar from './pages/navbar';
import usePosts from './hooks/usePosts';

const App = () => {
  const { isMobile, isTablet } = useDevice();
  const { searchValue, setSearchValue, searchedPosts, postDetails, handlePostClick, handlePostDetailsClose } = usePosts();

  const mainWrapperWidth = useMemo(() => {
    return isMobile ? '100%' : isTablet ? '90%' : '70%';
  }, [isMobile, isTablet]);

  return (
    <MainWrapper sx={{ width: mainWrapperWidth, margin: '0 auto' }}>
      <Header />
      <NavBar searchValue={searchValue} setSearchValue={setSearchValue} />

      <PostsPage searchedPosts={searchedPosts} postDetails={postDetails} onPostClick={handlePostClick} onPostDetailsClose={handlePostDetailsClose} />
    </MainWrapper>
  );
};

export default App;
