import '../App.css';
import { Card, CardContent, CardMedia, Stack, Typography } from '@mui/material';
import { truncateString } from '../utils/stringExtensions';

const PostCard = ({ image, tags, title, author, date, views, text, onPostClick }) => {
  return (
    <Card
      className="post-card"
      sx={{
        cursor: onPostClick ? 'pointer' : 'default',
      }}
      onClick={onPostClick ? () => onPostClick({ image, tags, title, author, date, views, text }) : undefined}>
      <CardMedia component="img" image={image} alt={author} loading="lazy" />
      <CardContent>
        <Typography gutterBottom variant="body2" color="red" textTransform="none" fontWeight="bold">
          {tags}
        </Typography>
        <Typography gutterBottom variant="h5" fontWeight="bold">
          {title}
        </Typography>
        <Stack mb={2} direction="row" alignItems="center" spacing={1}>
          <Typography variant="body2" color="black" fontWeight={600}>
            {author}
          </Typography>
          <Typography variant="body2" color="text.secondary">
            • {date}
          </Typography>
          <Typography variant="body2" color="text.secondary">
            • {views} Views
          </Typography>
        </Stack>

        <Typography variant="subtitle2" color="text.secondary">
          {truncateString(text, 200)}
        </Typography>
      </CardContent>
    </Card>
  );
};

export default PostCard;
