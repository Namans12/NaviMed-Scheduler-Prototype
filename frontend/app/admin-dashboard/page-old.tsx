"use client"
import React, { useState, useEffect } from "react";
import { Box, Grid, Card, CardContent, Typography, Chip, Button, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Paper, Alert, AlertTitle, CircularProgress } from "@mui/material";
import { useRouter } from "next/navigation";
import axios from "axios";

interface BackendStatusProps {
  isOnline: boolean;
  onStatusChange: (online: boolean) => void;
  onRefresh: () => void;
}

const BackendStatusIndicator: React.FC<BackendStatusProps> = ({ isOnline, onStatusChange, onRefresh }) => {
  const [isChecking, setIsChecking] = useState(false);

  const checkBackendStatus = async () => {
    setIsChecking(true);
    try {
      await axios.get('http://localhost:8000/health', { timeout: 5000 });
      onStatusChange(true);
    } catch (error) {
      onStatusChange(false);
    } finally {
      setIsChecking(false);
    }
  };

  useEffect(() => {
    checkBackendStatus();
    const interval = setInterval(checkBackendStatus, 30000);
    return () => clearInterval(interval);
  }, []);

  return (
    <Card sx={{ mb: 2 }}>
      <CardContent>
        <Box display="flex" alignItems="center" justifyContent="space-between">
          <Box display="flex" alignItems="center" gap={2}>
            <Box
              sx={{
                width: 12,
                height: 12,
                borderRadius: '50%',
                backgroundColor: isOnline ? 'green' : 'red',
              }}
            />
            <Typography variant="h6">
              Backend Server: 
              <Chip 
                label={isOnline ? 'Online' : 'Offline'} 
                color={isOnline ? 'success' : 'error'} 
                size="small" 
                sx={{ ml: 1 }}
              />
            </Typography>
          </Box>
          <Button 
            onClick={onRefresh} 
            disabled={isChecking || !isOnline}
            variant="outlined"
            size="small"
          >
            {isChecking ? <CircularProgress size={16} /> : 'Refresh'}
          </Button>
        </Box>
        
        {!isOnline && (
          <Alert severity="warning" sx={{ mt: 2 }}>
            <AlertTitle>Backend Server Not Available</AlertTitle>
            <Typography variant="body2">
              To start the backend server:
            </Typography>
            <ol style={{ margin: '8px 0', paddingLeft: '20px' }}>
              <li>Open Command Prompt as Administrator</li>
              <li>Navigate to: <code>C:\Users\naman\Desktop\Capstone</code></li>
              <li>Run: <code>start_backend.bat</code></li>
              <li>Wait for "Application startup complete" message</li>
              <li>Refresh this page</li>
            </ol>
            <Typography variant="body2" sx={{ mt: 1 }}>
              Alternative: Run <code>cd backend && python -m uvicorn main:app --reload</code>
            </Typography>
          </Alert>
        )}
      </CardContent>
    </Card>
  );
};

export default function AdminDashboardPage() {
  const [user, setUser] = useState<any>(null);
  const [systemStats, setSystemStats] = useState<any>(null);
  const [allPatients, setAllPatients] = useState<any[]>([]);
  const [allDoctors, setAllDoctors] = useState<any[]>([]);
  const [queueData, setQueueData] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [isBackendOnline, setIsBackendOnline] = useState(false);
  const [lastRefresh, setLastRefresh] = useState<Date | null>(null);
  const router = useRouter();

  const fetchAdminData = async () => {
    if (!isBackendOnline) {
      setLoading(false);
      return;
    }

    try {
      setLoading(true);
      const token = localStorage.getItem('token');
      const headers = token ? { Authorization: `Bearer ${token}` } : {};

      // Fetch queue status (includes patient data)
      const queueResponse = await axios.get("http://localhost:8000/queue/status", {
        timeout: 10000
      });
      const queueData = queueResponse.data;
      setQueueData(queueData);

      // Fetch all doctors
      try {
        const doctorsResponse = await axios.get("http://localhost:8000/doctors");
        setAllDoctors(doctorsResponse.data);
      } catch (error) {
        console.error("Error fetching doctors:", error);
        setAllDoctors([]);
      }

      // Fetch all patients (try with auth first, then without)
      try {
        const patientsResponse = await axios.get("http://localhost:8000/patients", { headers });
        setAllPatients(patientsResponse.data);
      } catch (error) {
        // If queue data has patient info, use that
        if (queueData.patient_queue && queueData.patient_queue.length > 0) {
          setAllPatients(queueData.patient_queue);
        } else {
          console.error("Error fetching patients:", error);
          setAllPatients([]);
        }
      }

      setLastRefresh(new Date());
    } catch (error) {
      console.error("Error fetching admin data:", error);
      setQueueData({
        error: "Failed to fetch data",
        patient_queue: [],
        queue_summary: { total_patients: 0, waiting_patients: 0, scheduled_patients: 0 },
        scheduling_metrics: { average_wait_time: "N/A", ai_optimization_active: false }
      });
    } finally {
      setLoading(false);
    }
  };

  const handleBackendStatusChange = (online: boolean) => {
    setIsBackendOnline(online);
    if (online && !queueData) {
      fetchAdminData();
    }
  };

  const handleRefresh = () => {
    if (isBackendOnline) {
      fetchAdminData();
    }
  };

  useEffect(() => {
    // Check authentication
    const token = localStorage.getItem('token');
    const userData = localStorage.getItem('user');
    
    if (!token || !userData) {
      router.push('/auth/login');
      return;
    }

    try {
      const parsedUser = JSON.parse(userData);
      if (parsedUser.role !== 'admin') {
        router.push('/auth/login');
        return;
      }
      setUser(parsedUser);
    } catch (error) {
      router.push('/auth/login');
      return;
    }
  }, []);

  useEffect(() => {
    if (isBackendOnline) {
      fetchAdminData();
      // Set up auto-refresh every 30 seconds when backend is online
      const interval = setInterval(fetchAdminData, 30000);
      return () => clearInterval(interval);
    }
  }, [isBackendOnline]);
      }

      // Fetch system health
      try {
        const healthResponse = await axios.get("http://localhost:8000/health");
        setSystemStats(healthResponse.data);
      } catch (error) {
        setSystemStats({ status: "unknown", message: "Cannot connect to server" });
      }

    } catch (error) {
      console.error("Error fetching admin data:", error);
      // Set fallback data
      setQueueData({
        error: "Failed to fetch data",
        patient_queue: [],
        queue_summary: { total_patients: 0, waiting_patients: 0, scheduled_patients: 0 },
        scheduling_metrics: { average_wait_time: "N/A", ai_optimization_active: false }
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

  const getStatusColor = (status: string) => {
    switch (status?.toLowerCase()) {
      case 'scheduled': return 'success';
      case 'waiting': return 'warning';
      case 'completed': return 'default';
      case 'cancelled': return 'error';
      default: return 'default';
    }
  };

  const getRiskColor = (riskLevel: string) => {
    switch (riskLevel?.toLowerCase()) {
      case 'high': return 'error';
      case 'medium': return 'warning';
      case 'low': return 'success';
      default: return 'default';
    }
  };

  if (loading) {
    return (
      <Box display="flex" justifyContent="center" alignItems="center" minHeight="100vh">
        <Typography variant="h6">Loading Admin Dashboard...</Typography>
      </Box>
    );
  }

  return (
    <Box p={3} bgcolor="#f5f5f5" minHeight="100vh">
      {/* Header */}
      <Box display="flex" justifyContent="between" alignItems="center" mb={3}>
        <Box>
          <Typography variant="h4" fontWeight="bold" color="primary">
            🏥 NaviMed Admin Dashboard
          </Typography>
          <Typography variant="subtitle1" color="text.secondary">
            Welcome back, {user?.email} | System Administrator
          </Typography>
        </Box>
        <Button variant="outlined" color="error" onClick={handleLogout}>
          Logout
        </Button>
      </Box>

      {/* System Health Alert */}
      {systemStats && (
        <Alert severity={systemStats.status === 'healthy' ? 'success' : 'warning'} sx={{ mb: 3 }}>
          <AlertTitle>System Status: {systemStats.status?.toUpperCase()}</AlertTitle>
          Database: {systemStats.database} | Server: {systemStats.server_time}
        </Alert>
      )}

      {/* Stats Cards */}
      <Grid container spacing={3} mb={3}>
        <Grid item xs={12} md={3}>
          <Card>
            <CardContent>
              <Typography variant="h6" color="primary">👥 Total Patients</Typography>
              <Typography variant="h3" fontWeight="bold">
                {allPatients?.length || 0}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Active in system
              </Typography>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} md={3}>
          <Card>
            <CardContent>
              <Typography variant="h6" color="primary">👩‍⚕️ Total Doctors</Typography>
              <Typography variant="h3" fontWeight="bold">
                {allDoctors?.length || 0}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Available staff
              </Typography>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} md={3}>
          <Card>
            <CardContent>
              <Typography variant="h6" color="primary">📋 Queue Status</Typography>
              <Typography variant="h3" fontWeight="bold">
                {queueData?.queue_summary?.waiting_patients || 0}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Patients waiting
              </Typography>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} md={3}>
          <Card>
            <CardContent>
              <Typography variant="h6" color="primary">⚡ System Load</Typography>
              <Typography variant="h3" fontWeight="bold">
                {queueData?.queue_summary?.total_appointments_today || 0}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Appointments today
              </Typography>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      <Grid container spacing={3}>
        {/* Doctor Workload Overview */}
        <Grid item xs={12} md={6}>
          <Card>
            <CardContent>
              <Typography variant="h6" mb={2} color="primary">
                👩‍⚕️ Doctor Workload Overview
              </Typography>
              
              {allDoctors?.length > 0 ? (
                <TableContainer component={Paper} elevation={0}>
                  <Table size="small">
                    <TableHead>
                      <TableRow>
                        <TableCell><strong>Doctor</strong></TableCell>
                        <TableCell><strong>Specialty</strong></TableCell>
                        <TableCell><strong>Load</strong></TableCell>
                        <TableCell><strong>Status</strong></TableCell>
                      </TableRow>
                    </TableHead>
                    <TableBody>
                      {allDoctors.map((doctor: any) => (
                        <TableRow key={doctor.id}>
                          <TableCell>{doctor.name}</TableCell>
                          <TableCell>{doctor.specialty}</TableCell>
                          <TableCell>
                            {doctor.current_load || 0}/{doctor.max_capacity || 10}
                          </TableCell>
                          <TableCell>
                            <Chip 
                              label={doctor.availability_status || 'available'} 
                              color={doctor.availability_status === 'available' ? 'success' : 'warning'}
                              size="small"
                            />
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </TableContainer>
              ) : (
                <Typography color="text.secondary">No doctors found</Typography>
              )}
            </CardContent>
          </Card>
        </Grid>

        {/* AI-Optimized Patient Queue */}
        <Grid item xs={12} md={6}>
          <Card>
            <CardContent>
              <Box display="flex" justifyContent="space-between" alignItems="center" mb={2}>
                <Typography variant="h6" color="primary">
                  🤖 AI-Optimized Patient Queue
                </Typography>
                <Chip 
                  label={queueData?.ai_insights?.algorithm_performance || "RL Active"} 
                  color="success" 
                  size="small"
                  icon={<span>⚡</span>}
                />
              </Box>
              
              {queueData?.patient_queue?.length > 0 ? (
                <TableContainer component={Paper} elevation={0} sx={{ maxHeight: 400, overflow: 'auto' }}>
                  <Table size="small">
                    <TableHead>
                      <TableRow>
                        <TableCell><strong>Queue #</strong></TableCell>
                        <TableCell><strong>Patient</strong></TableCell>
                        <TableCell><strong>Priority Score</strong></TableCell>
                        <TableCell><strong>Wait Time</strong></TableCell>
                        <TableCell><strong>AI Status</strong></TableCell>
                      </TableRow>
                    </TableHead>
                    <TableBody>
                      {queueData.patient_queue.slice(0, 10).map((patient: any) => (
                        <TableRow key={patient.id}>
                          <TableCell>
                            <Box display="flex" alignItems="center">
                              <Typography variant="body2" fontWeight="bold" color="primary">
                                #{patient.queue_position}
                              </Typography>
                              {patient.status === 'emergency' && (
                                <Chip label="🚨" color="error" size="small" sx={{ ml: 1 }} />
                              )}
                            </Box>
                          </TableCell>
                          <TableCell>
                            <Box>
                              <Typography variant="body2" fontWeight="bold">
                                {patient.name}
                              </Typography>
                              <Typography variant="caption" color="text.secondary">
                                {patient.age}y • {patient.conditions || 'No conditions'}
                              </Typography>
                            </Box>
                          </TableCell>
                          <TableCell>
                            <Box display="flex" alignItems="center">
                              <Typography variant="body2" fontWeight="bold" 
                                color={patient.score >= 70 ? 'error.main' : patient.score >= 50 ? 'warning.main' : 'success.main'}>
                                {patient.score}
                              </Typography>
                              <Typography variant="caption" color="text.secondary" sx={{ ml: 1 }}>
                                pts
                              </Typography>
                            </Box>
                          </TableCell>
                          <TableCell>
                            <Typography variant="body2">
                              {patient.estimated_wait_minutes} min
                            </Typography>
                          </TableCell>
                          <TableCell>
                            <Box display="flex" flexDirection="column" gap={0.5}>
                              {patient.rl_optimized && (
                                <Chip label="AI Optimized" color="primary" size="small" />
                              )}
                              <Chip 
                                label={patient.risk_level} 
                                color={getRiskColor(patient.risk_level)}
                                size="small"
                              />
                            </Box>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </TableContainer>
              ) : (
                <Box textAlign="center" py={3}>
                  <Typography color="text.secondary">No patients in queue</Typography>
                  <Typography variant="caption" color="text.secondary">
                    AI queue optimization is ready
                  </Typography>
                </Box>
              )}
              
              {/* Queue insights */}
              {queueData?.ai_insights && (
                <Box mt={2} p={2} bgcolor="primary.50" borderRadius={1}>
                  <Typography variant="caption" color="primary" fontWeight="bold">
                    AI Insights:
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    {queueData.ai_insights.total_optimized_patients} patients AI-optimized • 
                    {queueData.ai_insights.high_priority_count} high priority • 
                    Next update: {queueData.ai_insights.next_update_in}
                  </Typography>
                </Box>
              )}
            </CardContent>
          </Card>
        </Grid>

        {/* Real-time Queue Management Controls */}
        <Grid item xs={12}>
          <Card>
            <CardContent>
              <Box display="flex" justifyContent="space-between" alignItems="center" mb={2}>
                <Typography variant="h6" color="primary">
                  ⚡ Real-time Queue Management
                </Typography>
                <Box display="flex" gap={1}>
                  <Button
                    variant="outlined"
                    size="small"
                    onClick={() => {
                      // Refresh queue data
                      fetchAdminData();
                    }}
                  >
                    🔄 Refresh Queue
                  </Button>
                  <Button
                    variant="contained"
                    size="small"
                    color="warning"
                    onClick={() => {
                      alert('Emergency reorder functionality ready! This would reorder the queue for emergency patients.');
                    }}
                  >
                    🚨 Emergency Reorder
                  </Button>
                </Box>
              </Box>
              
              <Grid container spacing={2}>
                <Grid item xs={12} md={3}>
                  <Box p={2} bgcolor="success.50" borderRadius={1} textAlign="center">
                    <Typography variant="h6" color="success.main">
                      {queueData?.scheduling_metrics?.ai_optimization_active ? '✅ Active' : '❌ Inactive'}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      RL Optimization Status
                    </Typography>
                  </Box>
                </Grid>
                
                <Grid item xs={12} md={3}>
                  <Box p={2} bgcolor="info.50" borderRadius={1} textAlign="center">
                    <Typography variant="h6" color="info.main">
                      {queueData?.scheduling_metrics?.average_wait_time || '15 minutes'}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      Average Wait Time
                    </Typography>
                  </Box>
                </Grid>
                
                <Grid item xs={12} md={3}>
                  <Box p={2} bgcolor="warning.50" borderRadius={1} textAlign="center">
                    <Typography variant="h6" color="warning.main">
                      {queueData?.scheduling_metrics?.queue_algorithm || 'Standard FIFO'}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      Queue Algorithm
                    </Typography>
                  </Box>
                </Grid>
                
                <Grid item xs={12} md={3}>
                  <Box p={2} bgcolor="primary.50" borderRadius={1} textAlign="center">
                    <Typography variant="h6" color="primary.main">
                      {queueData?.ai_insights?.total_optimized_patients || 0}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      AI-Optimized Patients
                    </Typography>
                  </Box>
                </Grid>
              </Grid>
            </CardContent>
          </Card>
        </Grid>

        {/* System Health Metrics */}
        <Grid item xs={12}>
          <Card>
            <CardContent>
              <Typography variant="h6" mb={2} color="primary">
                📊 System Health & Analytics
              </Typography>
              
              <Grid container spacing={2}>
                <Grid item xs={12} md={3}>
                  <Box textAlign="center" p={2}>
                    <Typography variant="h4" color="success.main">
                      {queueData?.scheduling_metrics?.appointment_completion_rate || '94%'}
                    </Typography>
                    <Typography variant="body2">Appointment Completion</Typography>
                  </Box>
                </Grid>
                
                <Grid item xs={12} md={3}>
                  <Box textAlign="center" p={2}>
                    <Typography variant="h4" color="warning.main">
                      {queueData?.scheduling_metrics?.average_wait_time || '15min'}
                    </Typography>
                    <Typography variant="body2">Average Wait Time</Typography>
                  </Box>
                </Grid>
                
                <Grid item xs={12} md={3}>
                  <Box textAlign="center" p={2}>
                    <Typography variant="h4" color="error.main">
                      {queueData?.scheduling_metrics?.no_show_rate || '12.5%'}
                    </Typography>
                    <Typography variant="body2">No-Show Rate</Typography>
                  </Box>
                </Grid>
                
                <Grid item xs={12} md={3}>
                  <Box textAlign="center" p={2}>
                    <Typography variant="h4" color="primary.main">
                      {queueData?.scheduling_metrics?.emergency_response_time || '<5min'}
                    </Typography>
                    <Typography variant="body2">Emergency Response</Typography>
                  </Box>
                </Grid>
              </Grid>
              
              {/* AI Status Footer */}
              <Box mt={2} p={2} bgcolor={queueData?.demo_mode ? 'warning.50' : 'success.50'} borderRadius={1}>
                <Box display="flex" justifyContent="space-between" alignItems="center">
                  <Box display="flex" alignItems="center" gap={1}>
                    <Typography variant="body2" color="text.secondary">
                      System Status:
                    </Typography>
                    <Chip 
                      label={queueData?.demo_mode ? 'Demo Mode' : 'Production'} 
                      color={queueData?.demo_mode ? 'warning' : 'success'}
                      size="small"
                    />
                  </Box>
                  <Typography variant="caption" color="text.secondary">
                    Last Updated: {queueData?.timestamp ? new Date(queueData.timestamp).toLocaleTimeString() : 'Unknown'}
                  </Typography>
                </Box>
              </Box>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Box>
  );
}
