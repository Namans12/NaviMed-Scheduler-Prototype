import api from './api';

export interface AnalyticsData {
  total_appointments: number;
  completed_appointments: number;
  cancelled_appointments: number;
  no_show_rate: number;
  average_wait_time: number;
  doctor_workload: Array<{
    doctor_id: number;
    doctor_name: string;
    appointments_count: number;
    completed_count: number;
    no_show_count: number;
  }>;
  appointment_trends: Array<{
    date: string;
    appointments: number;
    completed: number;
    cancelled: number;
  }>;
  appointment_types: Array<{
    type: string;
    count: number;
  }>;
}

export interface DoctorAnalytics {
  doctor_id: number;
  total_appointments: number;
  completed_appointments: number;
  cancelled_appointments: number;
  no_show_rate: number;
  average_wait_time: number;
  monthly_trends: Array<{
    month: string;
    appointments: number;
    completed: number;
  }>;
  appointment_types: Array<{
    type: string;
    count: number;
  }>;
}

export async function getSystemAnalytics(): Promise<AnalyticsData> {
  const response = await api.get('/analytics/system');
  return response.data;
}

export async function getDoctorAnalytics(doctorId?: number): Promise<DoctorAnalytics> {
  const url = doctorId ? `/analytics/doctor/${doctorId}` : '/analytics/doctor';
  const response = await api.get(url);
  return response.data;
}

export async function getPatientAnalytics(patientId: number) {
  const response = await api.get(`/analytics/patient/${patientId}`);
  return response.data;
} 