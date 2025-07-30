"use client";
import React from 'react';
import { AppBar, Toolbar, Typography, Button, IconButton, Drawer, List, ListItem, ListItemText, Box } from '@mui/material';
import MenuIcon from '@mui/icons-material/Menu';
import { useAuth } from '../../hooks/useAuth';
import { useUserRole } from '../../hooks/useUserRole';
import { useRouter } from 'next/navigation';

const navLinks = {
  patient: [
    { label: 'Dashboard', path: '/dashboard/patient' },
    { label: 'Appointments', path: '/dashboard/patient/appointments' },
  ],
  doctor: [
    { label: 'Dashboard', path: '/dashboard/doctor' },
    { label: 'Appointments', path: '/dashboard/doctor/appointments' },
  ],
  admin: [
    { label: 'Dashboard', path: '/dashboard/admin' },
    { label: 'Appointments', path: '/dashboard/admin/appointments' },
    { label: 'User Management', path: '/dashboard/admin/users' },
  ],
};

export default function Navbar() {
  const { user, logout } = useAuth();
  const { role } = useUserRole();
  const router = useRouter();
  const [drawerOpen, setDrawerOpen] = React.useState(false);

  const handleNav = (path: string) => {
    setDrawerOpen(false);
    router.push(path);
  };

  const handleLogout = () => {
    logout();
    router.push('/auth');
  };

  const links = role ? navLinks[role as keyof typeof navLinks] : [];

  return (
    <AppBar position="static">
      <Toolbar>
        <IconButton edge="start" color="inherit" aria-label="menu" sx={{ mr: 2, display: { md: 'none' } }} onClick={() => setDrawerOpen(true)}>
          <MenuIcon />
        </IconButton>
        <Typography variant="h6" sx={{ flexGrow: 1, cursor: 'pointer' }} onClick={() => handleNav('/')}>Smart Scheduler</Typography>
        <Box sx={{ display: { xs: 'none', md: 'flex' } }}>
          {links.map(link => (
            <Button key={link.path} color="inherit" onClick={() => handleNav(link.path)}>{link.label}</Button>
          ))}
          {user && <Button color="inherit" onClick={handleLogout}>Logout</Button>}
        </Box>
        <Drawer anchor="left" open={drawerOpen} onClose={() => setDrawerOpen(false)}>
          <List>
            {links.map(link => (
              <ListItem button key={link.path} onClick={() => handleNav(link.path)}>
                <ListItemText primary={link.label} />
              </ListItem>
            ))}
            {user && <ListItem button onClick={handleLogout}><ListItemText primary="Logout" /></ListItem>}
          </List>
        </Drawer>
      </Toolbar>
    </AppBar>
  );
} 