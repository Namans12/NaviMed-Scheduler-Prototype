"use client"
import React, { useState } from 'react';
import {
  Box,
  Card,
  CardContent,
  Typography,
  TextField,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
  Button,
  Checkbox,
  FormControlLabel,
  Grid,
  Alert,
  Chip,
  CircularProgress
} from '@mui/material';
import axios from 'axios';

interface PatientBookingData {
  name: string;
  age: number;
  gender: string;
  appointment_type: string;
  priority: number;
  is_emergency: boolean;
  symptoms?: string;
  preferred_doctor?: string;
  phone: string;
  email: string;
}

interface BookingFormProps {
  onBookingSuccess?: (patient: any) => void;
  onError?: (error: string) => void;
}

const PatientBookingForm: React.FC<BookingFormProps> = ({ onBookingSuccess, onError }) => {
  const [formData, setFormData] = useState<PatientBookingData>({
    name: '',
    age: 0,
    gender: '',
    appointment_type: 'checkup',
    priority: 3,
    is_emergency: false,
    symptoms: '',
    preferred_doctor: '',
    phone: '',
    email: ''
  });

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<{ type: 'success' | 'error', text: string } | null>(null);

  const appointmentTypes = [
    { value: 'checkup', label: 'General Checkup' },
    { value: 'followup', label: 'Follow-up' },
    { value: 'diagnostics', label: 'Diagnostics' },
    { value: 'emergency', label: 'Emergency' },
    { value: 'consultation', label: 'Consultation' },
    { value: 'vaccination', label: 'Vaccination' }
  ];

  const handleInputChange = (field: keyof PatientBookingData, value: any) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));

    // Auto-set priority and emergency based on appointment type
    if (field === 'appointment_type') {
      if (value === 'emergency') {
        setFormData(prev => ({
          ...prev,
          appointment_type: value,
          priority: 5,
          is_emergency: true
        }));
      } else if (value === 'diagnostics') {
        setFormData(prev => ({
          ...prev,
          appointment_type: value,
          priority: 4
        }));
      } else if (value === 'followup') {
        setFormData(prev => ({
          ...prev,
          appointment_type: value,
          priority: 2
        }));
      } else {
        setFormData(prev => ({
          ...prev,
          appointment_type: value,
          priority: 3
        }));
      }
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setMessage(null);

    try {
      // Validate required fields
      if (!formData.name || !formData.age || !formData.gender || !formData.phone || !formData.email) {
        throw new Error('Please fill in all required fields');
      }

      if (formData.age < 1 || formData.age > 150) {
        throw new Error('Please enter a valid age');
      }

      // Submit to the RL-integrated booking endpoint
      const response = await axios.post('http://localhost:8000/book_appointment_rl', {
        ...formData,
        date_of_birth: new Date().getFullYear() - formData.age + '-01-01', // Approximate DOB
      });

      setMessage({
        type: 'success',
        text: `Appointment booked successfully! ${response.data.message}`
      });

      // Reset form
      setFormData({
        name: '',
        age: 0,
        gender: '',
        appointment_type: 'checkup',
        priority: 3,
        is_emergency: false,
        symptoms: '',
        preferred_doctor: '',
        phone: '',
        email: ''
      });

      onBookingSuccess?.(response.data);

    } catch (error: any) {
      const errorMessage = error.response?.data?.detail || error.message || 'Failed to book appointment';
      setMessage({
        type: 'error',
        text: errorMessage
      });
      onError?.(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card>
      <CardContent>
        <Typography variant="h5" gutterBottom>
          🏥 Book New Appointment
        </Typography>
        <Typography variant="body2" color="textSecondary" sx={{ mb: 3 }}>
          AI-Powered Smart Queue Management will optimize your appointment priority
        </Typography>

        {message && (
          <Alert severity={message.type} sx={{ mb: 2 }}>
            {message.text}
          </Alert>
        )}

        <Box component="form" onSubmit={handleSubmit}>
          <Grid container spacing={3}>
            {/* Personal Information */}
            <Grid item xs={12}>
              <Typography variant="h6" color="primary" gutterBottom>
                Personal Information
              </Typography>
            </Grid>

            <Grid item xs={12} md={6}>
              <TextField
                fullWidth
                label="Full Name *"
                value={formData.name}
                onChange={(e) => handleInputChange('name', e.target.value)}
                required
              />
            </Grid>

            <Grid item xs={12} md={3}>
              <TextField
                fullWidth
                label="Age *"
                type="number"
                value={formData.age || ''}
                onChange={(e) => handleInputChange('age', parseInt(e.target.value) || 0)}
                inputProps={{ min: 1, max: 150 }}
                required
              />
            </Grid>

            <Grid item xs={12} md={3}>
              <FormControl fullWidth required>
                <InputLabel>Gender *</InputLabel>
                <Select
                  value={formData.gender}
                  onChange={(e) => handleInputChange('gender', e.target.value)}
                  label="Gender *"
                >
                  <MenuItem value="male">Male</MenuItem>
                  <MenuItem value="female">Female</MenuItem>
                  <MenuItem value="other">Other</MenuItem>
                </Select>
              </FormControl>
            </Grid>

            <Grid item xs={12} md={6}>
              <TextField
                fullWidth
                label="Phone Number *"
                value={formData.phone}
                onChange={(e) => handleInputChange('phone', e.target.value)}
                required
              />
            </Grid>

            <Grid item xs={12} md={6}>
              <TextField
                fullWidth
                label="Email Address *"
                type="email"
                value={formData.email}
                onChange={(e) => handleInputChange('email', e.target.value)}
                required
              />
            </Grid>

            {/* Appointment Details */}
            <Grid item xs={12}>
              <Typography variant="h6" color="primary" gutterBottom sx={{ mt: 2 }}>
                Appointment Details
              </Typography>
            </Grid>

            <Grid item xs={12} md={6}>
              <FormControl fullWidth required>
                <InputLabel>Appointment Type *</InputLabel>
                <Select
                  value={formData.appointment_type}
                  onChange={(e) => handleInputChange('appointment_type', e.target.value)}
                  label="Appointment Type *"
                >
                  {appointmentTypes.map((type) => (
                    <MenuItem key={type.value} value={type.value}>
                      {type.label}
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>
            </Grid>

            <Grid item xs={12} md={6}>
              <FormControl fullWidth>
                <InputLabel>Priority Level</InputLabel>
                <Select
                  value={formData.priority}
                  onChange={(e) => handleInputChange('priority', e.target.value)}
                  label="Priority Level"
                >
                  <MenuItem value={1}>1 - Low</MenuItem>
                  <MenuItem value={2}>2 - Below Normal</MenuItem>
                  <MenuItem value={3}>3 - Normal</MenuItem>
                  <MenuItem value={4}>4 - High</MenuItem>
                  <MenuItem value={5}>5 - Critical</MenuItem>
                </Select>
              </FormControl>
            </Grid>

            <Grid item xs={12}>
              <FormControlLabel
                control={
                  <Checkbox
                    checked={formData.is_emergency}
                    onChange={(e) => handleInputChange('is_emergency', e.target.checked)}
                    color="error"
                  />
                }
                label={
                  <Box display="flex" alignItems="center" gap={1}>
                    <span>Emergency Case</span>
                    {formData.is_emergency && <Chip label="PRIORITY" color="error" size="small" />}
                  </Box>
                }
              />
            </Grid>

            <Grid item xs={12} md={6}>
              <TextField
                fullWidth
                label="Symptoms (Optional)"
                multiline
                rows={3}
                value={formData.symptoms}
                onChange={(e) => handleInputChange('symptoms', e.target.value)}
                placeholder="Describe your symptoms briefly..."
              />
            </Grid>

            <Grid item xs={12} md={6}>
              <TextField
                fullWidth
                label="Preferred Doctor (Optional)"
                value={formData.preferred_doctor}
                onChange={(e) => handleInputChange('preferred_doctor', e.target.value)}
                placeholder="Dr. Smith, Cardiology..."
              />
            </Grid>

            {/* Submit */}
            <Grid item xs={12}>
              <Box sx={{ mt: 2, display: 'flex', gap: 2, alignItems: 'center' }}>
                <Button
                  type="submit"
                  variant="contained"
                  size="large"
                  disabled={loading}
                  sx={{ minWidth: 200 }}
                >
                  {loading ? <CircularProgress size={24} /> : '🤖 Book with AI Queue'}
                </Button>
                
                <Box sx={{ flexGrow: 1 }}>
                  <Typography variant="body2" color="textSecondary">
                    ⚡ Your appointment will be intelligently prioritized using our RL-based queue system
                  </Typography>
                </Box>
              </Box>
            </Grid>
          </Grid>
        </Box>
      </CardContent>
    </Card>
  );
};

export default PatientBookingForm;
