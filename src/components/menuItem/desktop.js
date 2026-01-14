import { Box, List, ListItemButton, ListItemText, Typography } from '@mui/material';
import IconRenderer from '../iconRenderer';

const DesktopMenuItem = ({ menuItems }) => {
  return (
    <Box className="menuStickyWrapper">
      <nav className="menu">
        <List
          disablePadding
          sx={{
            display: 'flex',
            alignItems: 'center',
            gap: 2,
          }}>
          {menuItems.map(item => {
            const hasSubItems = item.isSelect && item.subItems?.length > 0;

            return (
              <Box
                key={item.id}
                sx={{
                  position: 'relative',
                  '&:hover .submenu': {
                    display: 'block',
                  },
                }}>
                <ListItemButton
                  sx={{
                    padding: '0.375rem 0.75rem',
                    borderRadius: 1,
                  }}>
                  <ListItemText
                    primary={
                      <Box display="flex" alignItems="center">
                        <Typography variant="body1" fontWeight="600" className="menu-link">
                          {item.name}
                        </Typography>

                        {hasSubItems && (
                          <Box>
                            <IconRenderer
                              iconName="ChevronDown"
                              fontSize="small"
                              sx={{
                                transition: 'transform 0.2s',
                                '.menu-item:hover &': {
                                  transform: 'rotate(180deg)',
                                },
                              }}
                            />
                          </Box>
                        )}
                      </Box>
                    }
                  />
                </ListItemButton>

                {hasSubItems && (
                  <Box className="submenu">
                    {item.subItems.map(sub => (
                      <ListItemButton key={sub.id} disabled={sub.disabled}>
                        <ListItemText
                          primary={
                            <Typography variant="body2" className={`submenu-item ${sub.disabled ? 'disabled' : ''}`}>
                              {sub.name}
                            </Typography>
                          }
                        />
                      </ListItemButton>
                    ))}
                  </Box>
                )}
              </Box>
            );
          })}
        </List>
      </nav>
    </Box>
  );
};

export default DesktopMenuItem;
