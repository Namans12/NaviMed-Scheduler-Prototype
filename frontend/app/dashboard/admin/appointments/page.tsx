import DoctorAdminAppointments from '../../../../components/appointments/DoctorAdminAppointments';
import ProtectedRoute from '../../../../components/common/ProtectedRoute';

export default function AdminAppointmentsPage() {
  return (
    <ProtectedRoute allowedRoles={['admin']}>
      <DoctorAdminAppointments role="admin" />
    </ProtectedRoute>
  );
} 