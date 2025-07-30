import api from './api';

export async function login(email: string, password: string) {
  const formData = new URLSearchParams();
  formData.append('email', email);
  formData.append('password', password);
  
  return api.post('/auth/login', formData, {
    headers: {
      'Content-Type': 'application/x-www-form-urlencoded',
    },
  });
}

export async function logout() {
  return api.post('/auth/logout');
} 