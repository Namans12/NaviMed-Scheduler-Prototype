"use client";
import React, { useState, useEffect } from 'react';
import { Box, Typography, Paper, Grid, Card, CardContent, CircularProgress, Alert } from '@mui/material';
import { useAuth } from '../../hooks/useAuth';
import { getPatientAnalytics } from '../../services/analytics';
import { getAppointments } from '../../services/appointments';
import { Schedule, CheckCircle, Cancel, History } from '@mui/icons-material';

interface PatientStats {
  total_appointments: number;
  completed_appointments: number;
  cancelled_appointments: number;
  upcoming_appointments: number;
  average_wait_time: number;
  appointment_history: Array<{
    id: number;
    date: string;
    time: string;
    doctor_name: string;
    type: string;
    status: string;
  }>;
}

export default function PatientDashboard() {
  const { user } = useAuth();
  const [stats, setStats] = useState<PatientStats | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchPatientData = async () => {
      try {
        setLoading(true);
        setError(null);
        
        // Fetch appointments
        const appointmentsResponse = await getAppointments();
        const appointments = appointmentsResponse.data;
        
        // Calculate stats from appointments
        const total = appointments.length;
        const completed = appointments.filter((apt: any) => apt.status === 'completed').length;
        const cancelled = appointments.filter((apt: any) => apt.status === 'cancelled').length;
        const upcoming = appointments.filter((apt: any) => apt.status === 'scheduled').length;
        
        // Mock patient analytics
        const patientStats: PatientStats = {
          total_appointments: total,
          completed_appointments: completed,
          cancelled_appointments: cancelled,
          upcoming_appointments: upcoming,
          average_wait_time: 18.5,
          appointment_history: appointments.slice(0, 5).map((apt: any) => ({
            id: apt.id,
            date: apt.appointment_date,
            time: apt.appointment_time,
            doctor_name: apt.doctor_name || 'Dr. Smith',
            type: apt.appointment_type || 'General Checkup',
            status: apt.status
          }))
        };
        
        setStats(patientStats);
      } catch (err: any) {
        console.error('Failed to fetch patient data:', err);
        setError(err?.response?.data?.detail || 'Failed to load patient data');
        // Use mock data for development
        setStats({
          total_appointments: 12,
          completed_appointments: 10,
          cancelled_appointments: 1,
          upcoming_appointments: 1,
          average_wait_time: 18.5,
          appointment_history: [
            { id: 1, date: '2024-01-15', time: '10:00 AM', doctor_name: 'Dr. Smith', type: 'General Checkup', status: 'completed' },
            { id: 2, date: '2024-01-20', time: '2:30 PM', doctor_name: 'Dr. Johnson', type: 'Specialist Consultation', status: 'completed' },
            { id: 3, date: '2024-01-25', time: '9:00 AM', doctor_name: 'Dr. Williams', type: 'Follow-up', status: 'cancelled' },
            { id: 4, date: '2024-02-01', time: '11:00 AM', doctor_name: 'Dr. Smith', type: 'General Checkup', status: 'scheduled' },
          ]
        });
      } finally {
        setLoading(false);
      }
    };

    if (user?.id) {
      fetchPatientData();
    }
  }, [user?.id]);

  if (loading) {
    return (
      <Box display="flex" justifyContent="center" alignItems="center" minHeight="400px">
        <CircularProgress />
      </Box>
    );
  }

  if (error && !stats) {
    return (
      <Box sx={{ p: 3 }}>
        <Alert severity="error" sx={{ mb: 3 }}>
          {error}
        </Alert>
      </Box>
    );
  }

  if (!stats) {
    return (
      <Box sx={{ p: 3 }}>
        <Alert severity="info">No patient data available</Alert>
      </Box>
    );
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed': return '#2e7d32';
      case 'cancelled': return '#d32f2f';
      case 'scheduled': return '#1976d2';
      default: return '#757575';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'completed': return <CheckCircle />;
      case 'cancelled': return <Cancel />;
      case 'scheduled': return <Schedule />;
      default: return <History />;
    }
  };

  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h4" gutterBottom sx={{ mb: 4 }}>
        Patient Dashboard
      </Typography>

      {error && (
        <Alert severity="warning" sx={{ mb: 3 }}>
          {error} - Showing mock data for demonstration
        </Alert>
      )}

      {/* Patient Stats Cards */}
      <Grid container columns={12} spacing={3} sx={{ mb: 3 }}>
        <Grid sx={{ gridColumn: 'span 3' }}>
          <Card elevation={2}>
            <CardContent>
              <Box display="flex" alignItems="center" justifyContent="space-between">
                <Box>
                  <Typography color="textSecondary" gutterBottom variant="body2">
                    Total Appointments
                  </Typography>
                  <Typography variant="h4" component="div" sx={{ fontWeight: 'bold', color: '#1976d2' }}>
                    {stats.total_appointments}
                  </Typography>
                </Box>
                <Box 
                  sx={{ 
                    backgroundColor: '#1976d220', 
                    borderRadius: '50%', 
                    p: 1 
                  }}
                >
                  <Schedule sx={{ color: '#1976d2', fontSize: 32 }} />
                </Box>
              </Box>
            </CardContent>
          </Card>
        </Grid>

        <Grid sx={{ gridColumn: 'span 3' }}>
          <Card elevation={2}>
            <CardContent>
              <Box display="flex" alignItems="center" justifyContent="space-between">
                <Box>
                  <Typography color="textSecondary" gutterBottom variant="body2">
                    Completed
                  </Typography>
                  <Typography variant="h4" component="div" sx={{ fontWeight: 'bold', color: '#2e7d32' }}>
                    {stats.completed_appointments}
                  </Typography>
                </Box>
                <Box 
                  sx={{ 
                    backgroundColor: '#2e7d3220', 
                    borderRadius: '50%', 
                    p: 1 
                  }}
                >
                  <CheckCircle sx={{ color: '#2e7d32', fontSize: 32 }} />
                </Box>
              </Box>
            </CardContent>
          </Card>
        </Grid>

        <Grid sx={{ gridColumn: 'span 3' }}>
          <Card elevation={2}>
            <CardContent>
              <Box display="flex" alignItems="center" justifyContent="space-between">
                <Box>
                  <Typography color="textSecondary" gutterBottom variant="body2">
                    Upcoming
                  </Typography>
                  <Typography variant="h4" component="div" sx={{ fontWeight: 'bold', color: '#ed6c02' }}>
                    {stats.upcoming_appointments}
                  </Typography>
                </Box>
                <Box 
                  sx={{ 
                    backgroundColor: '#ed6c0220', 
                    borderRadius: '50%', 
                    p: 1 
                  }}
                >
                  <Schedule sx={{ color: '#ed6c02', fontSize: 32 }} />
                </Box>
              </Box>
            </CardContent>
          </Card>
        </Grid>

        <Grid sx={{ gridColumn: 'span 3' }}>
          <Card elevation={2}>
            <CardContent>
              <Box display="flex" alignItems="center" justifyContent="space-between">
                <Box>
                  <Typography color="textSecondary" gutterBottom variant="body2">
                    Avg Wait Time
                  </Typography>
                  <Typography variant="h4" component="div" sx={{ fontWeight: 'bold', color: '#9c27b0' }}>
                    {stats.average_wait_time} min
                  </Typography>
                </Box>
                <Box 
                  sx={{ 
                    backgroundColor: '#9c27b020', 
                    borderRadius: '50%', 
                    p: 1 
                  }}
                >
                  <History sx={{ color: '#9c27b0', fontSize: 32 }} />
                </Box>
              </Box>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* Appointment History and Quick Actions */}
      <Grid container columns={12} spacing={3}>
        <Grid sx={{ gridColumn: 'span 8' }}>
          <Paper elevation={2} sx={{ p: 3 }}>
            <Typography variant="h6" gutterBottom>
              Recent Appointments
            </Typography>
            {stats.appointment_history.length > 0 ? (
              <Box>
                {stats.appointment_history.map((appointment) => (
                  <Box 
                    key={appointment.id}
                    sx={{ 
                      p: 2, 
                      mb: 2, 
                      border: '1px solid #e0e0e0', 
                      borderRadius: 1,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between'
                    }}
                  >
                    <Box>
                      <Typography variant="subtitle1" sx={{ fontWeight: 'bold' }}>
                        {appointment.type}
                      </Typography>
                      <Typography variant="body2" color="textSecondary">
                        {appointment.doctor_name} • {appointment.date} at {appointment.time}
                      </Typography>
                    </Box>
                    <Box display="flex" alignItems="center">
                      {React.cloneElement(getStatusIcon(appointment.status), { 
                        sx: { color: getStatusColor(appointment.status), mr: 1 } 
                      })}
                      <Typography 
                        variant="body2" 
                        sx={{ 
                          color: getStatusColor(appointment.status),
                          textTransform: 'capitalize',
                          fontWeight: 'bold'
                        }}
                      >
                        {appointment.status}
                      </Typography>
                    </Box>
                  </Box>
                ))}
              </Box>
            ) : (
              <Typography color="textSecondary">
                No recent appointments found.
              </Typography>
            )}
          </Paper>
        </Grid>

        <Grid sx={{ gridColumn: 'span 4' }}>
          <Paper elevation={2} sx={{ p: 3 }}>
            <Typography variant="h6" gutterBottom>
              Quick Actions
            </Typography>
            <Typography variant="body2" color="textSecondary" paragraph>
              • Schedule new appointment
            </Typography>
            <Typography variant="body2" color="textSecondary" paragraph>
              • View upcoming appointments
            </Typography>
            <Typography variant="body2" color="textSecondary" paragraph>
              • Update personal information
            </Typography>
            <Typography variant="body2" color="textSecondary" paragraph>
              • Request prescription refill
            </Typography>
            <Typography variant="body2" color="textSecondary">
              • Contact support
            </Typography>
          </Paper>
        </Grid>
      </Grid>
    </Box>
  );
} 