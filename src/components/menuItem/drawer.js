import { useCallback, useState } from 'react';
import { Box, List, ListItemButton, ListItemText, Drawer, IconButton, Collapse, Typography } from '@mui/material';
import IconRenderer from '../iconRenderer';
import '../../App.css';
import icons from '../../icons.json';

const MenuDrawer = ({ menuItems, open, onClose }) => {
  const [expanded, setExpanded] = useState({});

  const handleToggle = useCallback(id => {
    setExpanded(prev => ({
      ...prev,
      [id]: !prev[id],
    }));
  }, []);

  return (
    <>
      <Drawer
        variant="temporary"
        open={open}
        anchor="left"
        onClose={onClose}
        PaperProps={{
          sx: {
            width: 300,
            overflow: 'auto',
          },
        }}>
        <Box className="sideMenuContent">
          <Box display="flex" justifyContent="space-between" alignItems="center" borderBottom="0.063rem solid #eee">
            <img
              src={icons.logo.style}
              srcSet={`${icons.logo.style} style`}
              alt="Logo"
              style={{ width: '6.25rem', height: 'auto', paddingLeft: '0.25rem' }}
            />
            <IconButton size="small" onClick={onClose}>
              <IconRenderer iconName="Dismiss" />
            </IconButton>
          </Box>

          <List disablePadding sx={{ mt: 3 }}>
            {menuItems.map(item => {
              const hasSubItems = item.subItems?.length > 0;
              const isOpen = expanded[item.id];

              return (
                <Box key={item.id}>
                  <ListItemButton onClick={() => hasSubItems && handleToggle(item.id)} className="menuItemMain">
                    <ListItemText
                      sx={{ borderBottom: '0.063rem solid #eee', pb: 1 }}
                      primary={
                        <Typography variant="body1" fontWeight="600">
                          {item.name}
                        </Typography>
                      }
                    />
                    {hasSubItems && (
                      <Box display="flex" alignItems="center" justifyContent="center">
                        {isOpen ? <IconRenderer iconName="ChevronUp" /> : <IconRenderer iconName="ChevronDown" />}
                      </Box>
                    )}
                  </ListItemButton>

                  {hasSubItems && (
                    <Collapse in={isOpen} timeout="auto" unmountOnExit>
                      <List component="div" disablePadding>
                        {item.subItems.map(sub => (
                          <ListItemButton key={sub.id} disabled={sub.disabled} sx={{ pl: 4, minHeight: 32 }}>
                            <ListItemText primary={<Typography variant="body2">{sub.name}</Typography>} />
                          </ListItemButton>
                        ))}
                      </List>
                    </Collapse>
                  )}
                </Box>
              );
            })}
          </List>
        </Box>
      </Drawer>

      {open && <Box className="overlay" onClick={onClose} />}
    </>
  );
};

export default MenuDrawer;
