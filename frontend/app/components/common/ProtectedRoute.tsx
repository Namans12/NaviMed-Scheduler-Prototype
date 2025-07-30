"use client";
import React, { useEffect } from 'react';
import { useAuth } from '../../hooks/useAuth';
import { useUserRole } from '../../hooks/useUserRole';
import { useRouter, usePathname } from 'next/navigation';

const roleToDashboard = {
  patient: '/dashboard/patient',
  doctor: '/dashboard/doctor',
  admin: '/dashboard/admin',
};

export default function ProtectedRoute({ allowedRoles, children }: { allowedRoles: string[]; children: React.ReactNode }) {
  const { user } = useAuth();
  const { role } = useUserRole();
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    if (!user || !role) {
      router.replace('/auth');
      return;
    }
    if (!allowedRoles.includes(role)) {
      // Redirect to their dashboard if they try to access a forbidden page
      router.replace(roleToDashboard[role as keyof typeof roleToDashboard]);
    }
  }, [user, role, allowedRoles, router, pathname]);

  if (!user || !role || !allowedRoles.includes(role)) {
    return null;
  }
  return <>{children}</>;
} 