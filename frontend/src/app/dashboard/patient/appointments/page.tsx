import PatientAppointments from '../../../../components/appointments/PatientAppointments';
import ProtectedRoute from '../../../../components/common/ProtectedRoute';

export default function PatientAppointmentsPage() {
  return (
    <ProtectedRoute allowedRoles={['patient']}>
      <PatientAppointments />
    </ProtectedRoute>
  );
} 