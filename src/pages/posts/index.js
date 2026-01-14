import { Grid } from '@mui/material';
import PostCard from '../../components/card';
import NoResults from '../../components/noResults';
import PostDetails from './details';

const PostsPage = ({ searchedPosts, postDetails, onPostClick, onPostDetailsClose }) => {
  return searchedPosts.length ? (
    <>
      <Grid container spacing="3rem" pb={5}>
        {searchedPosts.map(post => (
          <Grid item lg={4} md={6} xs={12} key={post.title}>
            <PostCard
              image={post.img}
              tags={post.tags}
              title={post.title}
              author={post.autor}
              date={post.date}
              views={post.views}
              text={post.text}
              onPostClick={onPostClick}
            />
          </Grid>
        ))}
      </Grid>

      {!!postDetails && <PostDetails postDetails={postDetails} onClose={onPostDetailsClose} />}
    </>
  ) : (
    <NoResults title="Nothing found in search result !" subtitle="Clear filter and try again." />
  );
};

export default PostsPage;
