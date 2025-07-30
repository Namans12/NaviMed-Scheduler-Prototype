"use client";
import React from 'react';
import { Grid, Card, CardContent, Typography, Box } from '@mui/material';
import { TrendingUp, TrendingDown, People, Schedule } from '@mui/icons-material';

interface StatsCardProps {
  title: string;
  value: string | number;
  change?: number;
  icon?: React.ReactNode;
  color?: string;
}

function StatsCard({ title, value, change, icon, color = '#1976d2' }: StatsCardProps) {
  return (
    <Card elevation={2} sx={{ height: '100%' }}>
      <CardContent>
        <Box display="flex" alignItems="center" justifyContent="space-between">
          <Box>
            <Typography color="textSecondary" gutterBottom variant="body2">
              {title}
            </Typography>
            <Typography variant="h4" component="div" sx={{ fontWeight: 'bold', color }}>
              {value}
            </Typography>
            {change !== undefined && (
              <Box display="flex" alignItems="center" mt={1}>
                {change >= 0 ? (
                  <TrendingUp sx={{ color: 'success.main', fontSize: 16, mr: 0.5 }} />
                ) : (
                  <TrendingDown sx={{ color: 'error.main', fontSize: 16, mr: 0.5 }} />
                )}
                <Typography 
                  variant="body2" 
                  color={change >= 0 ? 'success.main' : 'error.main'}
                >
                  {Math.abs(change)}% from last month
                </Typography>
              </Box>
            )}
          </Box>
          {icon && (
            <Box 
              sx={{ 
                backgroundColor: `${color}20`, 
                borderRadius: '50%', 
                p: 1,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}
            >
              {React.cloneElement(icon as React.ReactElement, { 
                sx: { color, fontSize: 32 } 
              })}
            </Box>
          )}
        </Box>
      </CardContent>
    </Card>
  );
}

interface StatsCardsProps {
  totalAppointments: number;
  completedAppointments: number;
  noShowRate: number;
  averageWaitTime: number;
}

export default function StatsCards({ 
  totalAppointments, 
  completedAppointments, 
  noShowRate, 
  averageWaitTime 
}: StatsCardsProps) {
  return (
    <Grid container spacing={3} sx={{ mb: 3 }}>
      <Grid item xs={12} sm={6} md={3}>
        <StatsCard
          title="Total Appointments"
          value={totalAppointments}
          change={5.2}
          icon={<People />}
          color="#1976d2"
        />
      </Grid>
      <Grid item xs={12} sm={6} md={3}>
        <StatsCard
          title="Completed"
          value={completedAppointments}
          change={3.1}
          icon={<Schedule />}
          color="#2e7d32"
        />
      </Grid>
      <Grid item xs={12} sm={6} md={3}>
        <StatsCard
          title="No-Show Rate"
          value={`${noShowRate.toFixed(1)}%`}
          change={-2.5}
          icon={<TrendingDown />}
          color="#ed6c02"
        />
      </Grid>
      <Grid item xs={12} sm={6} md={3}>
        <StatsCard
          title="Avg Wait Time"
          value={`${averageWaitTime.toFixed(1)} min`}
          change={-1.8}
          icon={<Schedule />}
          color="#9c27b0"
        />
      </Grid>
    </Grid>
  );
} 