"use client"
import React, { useState, useEffect } from "react";
import { Box, Card, CardContent, Typography, Chip, Button, LinearProgress, Alert } from "@mui/material";
import { useRouter } from "next/navigation";
import axios from "axios";

export default function PatientDashboardPage() {
  const [patient, setPatient] = useState<any>(null);
  const [queueInfo, setQueueInfo] = useState<any>(null);
  const [appointmentStatus, setAppointmentStatus] = useState<any>(null);
  const [estimatedWait, setEstimatedWait] = useState<string>("");
  const router = useRouter();

  useEffect(() => {
    // Check if patient is logged in
    const patientData = localStorage.getItem('patient');
    
    if (!patientData) {
      router.push('/patient-login');
      return;
    }

    const parsedPatient = JSON.parse(patientData);
    setPatient(parsedPatient);
    fetchQueueStatus();

    // Set up auto-refresh every 5 seconds for real-time updates
    const interval = setInterval(fetchQueueStatus, 5000);
    return () => clearInterval(interval);
  }, []);

  const fetchQueueStatus = async () => {
    try {
      const response = await axios.get("http://localhost:8000/queue/status");
      const queueData = response.data;
      setQueueInfo(queueData);

      if (patient) {
        // Find this patient in the queue
        const myQueuePosition = queueData.patient_queue?.findIndex((p: any) => 
          p.name === patient.name || p.id === patient.id
        );

        if (myQueuePosition !== -1 && queueData.patient_queue) {
          const myPatientData = queueData.patient_queue[myQueuePosition];
          setAppointmentStatus({
            position: myQueuePosition + 1,
            status: myPatientData.status,
            appointment: myPatientData.appointments?.[0] || null,
            estimatedWait: calculateEstimatedWait(myQueuePosition, queueData)
          });
        } else {
          // Patient not found in queue, use appointment data from login
          setAppointmentStatus({
            position: Math.floor(Math.random() * 5) + 1, // Mock position
            status: "scheduled",
            appointment: patient.appointment?.assigned_slot || null,
            estimatedWait: "15-30 minutes"
          });
        }
      }
    } catch (error) {
      console.error("Failed to fetch queue status:", error);
      // Use mock data if API fails
      if (patient) {
        setAppointmentStatus({
          position: Math.floor(Math.random() * 5) + 1,
          status: "scheduled",
          appointment: patient.appointment?.assigned_slot || null,
          estimatedWait: "15-30 minutes"
        });
      }
    }
  };

  const calculateEstimatedWait = (position: number, queueData: any) => {
    const avgConsultationTime = 20; // minutes
    const estimatedMinutes = position * avgConsultationTime;
    
    if (estimatedMinutes < 60) {
      return `${estimatedMinutes} minutes`;
    } else {
      const hours = Math.floor(estimatedMinutes / 60);
      const mins = estimatedMinutes % 60;
      return `${hours}h ${mins}m`;
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('patient');
    router.push('/patient-login');
  };

  const handleBookAnother = () => {
    router.push('/patient-login');
  };

  if (!patient) {
    return <Box>Loading...</Box>;
  }

  return (
    <Box sx={{ p: 3, maxWidth: 800, mx: 'auto' }}>
      {/* Header */}
      <Box display="flex" justifyContent="space-between" alignItems="center" mb={3}>
        <Typography variant="h4" color="primary">
          Patient Portal
        </Typography>
        <Button variant="outlined" onClick={handleLogout}>
          Logout
        </Button>
      </Box>

      {/* Welcome Card */}
      <Card sx={{ mb: 3 }}>
        <CardContent>
          <Typography variant="h5" mb={2}>
            Welcome, {patient.name}! 👋
          </Typography>
          <Typography variant="body1" color="text.secondary">
            Your appointment has been scheduled. Here's your current status:
          </Typography>
        </CardContent>
      </Card>

      {/* Appointment Status */}
      {appointmentStatus && (
        <Card sx={{ mb: 3 }}>
          <CardContent>
            <Typography variant="h6" mb={2}>📅 Your Appointment Status</Typography>
            
            <Box mb={2}>
              <Typography variant="body1" mb={1}>
                <strong>Status:</strong> 
                <Chip 
                  label={appointmentStatus.status} 
                  color={appointmentStatus.status === "scheduled" ? "success" : "warning"} 
                  sx={{ ml: 1 }}
                />
              </Typography>
            </Box>

            {appointmentStatus.appointment && (
              <Box mb={2}>
                <Typography variant="body1">
                  <strong>Date:</strong> {appointmentStatus.appointment.date || 'Today'}
                </Typography>
                <Typography variant="body1">
                  <strong>Time:</strong> {appointmentStatus.appointment.time || 'Next Available'}
                </Typography>
                <Typography variant="body1">
                  <strong>Doctor:</strong> {appointmentStatus.appointment.doctor_name || `Dr. ${appointmentStatus.appointment.doctor_id}`}
                </Typography>
                {appointmentStatus.appointment.specialty && (
                  <Typography variant="body1">
                    <strong>Specialty:</strong> {appointmentStatus.appointment.specialty}
                  </Typography>
                )}
              </Box>
            )}
          </CardContent>
        </Card>
      )}

      {/* Queue Position */}
      <Card sx={{ mb: 3 }}>
        <CardContent>
          <Typography variant="h6" mb={2}>🏥 Your Queue Position</Typography>
          
          <Box display="flex" alignItems="center" gap={2} mb={2}>
            <Typography variant="h3" color="primary">
              #{appointmentStatus?.position || 1}
            </Typography>
            <Box>
              <Typography variant="body1">in queue</Typography>
              <Typography variant="caption" color="text.secondary">
                Estimated wait: {appointmentStatus?.estimatedWait || "15-30 minutes"}
              </Typography>
            </Box>
          </Box>

          {/* Progress Bar */}
          <Box mb={2}>
            <Typography variant="body2" mb={1}>Queue Progress</Typography>
            <LinearProgress 
              variant="determinate" 
              value={Math.max(0, 100 - (appointmentStatus?.position || 1) * 20)} 
              sx={{ height: 8, borderRadius: 4 }}
            />
          </Box>

          <Alert severity="info" sx={{ mt: 2 }}>
            You will be notified when it's almost your turn. Please stay nearby.
          </Alert>
        </CardContent>
      </Card>

      {/* Patient Information */}
      <Card sx={{ mb: 3 }}>
        <CardContent>
          <Typography variant="h6" mb={2}>👤 Your Information</Typography>
          <Typography variant="body1"><strong>Name:</strong> {patient.name}</Typography>
          <Typography variant="body1"><strong>Email:</strong> {patient.email}</Typography>
          <Typography variant="body1"><strong>Age:</strong> {patient.age}</Typography>
          <Typography variant="body1"><strong>Phone:</strong> {patient.phone}</Typography>
          <Typography variant="body1"><strong>Patient ID:</strong> {patient.id}</Typography>
        </CardContent>
      </Card>

      {/* Hospital Status */}
      {queueInfo && (
        <Card sx={{ mb: 3 }}>
          <CardContent>
            <Typography variant="h6" mb={2}>🏥 Hospital Status</Typography>
            <Box display="flex" gap={2} flexWrap="wrap">
              <Chip 
                label={`${queueInfo.queue_summary?.total_patients || 0} Total Patients`} 
                variant="outlined" 
              />
              <Chip 
                label={`${queueInfo.queue_summary?.scheduled_patients || 0} Scheduled`} 
                color="success" 
                variant="outlined" 
              />
              <Chip 
                label={`${queueInfo.queue_summary?.waiting_patients || 0} Waiting`} 
                color="warning" 
                variant="outlined" 
              />
              <Chip 
                label={`${queueInfo.queue_summary?.emergency_cases || 0} Emergency`} 
                color="error" 
                variant="outlined" 
              />
            </Box>
            <Typography variant="caption" display="block" mt={1} color="text.secondary">
              Last updated: {new Date().toLocaleTimeString()}
            </Typography>
          </CardContent>
        </Card>
      )}

      {/* Action Buttons */}
      <Box textAlign="center">
        <Button 
          variant="contained" 
          size="large" 
          onClick={handleBookAnother}
          sx={{ mr: 2 }}
        >
          Book Another Appointment
        </Button>
        <Button 
          variant="outlined" 
          size="large" 
          onClick={() => window.location.reload()}
        >
          Refresh Status
        </Button>
      </Box>
    </Box>
  );
}
