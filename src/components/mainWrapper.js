import { Stack } from '@mui/material';

const MainWrapper = ({ children, ...props }) => {
  return <Stack {...props}>{children}</Stack>;
};

export default MainWrapper;
