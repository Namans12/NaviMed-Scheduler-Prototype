"use client";
import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { Paper, Typography, Box } from '@mui/material';

interface DoctorWorkloadChartProps {
  data: Array<{
    doctor_id: number;
    doctor_name: string;
    appointments_count: number;
    completed_count: number;
    no_show_count: number;
  }>;
  title?: string;
}

export default function DoctorWorkloadChart({ data, title = "Doctor Workload" }: DoctorWorkloadChartProps) {
  return (
    <Paper elevation={2} sx={{ p: 3, height: 400 }}>
      <Typography variant="h6" gutterBottom>
        {title}
      </Typography>
      <Box sx={{ height: 320 }}>
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis 
              dataKey="doctor_name" 
              tick={{ fontSize: 12 }}
              angle={-45}
              textAnchor="end"
              height={80}
            />
            <YAxis tick={{ fontSize: 12 }} />
            <Tooltip />
            <Legend />
            <Bar dataKey="appointments_count" fill="#8884d8" name="Total Appointments" />
            <Bar dataKey="completed_count" fill="#82ca9d" name="Completed" />
            <Bar dataKey="no_show_count" fill="#ff7300" name="No Shows" />
          </BarChart>
        </ResponsiveContainer>
      </Box>
    </Paper>
  );
} 