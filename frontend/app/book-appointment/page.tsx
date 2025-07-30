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
  Alert,
  Chip,
  CircularProgress,
  Stack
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

const PatientBookingPage: React.FC = () => {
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
      if (!formData.name || !formData.age) {
        throw new Error('Please provide at least your name and age');
      }

      if (formData.age < 1 || formData.age > 150) {
        throw new Error('Please enter a valid age');
      }

      // Map appointment types to backend enum values
      const appointmentTypeMap: { [key: string]: string } = {
        'checkup': 'consultation',
        'followup': 'follow_up',
        'diagnostics': 'consultation',
        'emergency': 'emergency',
        'consultation': 'consultation',
        'vaccination': 'consultation'
      };

      // Submit to the RL-integrated booking endpoint
      const bookingData = {
        patient_name: formData.name || 'Unknown Patient',
        patient_email: formData.email || `patient${Date.now()}@temp.com`,
        patient_phone: formData.phone || '000-000-0000',
        age: parseInt(formData.age.toString()) || 25,
        gender: formData.gender || 'Not specified',
        date_of_birth: new Date().getFullYear() - (formData.age || 25) + '-01-01',
        appointment_type: appointmentTypeMap[formData.appointment_type] || 'consultation',
        symptoms: formData.symptoms || '',
        priority: formData.priority === 5 ? 'high' : formData.priority >= 3 ? 'medium' : 'low',
        is_emergency: formData.is_emergency || false,
        preferred_doctor_id: formData.preferred_doctor ? parseInt(formData.preferred_doctor) : null,
        notes: formData.symptoms || ''
      };

      console.log('Sending booking data:', bookingData);
      
      const response = await axios.post('http://localhost:8000/book_appointment_rl', bookingData);

      setMessage({
        type: 'success',
        text: `Appointment booked successfully! Queue position: ${response.data.queue_position}, Estimated wait: ${response.data.estimated_wait_minutes} minutes`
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

    } catch (error: any) {
      console.error('Booking error:', error);
      console.error('Error response:', error.response?.data);
      
      let errorMessage = 'Failed to book appointment';
      
      if (error.response?.data?.detail) {
        const detail = error.response.data.detail;
        
        // Handle validation errors (array format)
        if (Array.isArray(detail)) {
          errorMessage = detail.map((err: any) => 
            `${err.loc?.join(' → ') || 'Field'}: ${err.msg || 'Invalid value'}`
          ).join('; ');
        } 
        // Handle string error messages
        else if (typeof detail === 'string') {
          errorMessage = detail;
        }
        // Handle object with message
        else if (detail.message) {
          errorMessage = detail.message;
        }
      } else if (error.message) {
        errorMessage = error.message;
      }

      setMessage({
        type: 'error',
        text: errorMessage
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box sx={{ maxWidth: 800, mx: 'auto', p: 3 }}>
      <Card>
        <CardContent>
          <Typography variant="h4" gutterBottom>
            🏥 NaviMed Appointment Booking
          </Typography>
          <Typography variant="body1" color="textSecondary" sx={{ mb: 3 }}>
            AI-Powered Smart Queue Management will optimize your appointment priority
          </Typography>

          {message && message.type && message.text && (
            <Alert severity={message.type} sx={{ mb: 3 }}>
              {message.text}
            </Alert>
          )}

          <Box component="form" onSubmit={handleSubmit}>
            <Stack spacing={3}>
              {/* Personal Information Section */}
              <Typography variant="h6" color="primary">
                Personal Information
              </Typography>
              
              <Box sx={{ display: 'flex', gap: 2 }}>
                <TextField
                  fullWidth
                  label="Full Name *"
                  value={formData.name}
                  onChange={(e) => handleInputChange('name', e.target.value)}
                  required
                />
                <TextField
                  label="Age *"
                  type="number"
                  value={formData.age || ''}
                  onChange={(e) => handleInputChange('age', parseInt(e.target.value) || 0)}
                  inputProps={{ min: 1, max: 150 }}
                  required
                  sx={{ minWidth: 100 }}
                />
              </Box>

              <Box sx={{ display: 'flex', gap: 2 }}>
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

                <TextField
                  fullWidth
                  label="Phone Number *"
                  value={formData.phone}
                  onChange={(e) => handleInputChange('phone', e.target.value)}
                  required
                />
              </Box>

              <TextField
                fullWidth
                label="Email Address *"
                type="email"
                value={formData.email}
                onChange={(e) => handleInputChange('email', e.target.value)}
                required
              />

              {/* Appointment Details Section */}
              <Typography variant="h6" color="primary" sx={{ mt: 2 }}>
                Appointment Details
              </Typography>

              <Box sx={{ display: 'flex', gap: 2 }}>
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
              </Box>

              <FormControlLabel
                control={
                  <Checkbox
                    checked={formData.is_emergency}
                    onChange={(e) => handleInputChange('is_emergency', e.target.checked)}
                    color="error"
                  />
                }
                label={
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                    <span>Emergency Case</span>
                    {formData.is_emergency && <Chip label="PRIORITY" color="error" size="small" />}
                  </Box>
                }
              />

              <TextField
                fullWidth
                label="Symptoms (Optional)"
                multiline
                rows={3}
                value={formData.symptoms}
                onChange={(e) => handleInputChange('symptoms', e.target.value)}
                placeholder="Describe your symptoms briefly..."
              />

              <TextField
                fullWidth
                label="Preferred Doctor (Optional)"
                value={formData.preferred_doctor}
                onChange={(e) => handleInputChange('preferred_doctor', e.target.value)}
                placeholder="Dr. Smith, Cardiology..."
              />

              {/* Submit Section */}
              <Box sx={{ mt: 3, display: 'flex', flexDirection: 'column', gap: 2 }}>
                <Button
                  type="submit"
                  variant="contained"
                  size="large"
                  disabled={loading}
                  sx={{ py: 1.5 }}
                >
                  {loading ? (
                    <>
                      <CircularProgress size={24} sx={{ mr: 1 }} />
                      Booking...
                    </>
                  ) : (
                    '🤖 Book with AI Queue Optimization'
                  )}
                </Button>
                
                <Typography variant="body2" color="textSecondary" sx={{ textAlign: 'center' }}>
                  ⚡ Your appointment will be intelligently prioritized using our RL-based queue system
                </Typography>
              </Box>
            </Stack>
          </Box>
        </CardContent>
      </Card>
    </Box>
  );
};

export default PatientBookingPage;
