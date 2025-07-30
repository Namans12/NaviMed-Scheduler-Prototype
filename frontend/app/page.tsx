"use client"
import React from "react";
import { Box, Typography, Button, Card, CardContent, Chip, Stack } from "@mui/material";
import { useRouter } from "next/navigation";

export default function HomePage() {
  const router = useRouter();

  return (
    <Box>
      {/* Navigation */}
      <Box sx={{ 
        bgcolor: 'primary.main', 
        color: 'white', 
        p: 2, 
        display: 'flex', 
        justifyContent: 'space-between', 
        alignItems: 'center' 
      }}>
        <Typography variant="h6">
          🏥 NaviMed Healthcare
          <Chip 
            label="RL-Powered" 
            color="secondary" 
            size="small" 
            sx={{ ml: 1 }}
          />
        </Typography>
        
        <Box sx={{ display: 'flex', gap: 1 }}>
          <Button color="inherit" onClick={() => router.push('/book-appointment')}>
            📅 Book Appointment
          </Button>
          <Button color="inherit" onClick={() => router.push('/queue-management')}>
            🤖 Queue Management
          </Button>
          <Button color="inherit" onClick={() => router.push('/admin-dashboard')}>
            👑 Admin Dashboard
          </Button>
        </Box>
      </Box>
      
      {/* Main Content */}
      <Box 
        display="flex" 
        flexDirection="column"
        justifyContent="center" 
        alignItems="center" 
        minHeight="90vh" 
        sx={{ 
          background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        }}
        p={3}
      >
        <Typography variant="h2" textAlign="center" mb={2} color="white" fontWeight="bold">
          🏥 NaviMed Healthcare
        </Typography>
        <Typography variant="h5" textAlign="center" mb={2} color="white" sx={{ opacity: 0.9 }}>
          AI-Powered Patient Appointment Scheduling System
        </Typography>
        
        <Box sx={{ display: 'flex', gap: 1, mb: 4, flexWrap: 'wrap', justifyContent: 'center' }}>
          <Chip label="🤖 Reinforcement Learning" color="secondary" />
          <Chip label="⚡ Real-time Queue Optimization" color="secondary" />
          <Chip label="🎯 Smart Prioritization" color="secondary" />
        </Box>
        
        <Box 
          display="flex" 
          flexDirection={{ xs: 'column', md: 'row' }}
          gap={3}
          maxWidth="1000px"
          width="100%"
        >
          {/* RL Queue Management */}
          <Box sx={{ flex: 1 }}>
            <Card sx={{ height: '100%', cursor: 'pointer' }} onClick={() => router.push('/queue-management')}>
              <CardContent sx={{ textAlign: 'center', p: 3 }}>
                <Typography variant="h1" mb={2}>🤖</Typography>
                <Typography variant="h6" mb={2} color="primary">RL Queue Management</Typography>
                <Typography variant="body2" color="text.secondary" mb={3}>
                  Advanced reinforcement learning algorithms optimize patient queue in real-time for maximum efficiency
                </Typography>
                <Button variant="contained" fullWidth color="primary">
                  Manage Queue
                </Button>
              </CardContent>
            </Card>
          </Box>

          {/* Smart Booking */}
          <Box sx={{ flex: 1 }}>
            <Card sx={{ height: '100%', cursor: 'pointer' }} onClick={() => router.push('/book-appointment')}>
              <CardContent sx={{ textAlign: 'center', p: 3 }}>
                <Typography variant="h1" mb={2}>📅</Typography>
                <Typography variant="h6" mb={2} color="primary">Smart Appointment Booking</Typography>
                <Typography variant="body2" color="text.secondary" mb={3}>
                  Book appointments with AI-powered priority optimization based on urgency and patient needs
                </Typography>
                <Button variant="contained" fullWidth color="success">
                  Book Appointment
                </Button>
              </CardContent>
            </Card>
          </Box>

          {/* Admin Dashboard */}
          <Box sx={{ flex: 1 }}>
            <Card sx={{ height: '100%', cursor: 'pointer' }} onClick={() => router.push('/admin-dashboard')}>
              <CardContent sx={{ textAlign: 'center', p: 3 }}>
                <Typography variant="h1" mb={2}>👑</Typography>
                <Typography variant="h6" mb={2} color="primary">Admin Dashboard</Typography>
                <Typography variant="body2" color="text.secondary" mb={3}>
                  Comprehensive system overview with real-time analytics and AI performance monitoring
                </Typography>
                <Button variant="contained" fullWidth color="warning">
                  Admin Access
                </Button>
              </CardContent>
            </Card>
          </Box>
        </Box>

        {/* Features Section */}
        <Box sx={{ mt: 6, maxWidth: 800, textAlign: 'center' }}>
          <Typography variant="h4" mb={3} color="white">
            🚀 Powered by Advanced AI
          </Typography>
          
          <Stack direction={{ xs: 'column', md: 'row' }} spacing={3}>
            <Card sx={{ flex: 1 }}>
              <CardContent>
                <Typography variant="h6" color="primary" mb={1}>
                  🧠 Reinforcement Learning
                </Typography>
                <Typography variant="body2">
                  Our RL agent learns optimal patient scheduling patterns to minimize wait times and maximize care efficiency
                </Typography>
              </CardContent>
            </Card>
            
            <Card sx={{ flex: 1 }}>
              <CardContent>
                <Typography variant="h6" color="primary" mb={1}>
                  ⚡ Real-time Optimization
                </Typography>
                <Typography variant="body2">
                  Dynamic queue reordering based on patient priority, emergency status, and resource availability
                </Typography>
              </CardContent>
            </Card>
            
            <Card sx={{ flex: 1 }}>
              <CardContent>
                <Typography variant="h6" color="primary" mb={1}>
                  📊 Smart Analytics
                </Typography>
                <Typography variant="body2">
                  Comprehensive dashboards with predictive insights for better healthcare resource management
                </Typography>
              </CardContent>
            </Card>
          </Stack>
        </Box>

        {/* Quick Access */}
        <Box sx={{ mt: 4 }}>
          <Typography variant="h6" mb={2} color="white" textAlign="center">
            Quick Access
          </Typography>
          <Stack direction="row" spacing={2}>
            <Button 
              variant="outlined" 
              sx={{ color: 'white', borderColor: 'white' }}
              onClick={() => router.push('/auth/login')}
            >
              Staff Login
            </Button>
            <Button 
              variant="outlined" 
              sx={{ color: 'white', borderColor: 'white' }}
              onClick={() => router.push('/patient-login')}
            >
              Patient Portal
            </Button>
          </Stack>
        </Box>
      </Box>
    </Box>
  );
}
