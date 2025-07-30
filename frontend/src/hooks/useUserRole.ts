import { useContext } from 'react';
import { UserRoleContext } from '../context/UserRoleContext';

export function useUserRole() {
  return useContext(UserRoleContext);
} 