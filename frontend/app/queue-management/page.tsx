"use client"
import React, { useState, useEffect } from 'react';
import {
  Box,
  Card,
  CardContent,
  Typography,
  Button,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Chip,
  Alert,
  CircularProgress,
  Stack
} from '@mui/material';
import axios from 'axios';

interface QueuePatient {
  patient_id: number;
  name: string;
  age: number;
  gender: string;
  appointment_type: string;
  priority: number;
  is_emergency: boolean;
  symptoms?: string;
  phone: string;
  email: string;
  queue_timestamp: string;
  status: string;
  current_position?: number;
  estimated_wait?: number;
  in_queue_for?: string;
}

interface QueueData {
  queue: QueuePatient[];
  total_patients: number;
  average_wait_time: string;
  next_patient: QueuePatient | null;
  rl_optimized: boolean;
  last_updated: string;
}

const QueueManagementPage: React.FC = () => {
  const [queueData, setQueueData] = useState<QueueData | null>(null);
  const [loading, setLoading] = useState(true);
  const [processing, setProcessing] = useState(false);
  const [message, setMessage] = useState<{ type: 'success' | 'error', text: string } | null>(null);

  const fetchQueueData = async () => {
    try {
      setLoading(true);
      const response = await axios.get('http://localhost:8000/queue/current');
      setQueueData(response.data);
    } catch (error: any) {
      setMessage({
        type: 'error',
        text: error.response?.data?.detail || 'Failed to fetch queue data'
      });
    } finally {
      setLoading(false);
    }
  };

  const handleNextPatient = async () => {
    try {
      setProcessing(true);
      setMessage(null);

      const response = await axios.get('http://localhost:8000/next_patient');
      
      setMessage({
        type: 'success',
        text: `Assigned patient: ${response.data.assigned_patient.name} (${response.data.selection_reason})`
      });

      // Refresh queue data
      await fetchQueueData();

    } catch (error: any) {
      setMessage({
        type: 'error',
        text: error.response?.data?.detail || 'Failed to get next patient'
      });
    } finally {
      setProcessing(false);
    }
  };

  const handleReorderQueue = async () => {
    try {
      setProcessing(true);
      setMessage(null);

      const response = await axios.post('http://localhost:8000/queue/reorder_rl');
      
      setMessage({
        type: 'success',
        text: response.data.message
      });

      // Refresh queue data
      await fetchQueueData();

    } catch (error: any) {
      setMessage({
        type: 'error',
        text: error.response?.data?.detail || 'Failed to reorder queue'
      });
    } finally {
      setProcessing(false);
    }
  };

  useEffect(() => {
    fetchQueueData();
    
    // Auto-refresh every 30 seconds
    const interval = setInterval(fetchQueueData, 30000);
    return () => clearInterval(interval);
  }, []);

  const getPriorityColor = (priority: number) => {
    if (priority >= 5) return 'error';
    if (priority >= 4) return 'warning';
    if (priority >= 3) return 'info';
    return 'success';
  };

  const getAppointmentTypeColor = (type: string) => {
    switch (type) {
      case 'emergency': return 'error';
      case 'diagnostics': return 'warning';
      case 'consultation': return 'info';
      default: return 'default';
    }
  };

  if (loading && !queueData) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '400px' }}>
        <CircularProgress size={60} />
      </Box>
    );
  }

  return (
    <Box sx={{ maxWidth: 1200, mx: 'auto', p: 3 }}>
      <Stack spacing={3}>
        {/* Header */}
        <Box>
          <Typography variant="h4" gutterBottom>
            🤖 RL-Optimized Queue Management
          </Typography>
          <Typography variant="body1" color="textSecondary">
            Real-time appointment queue powered by Reinforcement Learning
          </Typography>
        </Box>

        {/* Controls */}
        <Card>
          <CardContent>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
              <Typography variant="h6">Queue Controls</Typography>
              <Box sx={{ display: 'flex', gap: 2 }}>
                <Button
                  variant="outlined"
                  onClick={fetchQueueData}
                  disabled={loading}
                >
                  {loading ? <CircularProgress size={20} /> : 'Refresh'}
                </Button>
                <Button
                  variant="contained"
                  color="warning"
                  onClick={handleReorderQueue}
                  disabled={processing}
                >
                  {processing ? <CircularProgress size={20} /> : '🤖 RL Reorder'}
                </Button>
                <Button
                  variant="contained"
                  color="primary"
                  onClick={handleNextPatient}
                  disabled={processing || !queueData?.queue.length}
                >
                  {processing ? <CircularProgress size={20} /> : '👨‍⚕️ Next Patient'}
                </Button>
              </Box>
            </Box>

            {message && (
              <Alert severity={message.type} sx={{ mb: 2 }}>
                {message.text}
              </Alert>
            )}

            {/* Queue Statistics */}
            <Box sx={{ display: 'flex', gap: 3, mb: 2 }}>
              <Box>
                <Typography variant="h6" color="primary">
                  {queueData?.total_patients || 0}
                </Typography>
                <Typography variant="body2" color="textSecondary">
                  Total in Queue
                </Typography>
              </Box>
              <Box>
                <Typography variant="h6" color="warning.main">
                  {queueData?.average_wait_time || 'N/A'}
                </Typography>
                <Typography variant="body2" color="textSecondary">
                  Average Wait
                </Typography>
              </Box>
              <Box>
                <Chip 
                  label={queueData?.rl_optimized ? 'RL Active' : 'Manual Mode'} 
                  color={queueData?.rl_optimized ? 'success' : 'warning'}
                />
              </Box>
            </Box>
          </CardContent>
        </Card>

        {/* Next Patient Card */}
        {queueData?.next_patient && (
          <Card sx={{ bgcolor: 'primary.50' }}>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                🎯 Next Patient
              </Typography>
              <Box sx={{ display: 'flex', gap: 2, alignItems: 'center' }}>
                <Typography variant="h5">
                  {queueData.next_patient.name}
                </Typography>
                <Chip 
                  label={queueData.next_patient.appointment_type}
                  color={getAppointmentTypeColor(queueData.next_patient.appointment_type)}
                />
                {queueData.next_patient.is_emergency && (
                  <Chip label="EMERGENCY" color="error" />
                )}
                <Chip 
                  label={`Priority ${queueData.next_patient.priority}`}
                  color={getPriorityColor(queueData.next_patient.priority)}
                />
              </Box>
              <Typography variant="body2" color="textSecondary" sx={{ mt: 1 }}>
                Age: {queueData.next_patient.age} | Phone: {queueData.next_patient.phone}
              </Typography>
            </CardContent>
          </Card>
        )}

        {/* Queue Table */}
        <Card>
          <CardContent>
            <Typography variant="h6" gutterBottom>
              Current Queue ({queueData?.queue.length || 0} patients)
            </Typography>
            
            {queueData?.queue && queueData.queue.length > 0 ? (
              <TableContainer component={Paper}>
                <Table>
                  <TableHead>
                    <TableRow>
                      <TableCell>Position</TableCell>
                      <TableCell>Patient</TableCell>
                      <TableCell>Age/Gender</TableCell>
                      <TableCell>Type</TableCell>
                      <TableCell>Priority</TableCell>
                      <TableCell>Emergency</TableCell>
                      <TableCell>Est. Wait</TableCell>
                      <TableCell>In Queue</TableCell>
                      <TableCell>Contact</TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {queueData.queue.map((patient, index) => (
                      <TableRow key={patient.patient_id}>
                        <TableCell>
                          <Typography variant="h6" color="primary">
                            #{patient.current_position || index + 1}
                          </Typography>
                        </TableCell>
                        <TableCell>
                          <Typography fontWeight="bold">
                            {patient.name}
                          </Typography>
                          {patient.symptoms && (
                            <Typography variant="caption" color="textSecondary">
                              {patient.symptoms.substring(0, 50)}...
                            </Typography>
                          )}
                        </TableCell>
                        <TableCell>
                          {patient.age}y / {patient.gender}
                        </TableCell>
                        <TableCell>
                          <Chip 
                            label={patient.appointment_type}
                            color={getAppointmentTypeColor(patient.appointment_type)}
                            size="small"
                          />
                        </TableCell>
                        <TableCell>
                          <Chip 
                            label={patient.priority}
                            color={getPriorityColor(patient.priority)}
                            size="small"
                          />
                        </TableCell>
                        <TableCell>
                          {patient.is_emergency ? (
                            <Chip label="YES" color="error" size="small" />
                          ) : (
                            <Chip label="No" color="default" size="small" />
                          )}
                        </TableCell>
                        <TableCell>
                          {patient.estimated_wait} min
                        </TableCell>
                        <TableCell>
                          <Typography variant="body2">
                            {new Date(patient.queue_timestamp).toLocaleTimeString()}
                          </Typography>
                        </TableCell>
                        <TableCell>
                          <Typography variant="body2">
                            {patient.phone}
                          </Typography>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </TableContainer>
            ) : (
              <Alert severity="info">
                Queue is empty. Patients will appear here when they book appointments.
              </Alert>
            )}
          </CardContent>
        </Card>

        {/* System Status */}
        <Card>
          <CardContent>
            <Typography variant="h6" gutterBottom>
              System Status
            </Typography>
            <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap' }}>
              <Chip 
                label={`RL Optimization: ${queueData?.rl_optimized ? 'Active' : 'Inactive'}`}
                color={queueData?.rl_optimized ? 'success' : 'warning'}
              />
              <Chip 
                label={`Last Updated: ${queueData?.last_updated ? new Date(queueData.last_updated).toLocaleTimeString() : 'Unknown'}`}
                color="info"
              />
              <Chip 
                label={`Total Patients: ${queueData?.total_patients || 0}`}
                color="primary"
              />
            </Box>
          </CardContent>
        </Card>
      </Stack>
    </Box>
  );
};

export default QueueManagementPage;
