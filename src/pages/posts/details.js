import { Box, Dialog, DialogContent, DialogTitle, IconButton, Stack, Typography } from '@mui/material';
import React from 'react';
import IconRenderer from '../../components/iconRenderer';
import PostCard from '../../components/card';

const PostDetails = ({ postDetails, onClose }) => {
  return (
    <Dialog fullWidth open maxWidth="sm" onClose={onClose} scroll="body">
      <DialogTitle component={Box}>
        <Stack gap={0.5}>
          <Typography variant="subtitle1">{`${postDetails.author} • ${postDetails.date} • ${postDetails.views} Views`}</Typography>
          {postDetails.subtitle && (
            <Typography variant="body2" color="text.secondary">
              {postDetails.subtitle}
            </Typography>
          )}
        </Stack>
        <Box position="absolute" right={8} top={8}>
          <IconButton onClick={onClose}>
            <IconRenderer iconName="Dismiss" />
          </IconButton>
        </Box>
      </DialogTitle>
      <DialogContent dividers>
        <PostCard
          image={postDetails.image}
          tags={postDetails.tags}
          title={postDetails.title}
          author={postDetails.author}
          date={postDetails.date}
          views={postDetails.views}
          text={postDetails.text}
        />
      </DialogContent>
    </Dialog>
  );
};

export default PostDetails;
