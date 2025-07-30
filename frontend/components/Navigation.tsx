"use client"
import React from 'react';
import Link from 'next/link';
import { 
  AppBar, 
  Toolbar, 
  Typography, 
  Button, 
  Box,
  Chip
} from '@mui/material';

const Navigation: React.FC = () => {
  return (
    <AppBar position="static" sx={{ mb: 2 }}>
      <Toolbar>
        <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
          🏥 NaviMed Healthcare
          <Chip 
            label="RL-Powered" 
            color="secondary" 
            size="small" 
            sx={{ ml: 1 }}
          />
        </Typography>
        
        <Box sx={{ display: 'flex', gap: 1 }}>
          <Button color="inherit" component={Link} href="/">
            Home
          </Button>
          <Button color="inherit" component={Link} href="/book-appointment">
            📅 Book Appointment
          </Button>
          <Button color="inherit" component={Link} href="/queue-management">
            🤖 Queue Management
          </Button>
          <Button color="inherit" component={Link} href="/admin-dashboard">
            👑 Admin Dashboard
          </Button>
        </Box>
      </Toolbar>
    </AppBar>
  );
};

export default Navigation;
