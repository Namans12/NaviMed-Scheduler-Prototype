"use client";
import React, { useEffect, useState } from 'react';
import { Box, Typography, Paper, Button, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, CircularProgress, Dialog, DialogTitle, DialogContent, DialogActions, TextField, Snackbar, Alert } from '@mui/material';
import SmartScheduler from '../scheduling/SmartScheduler';
import { getAppointments, deleteAppointment, updateAppointment } from '../../services/appointments';

export default function PatientAppointments() {
  const [appointments, setAppointments] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [rescheduleId, setRescheduleId] = useState<number|null>(null);
  const [newDate, setNewDate] = useState('');
  const [rescheduleOpen, setRescheduleOpen] = useState(false);
  const [success, setSuccess] = useState('');
  const [user, setUser] = useState<any>(null);

  useEffect(() => {
    const storedUser = localStorage.getItem('user');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
  }, []);

  const fetchAppointments = async () => {
    if (!user) return;

    setLoading(true);
    setError('');
    try {
      const res = await getAppointments();
      // Filter for this patient
      setAppointments(res.data.filter((a: any) => a.patient_id === user.id));
    } catch (err) {
      setError('Failed to load appointments');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (user) {
      fetchAppointments();
    }
  }, [user]);

  const handleCancel = async (id: number) => {
    try {
      await deleteAppointment(id);
      fetchAppointments();
    } catch {
      setError('Failed to cancel appointment');
    }
  };

  const handleOpenReschedule = (id: number, currentDate: string) => {
    setRescheduleId(id);
    setNewDate(currentDate.slice(0, 16)); // prefill with current date/time, format for datetime-local
    setRescheduleOpen(true);
  };

  const handleCloseReschedule = () => {
    setRescheduleOpen(false);
    setRescheduleId(null);
    setNewDate('');
  };
  const handleReschedule = async () => {
    if (!rescheduleId || !newDate) return;
    try {
      await updateAppointment(rescheduleId, { appointment_date: newDate, status: 'scheduled' });
      handleCloseReschedule();
      setSuccess('Appointment rescheduled successfully!');
      fetchAppointments();
    } catch {
      setError('Failed to reschedule appointment');
    }
  };

  return (
    <Box mt={2}>
      <Typography variant="h5" mb={2}>My Appointments</Typography>
      <Paper sx={{ p: 2, mb: 2 }}>
        {loading ? <CircularProgress /> : (
          <TableContainer>
            <Table>
              <TableHead>
                <TableRow>
                  <TableCell>Date</TableCell>
                  <TableCell>Doctor</TableCell>
                  <TableCell>Type</TableCell>
                  <TableCell>Status</TableCell>
                  <TableCell>Actions</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {appointments.map((apt) => (
                  <TableRow key={apt.id}>
                    <TableCell>{new Date(apt.appointment_date).toLocaleString()}</TableCell>
                    <TableCell>{apt.doctor_id}</TableCell>
                    <TableCell>{apt.appointment_type}</TableCell>
                    <TableCell>{apt.status}</TableCell>
                    <TableCell>
                      <Button color="error" onClick={() => handleCancel(apt.id)}>Cancel</Button>
                      <Button onClick={() => handleOpenReschedule(apt.id, apt.appointment_date)} disabled={newDate === apt.appointment_date.slice(0, 16)}>Reschedule</Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        )}
        {error && <Typography color="error">{error}</Typography>}
      </Paper>
      <Paper sx={{ p: 2 }}>
        <Typography variant="h6" mb={1}>Book a New Appointment</Typography>
        <SmartScheduler />
      </Paper>
      <Dialog open={rescheduleOpen} onClose={handleCloseReschedule}>
        <DialogTitle>Reschedule Appointment</DialogTitle>
        <DialogContent>
          <TextField
            label="New Date & Time"
            type="datetime-local"
            value={newDate}
            onChange={e => setNewDate(e.target.value)}
            fullWidth
            InputLabelProps={{ shrink: true }}
          />
        </DialogContent>
        <DialogActions>
          <Button onClick={handleCloseReschedule}>Cancel</Button>
          <Button onClick={handleReschedule} variant="contained">Reschedule</Button>
        </DialogActions>
      </Dialog>
      <Snackbar open={!!success} autoHideDuration={3000} onClose={() => setSuccess('')}>
        <Alert onClose={() => setSuccess('')} severity="success" sx={{ width: '100%' }}>
          {success}
        </Alert>
      </Snackbar>
    </Box>
  );
} 