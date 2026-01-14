import menuItems from '../../constants/menuItems';
import MenuItem from '../../components/menuItem';

function StickyMenu({ drawerOpen, onCloseDrawer }) {
  return <MenuItem menuItems={menuItems} drawerOpen={drawerOpen} onCloseDrawer={onCloseDrawer} />;
}

export default StickyMenu;
