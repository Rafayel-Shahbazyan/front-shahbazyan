import React from 'react';
import useDevice from '../../hooks/useDevice';

const DesktopView = ({ children }) => {
  const device = useDevice();

  if (device.isDesktop) {
    return <>{children}</>;
  }

  return null;
};

export default DesktopView;
