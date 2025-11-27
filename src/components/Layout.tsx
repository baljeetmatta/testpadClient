import {
  Drawer, List, ListItemButton, ListItemText,
  AppBar, Toolbar, Typography, Box, Button
} from '@mui/material';
import { Outlet, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const drawerWidth = 240;

export default function Layout() {
  const navigate = useNavigate();
  const { logout } = useAuth();

  const menuItems = [
    { text: 'Batches', path: '/dashboard/batches' },
    { text: 'Students', path: '/dashboard/students' },
    { text: 'Courses', path: '/dashboard/courses' },
    { text: 'Questions', path: '/dashboard/questions' },
    { text: 'Tests', path: '/dashboard/tests' }
  ];

  return (
    <Box sx={{ display: 'flex' }}>
      <AppBar position="fixed" sx={{ zIndex: 1201 }}>
        <Toolbar>
          <Typography variant="h6" sx={{ flexGrow: 1 }}>TestPad</Typography>
          <Button color="inherit" onClick={logout}>Logout</Button>
        </Toolbar>
      </AppBar>

      <Drawer variant="permanent" sx={{ width: drawerWidth }}>
        <Toolbar />
        <List>
          {menuItems.map((item) => (
            <ListItemButton key={item.text} onClick={() => navigate(item.path)}>
              <ListItemText primary={item.text} />
            </ListItemButton>
          ))}
        </List>
      </Drawer>

      <Box component="main" sx={{ flexGrow: 1, p: 3, ml: `${drawerWidth}px` }}>
        <Toolbar />
        <Outlet />
      </Box>
    </Box>
  );
}
