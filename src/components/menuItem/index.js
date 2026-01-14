import { DesktopView, MobileView } from '../device/mobileView';
import DesktopMenuItem from './desktop';
import MenuDrawer from './drawer';

const MenuItem = ({ menuItems, drawerOpen, onCloseDrawer }) => {
  return (
    <>
      <DesktopView>
        <DesktopMenuItem menuItems={menuItems} />
      </DesktopView>
      <MobileView>
        <MenuDrawer menuItems={menuItems} open={!!drawerOpen} onClose={onCloseDrawer} />
      </MobileView>
    </>
  );
};

export default MenuItem;
