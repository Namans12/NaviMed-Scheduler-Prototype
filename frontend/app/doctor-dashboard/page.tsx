"use client"
import React, { useState, useEffect } from "react";
import { Box, Grid, Card, CardContent, Typography, Chip, Button, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Paper, Avatar } from "@mui/material";
import { useRouter } from "next/navigation";
import axios from "axios";

export default function DoctorDashboardPage() {
  const [user, setUser] = useState<any>(null);
  const [doctorInfo, setDoctorInfo] = useState<any>(null);
  const [myPatients, setMyPatients] = useState<any[]>([]);
  const [stats, setStats] = useState<any>(null);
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
    fetchDoctorData();

    // Set up auto-refresh every 10 seconds
    const interval = setInterval(fetchDoctorData, 10000);
    return () => clearInterval(interval);
  }, []);

  const fetchDoctorData = async () => {
    try {
      const token = localStorage.getItem('token');
      const headers = { Authorization: `Bearer ${token}` };

      // Fetch queue status to get all patients
      const queueResponse = await axios.get("http://localhost:8000/queue/status");
      const queueData = queueResponse.data;

      // Fetch doctors to find current doctor's info
      const doctorsResponse = await axios.get("http://localhost:8000/doctors");
      const doctors = doctorsResponse.data;

      // Find current doctor (this would ideally be done with proper user-doctor mapping)
      const currentDoctor = doctors.find((d: any) => d.email === user?.email) || doctors[0];
      setDoctorInfo(currentDoctor);

      // Filter patients for this doctor
      const doctorPatients = queueData.patient_queue?.filter((patient: any) => 
        patient.appointments?.some((apt: any) => apt.doctor_name === currentDoctor?.name)
      ) || [];

      setMyPatients(doctorPatients);

      // Calculate stats
      const completedCases = doctorPatients.filter((p: any) => p.status === 'completed').length;
      const emergencyCases = doctorPatients.filter((p: any) => 
        p.appointments?.some((apt: any) => apt.priority === 'urgent')
      ).length;
      const totalPatients = doctorPatients.length;
      const remainingPatients = doctorPatients.filter((p: any) => p.status === 'scheduled' || p.status === 'waiting').length;

      setStats({
        completedCases,
        emergencyCases,
        totalPatients,
        remainingPatients,
        currentLoad: currentDoctor?.current_load || 0,
        maxCapacity: currentDoctor?.max_capacity || 8
      });

    } catch (error) {
      console.error("Failed to fetch doctor data:", error);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    router.push('/admin-login');
  };

  if (!user) {
    return <Box>Loading...</Box>;
  }

  return (
    <Box sx={{ p: 3 }}>
      {/* Header */}
      <Box display="flex" justifyContent="space-between" alignItems="center" mb={3}>
        <Typography variant="h4" color="primary">
          Doctor Dashboard
        </Typography>
        <Box display="flex" alignItems="center" gap={2}>
          <Typography variant="body1">
            Welcome, Dr. {user.name}
          </Typography>
          <Button variant="outlined" onClick={handleLogout}>
            Logout
          </Button>
        </Box>
      </Box>

      {/* Doctor Info Card */}
      {doctorInfo && (
        <Card sx={{ mb: 3 }}>
          <CardContent>
            <Box display="flex" alignItems="center" gap={3}>
              <Avatar sx={{ width: 80, height: 80, bgcolor: 'primary.main', fontSize: '2rem' }}>
                {doctorInfo.name?.charAt(0)}
              </Avatar>
              <Box>
                <Typography variant="h5">{doctorInfo.name}</Typography>
                <Typography variant="subtitle1" color="text.secondary">
                  {doctorInfo.specialty} • {doctorInfo.department}
                </Typography>
                <Typography variant="body2">
                  Rating: ⭐ {doctorInfo.rating || 4.5}/5.0 | Experience: {doctorInfo.experience_years || 10} years
                </Typography>
                <Chip 
                  label={doctorInfo.availability_status || "available"} 
                  color={doctorInfo.availability_status === "available" ? "success" : "warning"} 
                  sx={{ mt: 1 }}
                />
              </Box>
            </Box>
          </CardContent>
        </Card>
      )}

      {/* Stats Cards */}
      <Grid container spacing={3} mb={4}>
        <Grid item xs={12} md={3}>
          <Card>
            <CardContent>
              <Typography variant="h6" color="success.main">Cases Completed</Typography>
              <Typography variant="h3">{stats?.completedCases || 0}</Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} md={3}>
          <Card>
            <CardContent>
              <Typography variant="h6" color="error.main">Emergency Cases</Typography>
              <Typography variant="h3">{stats?.emergencyCases || 0}</Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} md={3}>
          <Card>
            <CardContent>
              <Typography variant="h6" color="primary">Total Patients</Typography>
              <Typography variant="h3">{stats?.totalPatients || 0}</Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} md={3}>
          <Card>
            <CardContent>
              <Typography variant="h6" color="warning.main">Remaining</Typography>
              <Typography variant="h3">{stats?.remainingPatients || 0}</Typography>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* Current Load */}
      <Card sx={{ mb: 3 }}>
        <CardContent>
          <Typography variant="h6" mb={2}>Current Workload</Typography>
          <Box display="flex" alignItems="center" gap={2}>
            <Typography variant="body1">
              Patient Load: {stats?.currentLoad || 0} / {stats?.maxCapacity || 8}
            </Typography>
            <Box 
              sx={{ 
                width: 200, 
                height: 10, 
                bgcolor: 'grey.300', 
                borderRadius: 5,
                overflow: 'hidden'
              }}
            >
              <Box 
                sx={{ 
                  width: `${((stats?.currentLoad || 0) / (stats?.maxCapacity || 8)) * 100}%`, 
                  height: '100%', 
                  bgcolor: stats?.currentLoad >= (stats?.maxCapacity * 0.8) ? 'error.main' : 
                           stats?.currentLoad >= (stats?.maxCapacity * 0.6) ? 'warning.main' : 'success.main'
                }} 
              />
            </Box>
          </Box>
        </CardContent>
      </Card>

      {/* My Patients Queue */}
      <Card>
        <CardContent>
          <Typography variant="h6" mb={2}>My Patient Queue</Typography>
          <TableContainer component={Paper} sx={{ maxHeight: 500 }}>
            <Table stickyHeader>
              <TableHead>
                <TableRow>
                  <TableCell>Patient Name</TableCell>
                  <TableCell>Age</TableCell>
                  <TableCell>Appointment Time</TableCell>
                  <TableCell>Type</TableCell>
                  <TableCell>Priority</TableCell>
                  <TableCell>Status</TableCell>
                  <TableCell>Risk Level</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {myPatients.map((patient: any) => (
                  <TableRow key={patient.id}>
                    <TableCell>
                      <Typography variant="body2" fontWeight="bold">
                        {patient.name}
                      </Typography>
                      <Typography variant="caption" color="text.secondary">
                        ID: {patient.id}
                      </Typography>
                    </TableCell>
                    <TableCell>{patient.age || 'N/A'}</TableCell>
                    <TableCell>
                      {patient.appointments?.[0] ? (
                        <>
                          <Typography variant="body2">
                            {patient.appointments[0].date}
                          </Typography>
                          <Typography variant="caption">
                            {patient.appointments[0].time}
                          </Typography>
                        </>
                      ) : 'Not scheduled'}
                    </TableCell>
                    <TableCell>
                      {patient.appointments?.[0]?.type || 'N/A'}
                    </TableCell>
                    <TableCell>
                      <Chip 
                        size="small" 
                        label={patient.appointments?.[0]?.priority || 'normal'} 
                        color={
                          patient.appointments?.[0]?.priority === 'urgent' ? 'error' : 
                          patient.appointments?.[0]?.priority === 'high' ? 'warning' : 'default'
                        }
                      />
                    </TableCell>
                    <TableCell>
                      <Chip 
                        size="small" 
                        label={patient.status} 
                        color={
                          patient.status === 'completed' ? 'success' :
                          patient.status === 'scheduled' ? 'info' : 'warning'
                        }
                      />
                    </TableCell>
                    <TableCell>
                      <Chip 
                        size="small" 
                        label={patient.risk_level} 
                        color={
                          patient.risk_level === 'high' ? 'error' : 
                          patient.risk_level === 'medium' ? 'warning' : 'success'
                        }
                      />
                    </TableCell>
                  </TableRow>
                ))}
                {myPatients.length === 0 && (
                  <TableRow>
                    <TableCell colSpan={7} align="center">
                      <Typography variant="body2" color="text.secondary">
                        No patients assigned yet
                      </Typography>
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </TableContainer>
        </CardContent>
      </Card>

      {/* Analytics Button */}
      <Box mt={3} textAlign="center">
        <Button 
          variant="contained" 
          size="large" 
          onClick={() => router.push('/doctor-analytics')}
        >
          View My Analytics & Charts
        </Button>
      </Box>
    </Box>
  );
}
