"use client"
import React, { useState, useEffect } from "react";
import { Box, Button, TextField, Typography, MenuItem, Select, InputLabel, FormControl, Grid, Card, CardContent, Chip } from "@mui/material";
import axios from "axios";

const appointmentTypes = [
  { value: "CONSULTATION", label: "Consultation" },
  { value: "FOLLOW_UP", label: "Follow Up" },
  { value: "EMERGENCY", label: "Emergency" },
  { value: "SPECIALIST", label: "Specialist" },
];
const priorities = [
  { value: "LOW", label: "Low" },
  { value: "MEDIUM", label: "Medium" },
  { value: "HIGH", label: "High" },
];

export default function TestSchedulerPage() {
  const [form, setForm] = useState({ 
    patient_name: "", 
    preferred_doctor: "", 
    appointment_type: "CONSULTATION", 
    priority: "LOW", 
    emergency: false 
  });
  const [result, setResult] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [doctors, setDoctors] = useState<any[]>([]);
  const [queueState, setQueueState] = useState<any>(null);

  // Fetch doctors and queue state on component mount
  useEffect(() => {
    fetchDoctors();
    fetchQueueState();
    // Refresh queue state every 5 seconds for real-time updates
    const interval = setInterval(fetchQueueState, 5000);
    return () => clearInterval(interval);
  }, []);

  const fetchDoctors = async () => {
    try {
      const response = await axios.get("http://localhost:8000/doctors");
      setDoctors(response.data);
    } catch (error) {
      console.error("Failed to fetch doctors:", error);
      // Set mock doctors for demo
      setDoctors([
        { id: 1, name: "Dr. Smith", specialty: "Cardiology" },
        { id: 2, name: "Dr. Johnson", specialty: "Pediatrics" },
        { id: 3, name: "Dr. Williams", specialty: "Orthopedics" },
      ]);
    }
  };

  const fetchQueueState = async () => {
    try {
        const response = await axios.get("http://localhost:8000/queue/status");
    //   const mockToken = "demo-token";
    //   const response = await axios.get("http://localhost:8000/queue/status", {
    //     headers: { Authorization: `Bearer ${mockToken}` }
    //   });
      setQueueState(response.data);
    } catch (error) {
      console.error("Failed to fetch queue state:", error);
    }
  };

  const handleChange = (e: any) => {
    const { name, value, type, checked } = e.target;
    setForm({ ...form, [name]: type === "checkbox" ? checked : value });
  };

  const handleSubmit = async (e: any) => {
    e.preventDefault();
    setLoading(true);
    setResult(null);
    
    try {
      // Generate automatic patient ID (timestamp + random)
      const patientId = Date.now() + Math.floor(Math.random() * 1000);
      
      const payload = {
        patient_id: patientId,
        patient_name: form.patient_name,
        preferred_doctor: form.preferred_doctor ? parseInt(form.preferred_doctor) : null,
        appointment_type: form.appointment_type,
        priority: form.priority,
        emergency: form.emergency
      };

      const res = await axios.post("http://localhost:8000/test/appointments", payload);
      setResult(res.data);
      
      // Refresh queue state after booking
      fetchQueueState();
    } catch (err: any) {
      setResult({ error: err?.response?.data?.detail || "Failed to get assignment." });
    }
    setLoading(false);
  };

  return (
    <Box maxWidth={1200} mx="auto" mt={4} p={4}>
      <Typography variant="h4" mb={4} textAlign="center">
        Real-Time RL Appointment Scheduler (Demo)
      </Typography>
      
      <Grid container spacing={4}>
        {/* Booking Form */}
        <Grid item xs={12} md={6}>
          <Card>
            <CardContent>
              <Typography variant="h6" mb={2}>Book Appointment</Typography>
              <form onSubmit={handleSubmit}>
                <TextField
                  name="patient_name"
                  label="Patient Name"
                  value={form.patient_name}
                  onChange={handleChange}
                  fullWidth
                  margin="normal"
                  required
                />
                <FormControl fullWidth margin="normal">
                  <InputLabel>Preferred Doctor</InputLabel>
                  <Select
                    name="preferred_doctor"
                    value={form.preferred_doctor}
                    label="Preferred Doctor"
                    onChange={handleChange}
                  >
                    <MenuItem value="">Any Available Doctor</MenuItem>
                    {doctors.map(doctor => (
                      <MenuItem key={doctor.id} value={doctor.id.toString()}>
                        {doctor.name} - {doctor.specialty}
                      </MenuItem>
                    ))}
                  </Select>
                </FormControl>
                <FormControl fullWidth margin="normal">
                  <InputLabel>Appointment Type</InputLabel>
                  <Select
                    name="appointment_type"
                    value={form.appointment_type}
                    label="Appointment Type"
                    onChange={handleChange}
                  >
                    {appointmentTypes.map(opt => (
                      <MenuItem key={opt.value} value={opt.value}>{opt.label}</MenuItem>
                    ))}
                  </Select>
                </FormControl>
                <FormControl fullWidth margin="normal">
                  <InputLabel>Priority</InputLabel>
                  <Select
                    name="priority"
                    value={form.priority}
                    label="Priority"
                    onChange={handleChange}
                  >
                    {priorities.map(opt => (
                      <MenuItem key={opt.value} value={opt.value}>{opt.label}</MenuItem>
                    ))}
                  </Select>
                </FormControl>
                <FormControl fullWidth margin="normal">
                  <InputLabel>Emergency</InputLabel>
                  <Select
                    name="emergency"
                    value={form.emergency ? "true" : "false"}
                    label="Emergency"
                    onChange={e => setForm({ ...form, emergency: e.target.value === "true" })}
                  >
                    <MenuItem value="false">No</MenuItem>
                    <MenuItem value="true">Yes</MenuItem>
                  </Select>
                </FormControl>
                <Button type="submit" variant="contained" color="primary" fullWidth sx={{ mt: 2 }} disabled={loading}>
                  {loading ? "Assigning..." : "Book Appointment"}
                </Button>
              </form>
              
              {result && (
                <Box mt={4}>
                  {result.error ? (
                    <Typography color="error">{result.error}</Typography>
                  ) : (
                    <>
                      <Typography variant="h6" color="success.main">✅ Appointment Assigned!</Typography>
                      <Typography><strong>Patient:</strong> {form.patient_name}</Typography>
                      <Typography><strong>Date:</strong> {result.assigned_slot?.date || "Today"}</Typography>
                      <Typography><strong>Time:</strong> {result.assigned_slot?.time || "Next Available"}</Typography>
                      <Typography><strong>Doctor ID:</strong> {result.assigned_slot?.doctor_id || "Auto-assigned"}</Typography>
                      {result.raw && (
                        <Box mt={2}>
                          <Typography variant="subtitle2">Debug Info:</Typography>
                          <pre style={{ background: "#f5f5f5", padding: "0.5em", borderRadius: "4px", fontSize: "12px" }}>
                            {JSON.stringify(result.raw, null, 2)}
                          </pre>
                        </Box>
                      )}
                    </>
                  )}
                </Box>
              )}
            </CardContent>
          </Card>
        </Grid>

        {/* Real-Time Queue Display */}
        <Grid item xs={12} md={6}>
          <Card>
            <CardContent>
              <Typography variant="h6" mb={2}>Real-Time Queue Status</Typography>
              {queueState ? (
                <>
                  <Box mb={2}>
                    <Typography variant="subtitle1">Summary:</Typography>
                    <Chip label={`${queueState.queue_summary?.total_patients || 0} Total Patients`} sx={{ mr: 1, mb: 1 }} />
                    <Chip label={`${queueState.queue_summary?.waiting_patients || 0} Waiting`} color="warning" sx={{ mr: 1, mb: 1 }} />
                    <Chip label={`${queueState.queue_summary?.scheduled_patients || 0} Scheduled`} color="success" sx={{ mr: 1, mb: 1 }} />
                  </Box>
                  
                  <Typography variant="subtitle1" mb={1}>Doctor Availability:</Typography>
                  {queueState.doctor_availability?.map((doctor: any) => (
                    <Box key={doctor.id} mb={1} p={1} bgcolor="#f9f9f9" borderRadius={1}>
                      <Typography variant="body2">
                        <strong>{doctor.name}</strong> ({doctor.specialty})
                      </Typography>
                      <Typography variant="caption">
                        Load: {doctor.current_load}/{doctor.max_capacity} | 
                        Status: <Chip size="small" label={doctor.availability_status} 
                          color={doctor.availability_status === "available" ? "success" : "warning"} />
                      </Typography>
                    </Box>
                  ))}
                  
                  <Typography variant="subtitle1" mt={2} mb={1}>Recent Patients:</Typography>
                  {queueState.patient_queue?.slice(0, 5).map((patient: any) => (
                    <Box key={patient.id} mb={1} p={1} bgcolor="#f0f8ff" borderRadius={1}>
                      <Typography variant="body2">
                        <strong>{patient.name}</strong> - {patient.status}
                      </Typography>
                      <Typography variant="caption">
                        Risk: {patient.risk_level} | No-show prob: {patient.no_show_probability}%
                      </Typography>
                    </Box>
                  ))}
                </>
              ) : (
                <Typography>Loading queue status...</Typography>
              )}
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Box>
  );
}