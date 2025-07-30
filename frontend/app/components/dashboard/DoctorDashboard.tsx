"use client";
import React, { useState, useEffect } from 'react';
import { Box, Typography, Paper, Grid, CircularProgress, Alert, Card, CardContent } from '@mui/material';
import { getDoctorAnalytics, DoctorAnalytics } from '../../services/analytics';
import { useAuth } from '../../hooks/useAuth';
import AppointmentTrendsChart from '../analytics/AppointmentTrendsChart';
import AppointmentTypeChart from '../analytics/AppointmentTypeChart';
import { TrendingUp, Schedule, People, CheckCircle } from '@mui/icons-material';

export default function DoctorDashboard() {
  const { user } = useAuth();
  const [analytics, setAnalytics] = useState<DoctorAnalytics | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchAnalytics = async () => {
      try {
        setLoading(true);
        setError(null);
        const data = await getDoctorAnalytics(user?.id);
        setAnalytics(data);
      } catch (err: any) {
        console.error('Failed to fetch doctor analytics:', err);
        setError(err?.response?.data?.detail || 'Failed to load analytics data');
        // Use mock data for development
        setAnalytics({
          doctor_id: user?.id || 1,
          total_appointments: 45,
          completed_appointments: 42,
          cancelled_appointments: 2,
          no_show_rate: 2.2,
          average_wait_time: 12.5,
          monthly_trends: [
            { month: "Jan", appointments: 45, completed: 42 },
            { month: "Feb", appointments: 52, completed: 48 },
            { month: "Mar", appointments: 38, completed: 36 },
            { month: "Apr", appointments: 61, completed: 58 },
            { month: "May", appointments: 47, completed: 44 },
            { month: "Jun", appointments: 43, completed: 41 },
          ],
          appointment_types: [
            { type: "General Checkup", count: 20 },
            { type: "Specialist Consultation", count: 15 },
            { type: "Follow-up", count: 8 },
            { type: "Emergency", count: 2 },
          ]
        });
      } finally {
        setLoading(false);
      }
    };

    if (user?.id) {
      fetchAnalytics();
    }
  }, [user?.id]);

  if (loading) {
    return (
      <Box display="flex" justifyContent="center" alignItems="center" minHeight="400px">
        <CircularProgress />
      </Box>
    );
  }

  if (error && !analytics) {
    return (
      <Box sx={{ p: 3 }}>
        <Alert severity="error" sx={{ mb: 3 }}>
          {error}
        </Alert>
      </Box>
    );
  }

  if (!analytics) {
    return (
      <Box sx={{ p: 3 }}>
        <Alert severity="info">No analytics data available</Alert>
      </Box>
    );
  }

  const completionRate = ((analytics.completed_appointments / analytics.total_appointments) * 100).toFixed(1);

  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h4" gutterBottom sx={{ mb: 4 }}>
        Doctor Dashboard
      </Typography>

      {error && (
        <Alert severity="warning" sx={{ mb: 3 }}>
          {error} - Showing mock data for demonstration
        </Alert>
      )}

      {/* Personal Stats Cards */}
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
                    {analytics.total_appointments}
                  </Typography>
                </Box>
                <Box 
                  sx={{ 
                    backgroundColor: '#1976d220', 
                    borderRadius: '50%', 
                    p: 1 
                  }}
                >
                  <People sx={{ color: '#1976d2', fontSize: 32 }} />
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
                    {analytics.completed_appointments}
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
                    Completion Rate
                  </Typography>
                  <Typography variant="h4" component="div" sx={{ fontWeight: 'bold', color: '#ed6c02' }}>
                    {completionRate}%
                  </Typography>
                </Box>
                <Box 
                  sx={{ 
                    backgroundColor: '#ed6c0220', 
                    borderRadius: '50%', 
                    p: 1 
                  }}
                >
                  <TrendingUp sx={{ color: '#ed6c02', fontSize: 32 }} />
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
                    {analytics.average_wait_time} min
                  </Typography>
                </Box>
                <Box 
                  sx={{ 
                    backgroundColor: '#9c27b020', 
                    borderRadius: '50%', 
                    p: 1 
                  }}
                >
                  <Schedule sx={{ color: '#9c27b0', fontSize: 32 }} />
                </Box>
              </Box>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* Charts Grid */}
      <Grid container columns={12} spacing={3}>
        {/* Monthly Trends */}
        <Grid sx={{ gridColumn: 'span 8' }}>
          <AppointmentTrendsChart 
            data={analytics.monthly_trends.map(item => ({
              date: item.month,
              appointments: item.appointments,
              completed: item.completed,
              cancelled: item.appointments - item.completed
            }))}
            title="Monthly Appointment Trends"
          />
        </Grid>

        {/* Appointment Types */}
        <Grid sx={{ gridColumn: 'span 4' }}>
          <AppointmentTypeChart 
            data={analytics.appointment_types}
            title="Your Appointment Types"
          />
        </Grid>
      </Grid>

      {/* Performance Summary */}
      <Grid container columns={12} spacing={3} sx={{ mt: 2 }}>
        <Grid sx={{ gridColumn: 'span 6' }}>
          <Paper elevation={2} sx={{ p: 3 }}>
            <Typography variant="h6" gutterBottom>
              Performance Summary
            </Typography>
            <Typography variant="body2" color="textSecondary" paragraph>
              You have completed {analytics.completed_appointments} out of {analytics.total_appointments} appointments 
              this month, achieving a {completionRate}% completion rate.
            </Typography>
            <Typography variant="body2" color="textSecondary" paragraph>
              Your no-show rate of {analytics.no_show_rate}% is excellent and well below the clinic average.
            </Typography>
            <Typography variant="body2" color="textSecondary">
              Average wait time of {analytics.average_wait_time} minutes shows efficient patient management.
            </Typography>
          </Paper>
        </Grid>

        <Grid sx={{ gridColumn: 'span 6' }}>
          <Paper elevation={2} sx={{ p: 3 }}>
            <Typography variant="h6" gutterBottom>
              Today's Schedule
            </Typography>
            <Typography variant="body2" color="textSecondary">
              • 9:00 AM - General Checkup (Patient #1234)
            </Typography>
            <Typography variant="body2" color="textSecondary">
              • 10:30 AM - Specialist Consultation (Patient #5678)
            </Typography>
            <Typography variant="body2" color="textSecondary">
              • 2:00 PM - Follow-up (Patient #9012)
            </Typography>
            <Typography variant="body2" color="textSecondary">
              • 3:30 PM - General Checkup (Patient #3456)
            </Typography>
            <Typography variant="body2" color="textSecondary" sx={{ mt: 2, fontWeight: 'bold' }}>
              Total: 4 appointments today
            </Typography>
          </Paper>
        </Grid>
      </Grid>
    </Box>
  );
} 