import { Stack, Typography } from '@mui/material';
import React from 'react';

const NoResults = ({ title, subtitle }) => {
  return (
    <Stack margin="3rem auto">
      <Typography color="red" variant="h4" textAlign="center">
        {title}
      </Typography>
      <Typography variant="body1" textAlign="center">
        {subtitle}
      </Typography>
    </Stack>
  );
};

export default NoResults;
