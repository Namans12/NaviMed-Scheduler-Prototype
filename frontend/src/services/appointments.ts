import api from './api';

export async function getAppointments() {
  return api.get('/appointments/');
}

export async function createAppointment(data: any) {
  return api.post('/appointments/', data);
}

export async function updateAppointment(id: number, data: any) {
  return api.put(`/appointments/${id}/`, data);
}

export async function deleteAppointment(id: number) {
  return api.delete(`/appointments/${id}/`);
}

export async function getSmartRecommendation(data: any) {
  return api.post('/scheduling/recommend', data);
} 