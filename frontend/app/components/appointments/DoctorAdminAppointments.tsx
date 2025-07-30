"use client";
import React, { useEffect, useState } from 'react';
import { Box, Typography, Paper, Button, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, CircularProgress, Select, MenuItem, Dialog, DialogTitle, DialogContent, DialogActions, TextField, Snackbar, Alert } from '@mui/material';
import { getAppointments, deleteAppointment, updateAppointment } from '../../services/appointments';

// TODO: Replace with real doctor/admin ID from context/auth
const DOCTOR_ID = 1;

interface DoctorAdminAppointmentsProps {
  role: 'doctor' | 'admin';
}

export default function DoctorAdminAppointments({ role }: DoctorAdminAppointmentsProps) {
  const [appointments, setAppointments] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [rescheduleId, setRescheduleId] = useState<number|null>(null);
  const [newDate, setNewDate] = useState('');
  const [rescheduleOpen, setRescheduleOpen] = useState(false);
  const [success, setSuccess] = useState('');

  const fetchAppointments = async () => {
    setLoading(true);
    setError('');
    try {
      const res = await getAppointments();
      let filtered = res.data;
      if (role === 'doctor') {
        filtered = filtered.filter((a: any) => a.doctor_id === DOCTOR_ID);
      }
      setAppointments(filtered);
    } catch (err) {
      setError('Failed to load appointments');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAppointments();
  }, [role]);

  const handleCancel = async (id: number) => {
    try {
      await deleteAppointment(id);
      fetchAppointments();
    } catch {
      setError('Failed to cancel appointment');
    }
  };

  const handleStatusChange = async (id: number, status: string) => {
    try {
      await updateAppointment(id, { status });
      fetchAppointments();
    } catch {
      setError('Failed to update status');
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
      <Typography variant="h5" mb={2}>
        {role === 'admin' ? 'All Appointments (Admin)' : 'My Appointments (Doctor)'}
      </Typography>
      <Paper sx={{ p: 2 }}>
        {loading ? <CircularProgress /> : (
          <TableContainer>
            <Table>
              <TableHead>
                <TableRow>
                  <TableCell>Date</TableCell>
                  <TableCell>Patient</TableCell>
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
                    <TableCell>{apt.patient_id}</TableCell>
                    <TableCell>{apt.doctor_id}</TableCell>
                    <TableCell>{apt.appointment_type}</TableCell>
                    <TableCell>
                      <Select
                        value={apt.status}
                        onChange={e => handleStatusChange(apt.id, e.target.value)}
                        size="small"
                      >
                        <MenuItem value="scheduled">Scheduled</MenuItem>
                        <MenuItem value="completed">Completed</MenuItem>
                        <MenuItem value="cancelled">Cancelled</MenuItem>
                        <MenuItem value="no_show">No Show</MenuItem>
                      </Select>
                    </TableCell>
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
      <Snackbar open={!!success} autoHideDuration={3000} onClose={() => setSuccess('')}>
        <Alert onClose={() => setSuccess('')} severity="success" sx={{ width: '100%' }}>
          {success}
        </Alert>
      </Snackbar>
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
    </Box>
  );
} 