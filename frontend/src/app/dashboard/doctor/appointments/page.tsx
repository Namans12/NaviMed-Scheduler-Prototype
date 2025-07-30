import DoctorAdminAppointments from '../../../../components/appointments/DoctorAdminAppointments';
import ProtectedRoute from '../../../../components/common/ProtectedRoute';

export default function DoctorAppointmentsPage() {
  return (
    <ProtectedRoute allowedRoles={['doctor']}>
      <DoctorAdminAppointments role="doctor" />
    </ProtectedRoute>
  );
} 