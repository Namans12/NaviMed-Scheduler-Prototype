"use client"
import { createContext, useState, useContext, ReactNode } from 'react';

type UserRole = 'patient' | 'doctor' | 'admin' | null;

interface UserRoleContextType {
  role: UserRole;
  setRole: (role: UserRole) => void;
}

export const UserRoleContext = createContext<UserRoleContextType>({
  role: null,
  setRole: () => {},
});

export function UserRoleProvider({ children }: { children: ReactNode }) {
  const [role, setRole] = useState<UserRole>(null);

  return (
    <UserRoleContext.Provider value={{ role, setRole }}>
      {children}
    </UserRoleContext.Provider>
  );
} 