"use client";
import React, { useState, useEffect } from 'react';
import { Box, Typography, Paper, Grid, CircularProgress, Alert } from '@mui/material';
import { getSystemAnalytics, AnalyticsData } from '../../services/analytics';
import StatsCards from '../analytics/StatsCards';
import AppointmentTrendsChart from '../analytics/AppointmentTrendsChart';
import DoctorWorkloadChart from '../analytics/DoctorWorkloadChart';
import AppointmentTypeChart from '../analytics/AppointmentTypeChart';

export default function AdminDashboard() {
  const [analytics, setAnalytics] = useState<AnalyticsData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchAnalytics = async () => {
      try {
        setLoading(true);
        setError(null);
        const data = await getSystemAnalytics();
        setAnalytics(data);
      } catch (err: any) {
        console.error('Failed to fetch analytics:', err);
        setError(err?.response?.data?.detail || 'Failed to load analytics data');
        // Use mock data for development
        setAnalytics({
          total_appointments: 1250,
          completed_appointments: 1180,
          cancelled_appointments: 45,
          no_show_rate: 2.0,
          average_wait_time: 15.5,
          doctor_workload: [
            { doctor_id: 1, doctor_name: "Dr. Smith", appointments_count: 45, completed_count: 42, no_show_count: 2 },
            { doctor_id: 2, doctor_name: "Dr. Johnson", appointments_count: 38, completed_count: 36, no_show_count: 1 },
            { doctor_id: 3, doctor_name: "Dr. Williams", appointments_count: 52, completed_count: 48, no_show_count: 3 },
            { doctor_id: 4, doctor_name: "Dr. Brown", appointments_count: 41, completed_count: 39, no_show_count: 1 },
          ],
          appointment_trends: [
            { date: "2024-01-01", appointments: 45, completed: 42, cancelled: 2 },
            { date: "2024-01-02", appointments: 52, completed: 48, cancelled: 3 },
            { date: "2024-01-03", appointments: 38, completed: 36, cancelled: 1 },
            { date: "2024-01-04", appointments: 61, completed: 58, cancelled: 2 },
            { date: "2024-01-05", appointments: 47, completed: 44, cancelled: 2 },
            { date: "2024-01-06", appointments: 43, completed: 41, cancelled: 1 },
            { date: "2024-01-07", appointments: 55, completed: 52, cancelled: 2 },
          ],
          appointment_types: [
            { type: "General Checkup", count: 450 },
            { type: "Specialist Consultation", count: 320 },
            { type: "Emergency", count: 180 },
            { type: "Follow-up", count: 300 },
          ]
        });
      } finally {
        setLoading(false);
      }
    };

    fetchAnalytics();
  }, []);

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

  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h4" gutterBottom sx={{ mb: 4 }}>
        Admin Dashboard
      </Typography>

      {error && (
        <Alert severity="warning" sx={{ mb: 3 }}>
          {error} - Showing mock data for demonstration
        </Alert>
      )}

      {/* Statistics Cards */}
      <StatsCards
        totalAppointments={analytics.total_appointments}
        completedAppointments={analytics.completed_appointments}
        noShowRate={analytics.no_show_rate}
        averageWaitTime={analytics.average_wait_time}
      />

      {/* Charts Grid */}
      <Grid container columns={12} spacing={3}>
        {/* Appointment Trends */}
        <Grid sx={{ gridColumn: 'span 8' }}>
          <AppointmentTrendsChart 
            data={analytics.appointment_trends}
            title="Appointment Trends (Last 7 Days)"
          />
        </Grid>

        {/* Appointment Types */}
        <Grid sx={{ gridColumn: 'span 4' }}>
          <AppointmentTypeChart 
            data={analytics.appointment_types}
            title="Appointment Types Distribution"
          />
        </Grid>

        {/* Doctor Workload */}
        <Grid sx={{ gridColumn: 'span 12' }}>
          <DoctorWorkloadChart 
            data={analytics.doctor_workload}
            title="Doctor Workload Overview"
          />
        </Grid>
      </Grid>

      {/* Additional Admin Features */}
      <Grid container columns={12} spacing={3} sx={{ mt: 2 }}>
        <Grid sx={{ gridColumn: 'span 6' }}>
          <Paper elevation={2} sx={{ p: 3 }}>
            <Typography variant="h6" gutterBottom>
              Quick Actions
            </Typography>
            <Typography variant="body2" color="textSecondary">
              • View all appointments
            </Typography>
            <Typography variant="body2" color="textSecondary">
              • Manage users and doctors
            </Typography>
            <Typography variant="body2" color="textSecondary">
              • System settings
            </Typography>
            <Typography variant="body2" color="textSecondary">
              • Generate reports
            </Typography>
          </Paper>
        </Grid>

        <Grid sx={{ gridColumn: 'span 6' }}>
          <Paper elevation={2} sx={{ p: 3 }}>
            <Typography variant="h6" gutterBottom>
              System Health
            </Typography>
            <Typography variant="body2" color="textSecondary">
              • Database: Healthy
            </Typography>
            <Typography variant="body2" color="textSecondary">
              • API Services: Running
            </Typography>
            <Typography variant="body2" color="textSecondary">
              • Last Backup: 2 hours ago
            </Typography>
            <Typography variant="body2" color="textSecondary">
              • Active Users: 24
            </Typography>
          </Paper>
        </Grid>
      </Grid>
    </Box>
  );
} 