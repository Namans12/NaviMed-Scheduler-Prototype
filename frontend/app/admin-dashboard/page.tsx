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
  const [allPatients, setAllPatients] = useState<any[]>([]);
  const [allDoctors, setAllDoctors] = useState<any[]>([]);
  const [queueData, setQueueData] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [isBackendOnline, setIsBackendOnline] = useState(false);
  const [lastRefresh, setLastRefresh] = useState<Date | null>(null);
  const [notification, setNotification] = useState<{type: 'success' | 'error' | 'info', message: string} | null>(null);
  const router = useRouter();

  const fetchAdminData = async () => {
    if (!isBackendOnline) {
      setLoading(false);
      return;
    }

    try {
      setLoading(true);
      
      // Check if we have a token, if not try to auto-login as admin
      let token = localStorage.getItem('token');
      if (!token) {
        try {
          const formData = new FormData();
          formData.append('email', 'admin@navimed.com');
          formData.append('password', 'admin123');
          
          const loginResponse = await axios.post('http://localhost:8000/auth/login', formData, {
            headers: {
              'Content-Type': 'multipart/form-data',
            },
          });
          
          if (loginResponse.data.access_token) {
            token = loginResponse.data.access_token;
            localStorage.setItem('token', token!);
            console.log('Auto-logged in as admin');
          }
        } catch (loginError) {
          console.warn('Auto-login failed, proceeding without auth:', loginError);
        }
      }
      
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

  const emergency_reorder = async () => {
    try {
      const token = localStorage.getItem('token');
      const headers = token ? { Authorization: `Bearer ${token}` } : {};
      
      const response = await axios.post("http://localhost:8000/queue/reorder_rl", {}, { headers });
      
      // Show success notification
      if (response.data.reordered) {
        setNotification({
          type: 'success',
          message: `✅ ${response.data.message}. Queue optimized with ${response.data.new_queue_size} patients.`
        });
      } else {
        setNotification({
          type: 'info',
          message: `ℹ️ ${response.data.message}`
        });
      }
      
      // Clear notification after 5 seconds
      setTimeout(() => setNotification(null), 5000);
      
      fetchAdminData(); // Refresh data after reordering
    } catch (error) {
      console.error("Error triggering RL queue reorder:", error);
      setNotification({
        type: 'error',
        message: '❌ Failed to reorder queue. Please check backend connection.'
      });
      setTimeout(() => setNotification(null), 5000);
    }
  };

  if (!user) {
    return (
      <Box display="flex" justifyContent="center" alignItems="center" minHeight="100vh">
        <CircularProgress />
      </Box>
    );
  }

  return (
    <Box sx={{ flexGrow: 1, p: 3 }}>
      {/* Header */}
      <Box sx={{ mb: 3 }}>
        <Typography variant="h4" component="h1" gutterBottom>
          NaviMed Admin Dashboard
        </Typography>
        <Typography variant="h6" color="textSecondary">
          AI-Powered Healthcare Queue Management
        </Typography>
        <Typography variant="body2" color="textSecondary">
          Welcome back, {user?.email} | System Administrator
        </Typography>
        {lastRefresh && (
          <Typography variant="body2" color="textSecondary">
            Last updated: {lastRefresh.toLocaleTimeString()}
          </Typography>
        )}
      </Box>

      {/* Backend Status */}
      <BackendStatusIndicator 
        isOnline={isBackendOnline}
        onStatusChange={handleBackendStatusChange}
        onRefresh={handleRefresh}
      />

      {/* Notification Display */}
      {notification && (
        <Alert 
          severity={notification.type} 
          sx={{ mb: 2 }}
          onClose={() => setNotification(null)}
        >
          {notification.message}
        </Alert>
      )}

      {loading && isBackendOnline ? (
        <Box display="flex" justifyContent="center" alignItems="center" minHeight="300px">
          <CircularProgress size={60} />
        </Box>
      ) : (
        <Grid container spacing={3}>
          {/* Summary Cards */}
          <Grid item xs={12} md={3}>
            <Card>
              <CardContent>
                <Typography color="textSecondary" gutterBottom>
                  Total Patients
                </Typography>
                <Typography variant="h4">
                  {queueData?.queue_summary?.total_patients || allPatients.length}
                </Typography>
              </CardContent>
            </Card>
          </Grid>

          <Grid item xs={12} md={3}>
            <Card>
              <CardContent>
                <Typography color="textSecondary" gutterBottom>
                  Waiting Patients
                </Typography>
                <Typography variant="h4">
                  {queueData?.queue_summary?.waiting_patients || 0}
                </Typography>
              </CardContent>
            </Card>
          </Grid>

          <Grid item xs={12} md={3}>
            <Card>
              <CardContent>
                <Typography color="textSecondary" gutterBottom>
                  Scheduled Today
                </Typography>
                <Typography variant="h4">
                  {queueData?.queue_summary?.scheduled_patients || 0}
                </Typography>
              </CardContent>
            </Card>
          </Grid>

          <Grid item xs={12} md={3}>
            <Card>
              <CardContent>
                <Typography color="textSecondary" gutterBottom>
                  Emergency Cases
                </Typography>
                <Typography variant="h4" color="error">
                  {queueData?.queue_summary?.emergency_cases || 0}
                </Typography>
              </CardContent>
            </Card>
          </Grid>

          {/* AI Queue Management */}
          <Grid item xs={12}>
            <Card>
              <CardContent>
                <Box display="flex" justifyContent="space-between" alignItems="center" mb={2}>
                  <Typography variant="h6">
                    AI-Optimized Patient Queue
                  </Typography>
                  <Box>
                    <Chip 
                      label={queueData?.scheduling_metrics?.ai_optimization_active ? "AI Active" : "Manual Mode"} 
                      color={queueData?.scheduling_metrics?.ai_optimization_active ? "success" : "warning"}
                      sx={{ mr: 1 }}
                    />
                    <Button 
                      variant="contained" 
                      color="error" 
                      size="small"
                      onClick={emergency_reorder}
                      disabled={!isBackendOnline}
                    >
                      🤖 RL Reorder Queue
                    </Button>
                  </Box>
                </Box>

                {queueData?.patient_queue && queueData.patient_queue.length > 0 ? (
                  <TableContainer component={Paper}>
                    <Table size="small">
                      <TableHead>
                        <TableRow>
                          <TableCell>Position</TableCell>
                          <TableCell>Patient Name</TableCell>
                          <TableCell>Age</TableCell>
                          <TableCell>Conditions</TableCell>
                          <TableCell>Risk Level</TableCell>
                          <TableCell>AI Score</TableCell>
                          <TableCell>Est. Wait</TableCell>
                          <TableCell>Status</TableCell>
                          <TableCell>Optimized</TableCell>
                        </TableRow>
                      </TableHead>
                      <TableBody>
                        {queueData.patient_queue.slice(0, 10).map((patient: any) => (
                          <TableRow key={patient.id}>
                            <TableCell>{patient.queue_position}</TableCell>
                            <TableCell>{patient.name}</TableCell>
                            <TableCell>{patient.age}</TableCell>
                            <TableCell>{patient.conditions}</TableCell>
                            <TableCell>
                              <Chip 
                                label={patient.risk_level} 
                                color={
                                  patient.risk_level === 'high' ? 'error' : 
                                  patient.risk_level === 'medium' ? 'warning' : 'success'
                                }
                                size="small"
                              />
                            </TableCell>
                            <TableCell>{patient.score?.toFixed(1)}</TableCell>
                            <TableCell>{patient.estimated_wait_minutes} min</TableCell>
                            <TableCell>
                              <Chip 
                                label={patient.status} 
                                color={patient.status === 'emergency' ? 'error' : 'primary'}
                                size="small"
                              />
                            </TableCell>
                            <TableCell>
                              {patient.rl_optimized ? 
                                <Chip label="Yes" color="success" size="small" /> : 
                                <Chip label="No" color="default" size="small" />
                              }
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </TableContainer>
                ) : (
                  <Alert severity="info">
                    <AlertTitle>No Patients in Queue</AlertTitle>
                    {isBackendOnline ? 
                      "The queue is currently empty. New patients will appear here when they are added." :
                      "Backend server is offline. Please start the server to see patient data."
                    }
                  </Alert>
                )}
              </CardContent>
            </Card>
          </Grid>

          {/* Doctor Availability */}
          <Grid item xs={12} md={6}>
            <Card>
              <CardContent>
                <Typography variant="h6" gutterBottom>
                  Doctor Availability
                </Typography>
                {allDoctors?.length > 0 ? (
                  <TableContainer>
                    <Table size="small">
                      <TableHead>
                        <TableRow>
                          <TableCell>Doctor</TableCell>
                          <TableCell>Specialty</TableCell>
                          <TableCell>Status</TableCell>
                          <TableCell>Rating</TableCell>
                        </TableRow>
                      </TableHead>
                      <TableBody>
                        {allDoctors.map((doctor: any) => (
                          <TableRow key={doctor.id}>
                            <TableCell>{doctor.name}</TableCell>
                            <TableCell>{doctor.specialty}</TableCell>
                            <TableCell>
                              <Chip 
                                label={doctor.availability_status || "Available"} 
                                color="success"
                                size="small"
                              />
                            </TableCell>
                            <TableCell>{doctor.rating || "N/A"}</TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </TableContainer>
                ) : (
                  <Alert severity="info">
                    No doctor data available. 
                    {!isBackendOnline && " Please start the backend server."}
                  </Alert>
                )}
              </CardContent>
            </Card>
          </Grid>

          {/* System Metrics */}
          <Grid item xs={12} md={6}>
            <Card>
              <CardContent>
                <Typography variant="h6" gutterBottom>
                  System Performance
                </Typography>
                <Box sx={{ mt: 2 }}>
                  <Typography variant="body2" gutterBottom>
                    Average Wait Time: {queueData?.scheduling_metrics?.average_wait_time || "N/A"}
                  </Typography>
                  <Typography variant="body2" gutterBottom>
                    Completion Rate: {queueData?.scheduling_metrics?.appointment_completion_rate || "N/A"}
                  </Typography>
                  <Typography variant="body2" gutterBottom>
                    No-Show Rate: {queueData?.scheduling_metrics?.no_show_rate || "N/A"}
                  </Typography>
                  <Typography variant="body2" gutterBottom>
                    Emergency Response: {queueData?.scheduling_metrics?.emergency_response_time || "N/A"}
                  </Typography>
                  <Typography variant="body2" gutterBottom>
                    Queue Algorithm: {queueData?.scheduling_metrics?.queue_algorithm || "Standard"}
                  </Typography>
                </Box>
              </CardContent>
            </Card>
          </Grid>

          {/* All Patients */}
          <Grid item xs={12}>
            <Card>
              <CardContent>
                <Typography variant="h6" gutterBottom>
                  All Patients ({allPatients.length})
                </Typography>
                {allPatients.length > 0 ? (
                  <TableContainer component={Paper} sx={{ maxHeight: 400 }}>
                    <Table stickyHeader size="small">
                      <TableHead>
                        <TableRow>
                          <TableCell>ID</TableCell>
                          <TableCell>Name</TableCell>
                          <TableCell>Email</TableCell>
                          <TableCell>Phone</TableCell>
                          <TableCell>Risk Level</TableCell>
                          <TableCell>Status</TableCell>
                        </TableRow>
                      </TableHead>
                      <TableBody>
                        {allPatients.slice(0, 20).map((patient: any) => (
                          <TableRow key={patient.id}>
                            <TableCell>{patient.id}</TableCell>
                            <TableCell>{patient.name}</TableCell>
                            <TableCell>{patient.email}</TableCell>
                            <TableCell>{patient.phone}</TableCell>
                            <TableCell>
                              <Chip 
                                label={patient.risk_level || "Low"} 
                                color={
                                  patient.risk_level === 'high' ? 'error' : 
                                  patient.risk_level === 'medium' ? 'warning' : 'success'
                                }
                                size="small"
                              />
                            </TableCell>
                            <TableCell>
                              <Chip 
                                label={patient.status || "Active"} 
                                color="primary"
                                size="small"
                              />
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </TableContainer>
                ) : (
                  <Alert severity="info">
                    <AlertTitle>No Patient Data</AlertTitle>
                    {isBackendOnline ? 
                      "No patients have been added to the system yet." :
                      "Backend server is offline. Please start the server to see patient data."
                    }
                  </Alert>
                )}
              </CardContent>
            </Card>
          </Grid>
        </Grid>
      )}
    </Box>
  );
}
