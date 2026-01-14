import useDevice from '../../hooks/useDevice';

const MobileView = ({ children }) => {
  const device = useDevice();

  if (device.isMobile) {
    return <>{children}</>;
  }

  return null;
};

const DesktopView = ({ children }) => {
  const device = useDevice();

  if (!device.isMobile) {
    return <>{children}</>;
  }

  return null;
};

export { MobileView, DesktopView };
