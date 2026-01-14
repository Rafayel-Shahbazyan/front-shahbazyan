import { useState, useEffect } from 'react';

const useDevice = () => {
  const [windowWidth, setWindowWidth] = useState(typeof window !== 'undefined' ? window.innerWidth : 0);

  useEffect(() => {
    const handleResize = () => setWindowWidth(window.innerWidth);

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const breakpoints = {
    sm: 600,
    md: 900,
    lg: 1200,
  };

  const isMobile = windowWidth < breakpoints.sm;
  const isTablet = windowWidth >= breakpoints.sm && windowWidth < breakpoints.md;
  const isDesktop = windowWidth >= breakpoints.md;

  return { isMobile, isTablet, isDesktop };
};

export default useDevice;
