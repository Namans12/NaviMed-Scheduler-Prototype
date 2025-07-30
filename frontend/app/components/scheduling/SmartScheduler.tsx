"use client"
import React, { useState } from 'react';
import { Box, Button, TextField, Typography, MenuItem, Select, InputLabel, FormControl, Switch, FormControlLabel } from '@mui/material';
import { getSmartRecommendation } from '../../services/appointments';

const appointmentTypes = [
  { value: 'CONSULTATION', label: 'Consultation' },
  { value: 'FOLLOW_UP', label: 'Follow-up' },
  { value: 'EMERGENCY', label: 'Emergency' },
  { value: 'SPECIALIST', label: 'Specialist' },
];
const priorities = [
  { value: 'LOW', label: 'Low' },
  { value: 'MEDIUM', label: 'Medium' },
  { value: 'HIGH', label: 'High' },
  { value: 'EMERGENCY', label: 'Emergency' },
];

export default function SmartScheduler() {
  const [patientId, setPatientId] = useState('');
  const [appointmentType, setAppointmentType] = useState('CONSULTATION');
  const [priority, setPriority] = useState('MEDIUM');
  const [preferredDate, setPreferredDate] = useState('');
  const [emergency, setEmergency] = useState(false);
  const [notes, setNotes] = useState('');
  const [result, setResult] = useState<any>(null);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setResult(null);
    try {
      const payload = {
        patient_id: patientId,
        appointment_type: appointmentType,
        priority,
        preferred_date: preferredDate,
        emergency,
        notes,
      };
      const response = await getSmartRecommendation(payload);
      setResult(response.data);
    } catch (err: any) {
      setError(err?.response?.data?.detail || 'Failed to get recommendation');
    }
  };

  return (
    <Box mt={2}>
      <Typography variant="h6" mb={2}>Request Smart Scheduling Recommendation</Typography>
      <form onSubmit={handleSubmit}>
        <TextField
          label="Patient ID"
          value={patientId}
          onChange={e => setPatientId(e.target.value)}
          fullWidth
          margin="normal"
          required
        />
        <FormControl fullWidth margin="normal">
          <InputLabel>Appointment Type</InputLabel>
          <Select
            value={appointmentType}
            label="Appointment Type"
            onChange={e => setAppointmentType(e.target.value)}
          >
            {appointmentTypes.map(t => (
              <MenuItem key={t.value} value={t.value}>{t.label}</MenuItem>
            ))}
          </Select>
        </FormControl>
        <FormControl fullWidth margin="normal">
          <InputLabel>Priority</InputLabel>
          <Select
            value={priority}
            label="Priority"
            onChange={e => setPriority(e.target.value)}
          >
            {priorities.map(p => (
              <MenuItem key={p.value} value={p.value}>{p.label}</MenuItem>
            ))}
          </Select>
        </FormControl>
        <TextField
          label="Preferred Date"
          type="datetime-local"
          value={preferredDate}
          onChange={e => setPreferredDate(e.target.value)}
          fullWidth
          margin="normal"
          InputLabelProps={{ shrink: true }}
        />
        <FormControlLabel
          control={<Switch checked={emergency} onChange={e => setEmergency(e.target.checked)} />}
          label="Emergency"
        />
        <TextField
          label="Notes"
          value={notes}
          onChange={e => setNotes(e.target.value)}
          fullWidth
          margin="normal"
        />
        {error && <Typography color="error">{error}</Typography>}
        <Button type="submit" variant="contained" color="primary" fullWidth sx={{ mt: 2 }}>
          Get Recommendation
        </Button>
      </form>
      {result && (
        <Box mt={3} p={2} bgcolor="#f5f5f5" borderRadius={2}>
          <Typography variant="subtitle1">Recommended Doctor: {result.doctor}</Typography>
          <Typography variant="subtitle1">Slot: {result.slot}</Typography>
          <Typography variant="subtitle1">Confidence: {result.confidence}</Typography>
        </Box>
      )}
    </Box>
  );
} 