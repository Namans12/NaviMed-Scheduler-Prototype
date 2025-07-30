"use client"
import React, { useState, useEffect } from "react";
import { Box, Card, CardContent, Typography, Chip, Button, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Paper } from "@mui/material";
import { useRouter } from "next/navigation";
import axios from "axios";

export default function DoctorAnalyticsPage() {
  const [user, setUser] = useState<any>(null);
  const [analytics, setAnalytics] = useState<any>(null);
  const [performanceMetrics, setPerformanceMetrics] = useState<any>(null);
  const [patientInsights, setPatientInsights] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    // Check authentication
    const token = localStorage.getItem('token');
    const userData = localStorage.getItem('user');
    
    if (!token || !userData) {
      router.push('/admin-login');
      return;
    }

    const parsedUser = JSON.parse(userData);
    if (parsedUser.role !== 'doctor') {
      router.push('/admin-login');
      return;
    }

    setUser(parsedUser);
    fetchAnalytics();

    // Set up auto-refresh every 30 seconds
    const interval = setInterval(fetchAnalytics, 30000);
    return () => clearInterval(interval);
  }, []);

  const fetchAnalytics = async () => {
    try {
      setLoading(true);
      const token = localStorage.getItem('token');
      const headers = { Authorization: `Bearer ${token}` };

      // Fetch doctor performance analytics
      const [systemResponse, trendsResponse, behaviorResponse] = await Promise.all([
        axios.get("http://localhost:8000/analytics/system-stats", { headers }),
        axios.get("http://localhost:8000/analytics/trends", { headers }),
        axios.get("http://localhost:8000/analytics/patient-behavior", { headers })
      ]);

      setAnalytics(systemResponse.data);
      setPerformanceMetrics(trendsResponse.data);
      setPatientInsights(behaviorResponse.data);

    } catch (error) {
      console.error("Error fetching analytics:", error);
      // Set mock data for demo
      setAnalytics({
        total_appointments: 156,
        completed_appointments: 142,
        cancelled_appointments: 8,
        no_show_appointments: 6,
        completion_rate: 91.0,
        no_show_rate: 3.8
      });
      setPerformanceMetrics({
        daily_appointments: [12, 15, 18, 14, 16, 13, 17],
        weekly_trends: { increasing: true, percentage: 8.5 },
        peak_hours: ["10:00-11:00", "14:00-15:00", "16:00-17:00"]
      });
      setPatientInsights({
        average_age: 42,
        gender_distribution: { male: 45, female: 55 },
        common_conditions: ["Hypertension", "Diabetes", "General Checkup"],
        satisfaction_score: 4.6
      });
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    router.push('/admin-login');
  };

  if (loading) {
    return (
      <Box display="flex" justifyContent="center" alignItems="center" minHeight="100vh">
        <Typography variant="h6">Loading Analytics...</Typography>
      </Box>
    );
  }

  return (
    <Box p={3} bgcolor="#f5f5f5" minHeight="100vh">
      {/* Header */}
      <Box display="flex" justifyContent="space-between" alignItems="center" mb={3}>
        <Box>
          <Typography variant="h4" fontWeight="bold" color="primary">
            📊 Doctor Analytics Dashboard
          </Typography>
          <Typography variant="subtitle1" color="text.secondary">
            Performance insights for {user?.name}
          </Typography>
        </Box>
        <Box>
          <Button variant="outlined" onClick={() => router.push('/doctor-dashboard')} sx={{ mr: 2 }}>
            Back to Dashboard
          </Button>
          <Button variant="outlined" color="error" onClick={handleLogout}>
            Logout
          </Button>
        </Box>
      </Box>

      {/* Performance Summary Cards */}
      <Box display="flex" gap={3} mb={3} flexWrap="wrap">
        <Card sx={{ minWidth: 200, flex: 1 }}>
          <CardContent>
            <Typography variant="h6" color="primary">📈 Total Appointments</Typography>
            <Typography variant="h3" fontWeight="bold">
              {analytics?.total_appointments || 156}
            </Typography>
            <Typography variant="body2" color="text.secondary">
              This month
            </Typography>
          </CardContent>
        </Card>

        <Card sx={{ minWidth: 200, flex: 1 }}>
          <CardContent>
            <Typography variant="h6" color="primary">✅ Completion Rate</Typography>
            <Typography variant="h3" fontWeight="bold" color="success.main">
              {analytics?.completion_rate || 91}%
            </Typography>
            <Typography variant="body2" color="text.secondary">
              {analytics?.completed_appointments || 142} completed
            </Typography>
          </CardContent>
        </Card>

        <Card sx={{ minWidth: 200, flex: 1 }}>
          <CardContent>
            <Typography variant="h6" color="primary">⚠️ No-Show Rate</Typography>
            <Typography variant="h3" fontWeight="bold" color="warning.main">
              {analytics?.no_show_rate || 3.8}%
            </Typography>
            <Typography variant="body2" color="text.secondary">
              {analytics?.no_show_appointments || 6} no-shows
            </Typography>
          </CardContent>
        </Card>

        <Card sx={{ minWidth: 200, flex: 1 }}>
          <CardContent>
            <Typography variant="h6" color="primary">⭐ Patient Satisfaction</Typography>
            <Typography variant="h3" fontWeight="bold" color="primary.main">
              {patientInsights?.satisfaction_score || 4.6}/5
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Based on feedback
            </Typography>
          </CardContent>
        </Card>
      </Box>

      {/* Detailed Analytics */}
      <Box display="flex" gap={3} flexWrap="wrap">
        {/* Performance Trends */}
        <Card sx={{ flex: 1, minWidth: 300 }}>
          <CardContent>
            <Typography variant="h6" mb={2} color="primary">
              📊 Performance Trends
            </Typography>
            
            <Box mb={3}>
              <Typography variant="subtitle2" fontWeight="bold">Weekly Trend</Typography>
              <Box display="flex" alignItems="center" gap={1}>
                <Chip 
                  label={performanceMetrics?.weekly_trends?.increasing ? "↗️ Increasing" : "↘️ Decreasing"}
                  color={performanceMetrics?.weekly_trends?.increasing ? "success" : "warning"}
                  size="small"
                />
                <Typography variant="body2">
                  {performanceMetrics?.weekly_trends?.percentage || 8.5}% change
                </Typography>
              </Box>
            </Box>

            <Box mb={3}>
              <Typography variant="subtitle2" fontWeight="bold">Peak Hours</Typography>
              {performanceMetrics?.peak_hours?.map((hour: string, index: number) => (
                <Chip key={index} label={hour} size="small" sx={{ mr: 1, mt: 1 }} />
              ))}
            </Box>

            <Box>
              <Typography variant="subtitle2" fontWeight="bold">Daily Distribution</Typography>
              <Box display="flex" gap={1} mt={1}>
                {(performanceMetrics?.daily_appointments || [12, 15, 18, 14, 16, 13, 17]).map((count: number, index: number) => (
                  <Box key={index} textAlign="center">
                    <Box 
                      sx={{ 
                        height: `${count * 3}px`, 
                        width: 20, 
                        bgcolor: 'primary.main', 
                        borderRadius: 1 
                      }} 
                    />
                    <Typography variant="caption">{count}</Typography>
                  </Box>
                ))}
              </Box>
            </Box>
          </CardContent>
        </Card>

        {/* Patient Demographics */}
        <Card sx={{ flex: 1, minWidth: 300 }}>
          <CardContent>
            <Typography variant="h6" mb={2} color="primary">
              👥 Patient Demographics
            </Typography>

            <Box mb={3}>
              <Typography variant="subtitle2" fontWeight="bold">Average Age</Typography>
              <Typography variant="h4" color="primary.main">
                {patientInsights?.average_age || 42} years
              </Typography>
            </Box>

            <Box mb={3}>
              <Typography variant="subtitle2" fontWeight="bold">Gender Distribution</Typography>
              <Box display="flex" gap={1} mt={1}>
                <Chip 
                  label={`Male: ${patientInsights?.gender_distribution?.male || 45}%`} 
                  color="primary" 
                  size="small" 
                />
                <Chip 
                  label={`Female: ${patientInsights?.gender_distribution?.female || 55}%`} 
                  color="secondary" 
                  size="small" 
                />
              </Box>
            </Box>

            <Box>
              <Typography variant="subtitle2" fontWeight="bold">Common Conditions</Typography>
              {(patientInsights?.common_conditions || ["Hypertension", "Diabetes", "General Checkup"]).map((condition: string, index: number) => (
                <Chip key={index} label={condition} size="small" sx={{ mr: 1, mt: 1 }} />
              ))}
            </Box>
          </CardContent>
        </Card>
      </Box>

      {/* Action Insights */}
      <Card sx={{ mt: 3 }}>
        <CardContent>
          <Typography variant="h6" mb={2} color="primary">
            💡 Actionable Insights
          </Typography>
          
          <Box display="flex" gap={2} flexWrap="wrap">
            <Box flex={1} minWidth={250}>
              <Typography variant="subtitle2" fontWeight="bold" color="success.main">
                ✅ Strengths
              </Typography>
              <Typography variant="body2" mt={1}>
                • High completion rate ({analytics?.completion_rate || 91}%)
              </Typography>
              <Typography variant="body2">
                • Low no-show rate ({analytics?.no_show_rate || 3.8}%)
              </Typography>
              <Typography variant="body2">
                • Excellent patient satisfaction ({patientInsights?.satisfaction_score || 4.6}/5)
              </Typography>
            </Box>

            <Box flex={1} minWidth={250}>
              <Typography variant="subtitle2" fontWeight="bold" color="warning.main">
                ⚠️ Areas for Improvement
              </Typography>
              <Typography variant="body2" mt={1}>
                • Consider extending hours during peak times
              </Typography>
              <Typography variant="body2">
                • Follow up on no-show patients for rescheduling
              </Typography>
              <Typography variant="body2">
                • Monitor trends for capacity planning
              </Typography>
            </Box>
          </Box>
        </CardContent>
      </Card>
    </Box>
  );
}
