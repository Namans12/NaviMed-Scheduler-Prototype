"use client"
import React, { useState } from "react";
import { Box, Card, CardContent, TextField, Button, Typography, Select, MenuItem, FormControl, InputLabel, Alert } from "@mui/material";
import { useRouter } from "next/navigation";
import axios from "axios";

export default function AdminDoctorLoginPage() {
  const [form, setForm] = useState({
    email: "",
    password: "",
    role: "admin"
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const router = useRouter();

  const handleChange = (e: any) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
  };

  const handleSubmit = async (e: any) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const formData = new FormData();
      formData.append('email', form.email);
      formData.append('password', form.password);

      const response = await axios.post("http://localhost:8000/auth/login", formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });

      const { access_token, user } = response.data;

      // Verify role matches selection
      if (user.role !== form.role) {
        setError(`Invalid role. You are registered as ${user.role}, not ${form.role}.`);
        return;
      }

      // Store auth data
      localStorage.setItem('token', access_token);
      localStorage.setItem('user', JSON.stringify(user));

      // Redirect based on role
      if (user.role === 'admin') {
        router.push('/admin-dashboard');
      } else if (user.role === 'doctor') {
        router.push('/doctor-dashboard');
      }
    } catch (err: any) {
      setError(err?.response?.data?.detail || "Login failed. Please check your credentials.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box 
      display="flex" 
      justifyContent="center" 
      alignItems="center" 
      minHeight="100vh" 
      bgcolor="#f5f5f5"
      p={2}
    >
      <Card sx={{ maxWidth: 400, width: '100%' }}>
        <CardContent sx={{ p: 4 }}>
          <Typography variant="h4" textAlign="center" mb={3} color="primary">
            NaviMed Login
          </Typography>
          <Typography variant="subtitle1" textAlign="center" mb={3} color="text.secondary">
            Admin & Doctor Portal
          </Typography>

          {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}

          <form onSubmit={handleSubmit}>
            <FormControl fullWidth margin="normal">
              <InputLabel>Role</InputLabel>
              <Select
                name="role"
                value={form.role}
                label="Role"
                onChange={handleChange}
              >
                <MenuItem value="admin">Administrator</MenuItem>
                <MenuItem value="doctor">Doctor</MenuItem>
              </Select>
            </FormControl>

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
              name="password"
              type="password"
              label="Password"
              value={form.password}
              onChange={handleChange}
              fullWidth
              margin="normal"
              required
            />

            <Button
              type="submit"
              variant="contained"
              fullWidth
              size="large"
              sx={{ mt: 3, mb: 2 }}
              disabled={loading}
            >
              {loading ? "Signing In..." : "Sign In"}
            </Button>
          </form>

          <Box textAlign="center" mt={2}>
            <Typography variant="body2" color="text.secondary">
              Patient? <a href="/patient-login" style={{ color: '#1976d2' }}>Login here</a>
            </Typography>
          </Box>
        </CardContent>
      </Card>
    </Box>
  );
}
