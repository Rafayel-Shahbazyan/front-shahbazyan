import React, { useCallback, useState } from 'react';
import { Stack } from '@mui/material';
import MobileMenu from '../../components/mobileMenu';
import Logo from '../../components/logo';
import SearchInput from '../../components/searchInput';
import StickyMenu from './stickyMenu';

const NavBar = ({ searchValue, setSearchValue }) => {
  const [drawerOpen, setDrawerOpen] = useState(false);

  const handleToggleDrawer = useCallback(() => {
    setDrawerOpen(prev => !prev);
  }, []);

  return (
    <>
      <Stack className="topBar" direction="row">
        <MobileMenu onToggleDrawer={handleToggleDrawer} />
        <Logo />
        <SearchInput searchValue={searchValue} setSearchValue={setSearchValue} />
      </Stack>

      <StickyMenu drawerOpen={drawerOpen} onCloseDrawer={() => setDrawerOpen(false)} />
    </>
  );
};

export default NavBar;
