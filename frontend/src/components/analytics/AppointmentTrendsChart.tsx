"use client";
import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { Paper, Typography, Box } from '@mui/material';

interface AppointmentTrendsChartProps {
  data: Array<{
    date: string;
    appointments: number;
    completed: number;
    cancelled: number;
  }>;
  title?: string;
}

export default function AppointmentTrendsChart({ data, title = "Appointment Trends" }: AppointmentTrendsChartProps) {
  return (
    <Paper elevation={2} sx={{ p: 3, height: 400 }}>
      <Typography variant="h6" gutterBottom>
        {title}
      </Typography>
      <Box sx={{ height: 320 }}>
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis 
              dataKey="date" 
              tick={{ fontSize: 12 }}
              angle={-45}
              textAnchor="end"
              height={80}
            />
            <YAxis tick={{ fontSize: 12 }} />
            <Tooltip />
            <Legend />
            <Line 
              type="monotone" 
              dataKey="appointments" 
              stroke="#8884d8" 
              strokeWidth={2}
              name="Total Appointments"
            />
            <Line 
              type="monotone" 
              dataKey="completed" 
              stroke="#82ca9d" 
              strokeWidth={2}
              name="Completed"
            />
            <Line 
              type="monotone" 
              dataKey="cancelled" 
              stroke="#ff7300" 
              strokeWidth={2}
              name="Cancelled"
            />
          </LineChart>
        </ResponsiveContainer>
      </Box>
    </Paper>
  );
} 