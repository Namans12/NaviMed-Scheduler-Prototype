"use client"
import React, { useState } from "react";
import { Box, Card, CardContent, TextField, Button, Typography, Alert, FormControl, InputLabel, Select, MenuItem } from "@mui/material";
import { useRouter } from "next/navigation";
import axios from "axios";

export default function PatientLoginPage() {
  const [form, setForm] = useState({
    email: "",
    name: "",
    age: "",
    phone: "",
    preferred_doctor: "",
    appointment_type: "CONSULTATION",
    priority: "LOW",
    emergency: false
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [doctors, setDoctors] = useState<any[]>([]);
  const router = useRouter();

  // Fetch doctors on component mount
  React.useEffect(() => {
    fetchDoctors();
  }, []);

  const fetchDoctors = async () => {
    try {
      const response = await axios.get("http://localhost:8000/doctors");
      setDoctors(response.data);
    } catch (error) {
      console.error("Failed to fetch doctors:", error);
      // Set mock doctors if API fails
      setDoctors([
        { id: 1, name: "Dr. Smith", specialty: "Cardiology" },
        { id: 2, name: "Dr. Johnson", specialty: "Pediatrics" },
        { id: 3, name: "Dr. Williams", specialty: "Orthopedics" },
        { id: 4, name: "Dr. Brown", specialty: "General Medicine" }
      ]);
    }
  };

  const handleChange = (e: any) => {
    const { name, value, type, checked } = e.target;
    setForm({ ...form, [name]: type === "checkbox" ? checked : value });
  };

  const handleSubmit = async (e: any) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      // Generate patient ID
      const patientId = Date.now() + Math.floor(Math.random() * 1000);

      // Book appointment
      const appointmentPayload = {
        patient_id: patientId,
        patient_name: form.name,
        patient_email: form.email,
        patient_phone: form.phone,
        patient_age: parseInt(form.age),
        preferred_doctor: form.preferred_doctor ? parseInt(form.preferred_doctor) : null,
        appointment_type: form.appointment_type,
        priority: form.priority,
        emergency: form.emergency
      };

      const response = await axios.post("http://localhost:8000/test/appointments", appointmentPayload);

      // Store patient data
      const patientData = {
        id: patientId,
        email: form.email,
        name: form.name,
        age: form.age,
        phone: form.phone,
        appointment: response.data
      };

      localStorage.setItem('patient', JSON.stringify(patientData));
      
      // Redirect to patient dashboard
      router.push('/patient-dashboard');
    } catch (err: any) {
      setError(err?.response?.data?.detail || "Appointment booking failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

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

  return (
    <Box 
      display="flex" 
      justifyContent="center" 
      alignItems="center" 
      minHeight="100vh" 
      bgcolor="#f0f8ff"
      p={2}
    >
      <Card sx={{ maxWidth: 500, width: '100%' }}>
        <CardContent sx={{ p: 4 }}>
          <Typography variant="h4" textAlign="center" mb={2} color="primary">
            Patient Portal
          </Typography>
          <Typography variant="subtitle1" textAlign="center" mb={3} color="text.secondary">
            Book Your Appointment
          </Typography>

          {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}

          <form onSubmit={handleSubmit}>
            <TextField
              name="email"
              type="email"
              label="Email Address"
              value={form.email}
              onChange={handleChange}
              fullWidth
              margin="normal"
              required
            />

            <TextField
              name="name"
              label="Full Name"
              value={form.name}
              onChange={handleChange}
              fullWidth
              margin="normal"
              required
            />

            <TextField
              name="age"
              type="number"
              label="Age"
              value={form.age}
              onChange={handleChange}
              fullWidth
              margin="normal"
              required
            />

            <TextField
              name="phone"
              label="Phone Number"
              value={form.phone}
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

            <Button
              type="submit"
              variant="contained"
              fullWidth
              size="large"
              sx={{ mt: 3, mb: 2 }}
              disabled={loading}
            >
              {loading ? "Booking Appointment..." : "Book Appointment & Login"}
            </Button>
          </form>

          <Box textAlign="center" mt={2}>
            <Typography variant="body2" color="text.secondary">
              Staff? <a href="/admin-login" style={{ color: '#1976d2' }}>Login here</a>
            </Typography>
          </Box>
        </CardContent>
      </Card>
    </Box>
  );
}
