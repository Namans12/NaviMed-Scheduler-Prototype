import api from './api';

export interface User {
  id: number;
  username: string;
  email: string;
  role: 'patient' | 'doctor' | 'admin';
  first_name: string;
  last_name: string;
  is_active: boolean;
  created_at: string;
  last_login?: string;
}

export interface CreateUserData {
  username: string;
  email: string;
  password: string;
  role: 'patient' | 'doctor' | 'admin';
  first_name: string;
  last_name: string;
}

export interface UpdateUserData {
  email?: string;
  first_name?: string;
  last_name?: string;
  role?: 'patient' | 'doctor' | 'admin';
  is_active?: boolean;
}

export async function getUsers(): Promise<User[]> {
  const response = await api.get('/users/');
  return response.data;
}

export async function getUser(userId: number): Promise<User> {
  const response = await api.get(`/users/${userId}`);
  return response.data;
}

export async function createUser(userData: CreateUserData): Promise<User> {
  const response = await api.post('/users/', userData);
  return response.data;
}

export async function updateUser(userId: number, userData: UpdateUserData): Promise<User> {
  const response = await api.put(`/users/${userId}`, userData);
  return response.data;
}

export async function deleteUser(userId: number): Promise<void> {
  await api.delete(`/users/${userId}`);
}

export async function deactivateUser(userId: number): Promise<User> {
  const response = await api.patch(`/users/${userId}/deactivate`);
  return response.data;
}

export async function activateUser(userId: number): Promise<User> {
  const response = await api.patch(`/users/${userId}/activate`);
  return response.data;
} 