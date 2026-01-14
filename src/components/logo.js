import { Box } from '@mui/material';
import icons from '../icons.json';

const Logo = () => {
  return (
    <Box sx={{ margin: '0 auto' }}>
      <img src={icons.logo.style} srcSet={`${icons.logo.style} style`} alt="Logo" style={{ width: '6.25rem', height: 'auto' }} />
    </Box>
  );
};

export default Logo;
