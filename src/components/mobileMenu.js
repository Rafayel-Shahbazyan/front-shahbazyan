import React from 'react';
import { Button } from '@mui/material';
import icons from '../icons.json';
import { MobileView } from './device/mobileView';

const MobileMenu = ({ onToggleDrawer }) => {
  return (
    <MobileView>
      <Button type="button" onClick={onToggleDrawer}>
        <img src={icons.bars[3]} srcSet={`${icons.bars[3]} 3`} alt="Bars3" style={{ width: '1.563rem' }} />
      </Button>
    </MobileView>
  );
};

export default MobileMenu;
