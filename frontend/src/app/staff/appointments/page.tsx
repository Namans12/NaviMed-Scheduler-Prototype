"use client"

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { motion } from 'framer-motion'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Calendar } from '@/components/ui/calendar'
import { 
  ArrowLeft,
  Calendar as CalendarIcon,
  Clock,
  User,
  Stethoscope,
  Plus,
  Search,
  Filter,
  Eye,
  Edit,
  Trash2,
  CheckCircle,
  XCircle,
  AlertTriangle,
  Clock as ClockIcon,
  Users as UsersIcon,
  TrendingUp,
  TrendingDown,
  Minus,
  Download,
  Share2,
  Bell,
  MapPin,
  Phone,
  Mail,
  FileText,
  Pill,
  Activity,
  Heart,
  Zap,
  Shield,
  Info,
  Calendar as CalendarIcon2,
  Clock as ClockIcon2,
  User as UserIcon2,
  Stethoscope as StethoscopeIcon2,
  Plus as PlusIcon2,
  Search as SearchIcon2,
  Filter as FilterIcon2,
  Eye as EyeIcon2,
  Edit as EditIcon2,
  Trash2 as Trash2Icon2,
  CheckCircle as CheckCircleIcon2,
  XCircle as XCircleIcon2,
  AlertTriangle as AlertTriangleIcon2,
  Clock as ClockIcon3,
  Users as UsersIcon2,
  TrendingUp as TrendingUpIcon2,
  TrendingDown as TrendingDownIcon2,
  Minus as MinusIcon2,
  Download as DownloadIcon2,
  Share2 as Share2Icon2,
  Bell as BellIcon2,
  MapPin as MapPinIcon2,
  Phone as PhoneIcon2,
  Mail as MailIcon2,
  FileText as FileTextIcon2,
  Pill as PillIcon2,
  Activity as ActivityIcon2,
  Heart as HeartIcon2,
  Zap as ZapIcon2,
  Shield as ShieldIcon2,
  Info as InfoIcon2
} from 'lucide-react'
import { format, addDays, startOfWeek, endOfWeek, eachDayOfInterval } from 'date-fns'
import { toast } from 'react-hot-toast'

interface Appointment {
  id: number
  patient_id: number
  patient_name: string
  patient_email: string
  patient_phone: string
  doctor_id: number
  doctor_name: string
  appointment_date: string
  appointment_time: string
  appointment_type: string
  status: 'scheduled' | 'confirmed' | 'completed' | 'cancelled' | 'no-show'
  priority: 'low' | 'medium' | 'high' | 'emergency'
  duration: number
  notes?: string
  symptoms?: string
  diagnosis?: string
  treatment?: string
  follow_up_date?: string
}

interface AppointmentStats {
  total_appointments: number
  today_appointments: number
  completed_today: number
  cancelled_today: number
  no_shows_today: number
  upcoming_this_week: number
  average_duration: number
  completion_rate: number
  top_appointment_types: { type: string; count: number }[]
  doctor_workload: { doctor: string; appointments: number }[]
}

export default function StaffAppointmentsPage() {
  const router = useRouter()
  const [user, setUser] = useState<any>(null)
  const [appointments, setAppointments] = useState<Appointment[]>([])
  const [filteredAppointments, setFilteredAppointments] = useState<Appointment[]>([])
  const [stats, setStats] = useState<AppointmentStats | null>(null)
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState('')
  const [filterStatus, setFilterStatus] = useState('all')
  const [filterPriority, setFilterPriority] = useState('all')
  const [selectedDate, setSelectedDate] = useState<Date>(new Date())
  const [selectedAppointment, setSelectedAppointment] = useState<Appointment | null>(null)
  const [activeTab, setActiveTab] = useState('overview')
  const [viewMode, setViewMode] = useState<'list' | 'calendar'>('list')

  // Mock data - in real app, this would come from API
  const mockAppointments: Appointment[] = [
    {
      id: 1,
      patient_id: 1,
      patient_name: 'Jane Doe',
      patient_email: 'jane.doe@email.com',
      patient_phone: '+1 (555) 123-4567',
      doctor_id: 1,
      doctor_name: 'Dr. Sarah Smith',
      appointment_date: '2024-01-20',
      appointment_time: '09:00',
      appointment_type: 'Consultation',
      status: 'confirmed',
      priority: 'medium',
      duration: 30,
      notes: 'Follow-up for diabetes management',
      symptoms: 'Increased thirst, frequent urination'
    },
    {
      id: 2,
      patient_id: 2,
      patient_name: 'John Smith',
      patient_email: 'john.smith@email.com',
      patient_phone: '+1 (555) 234-5678',
      doctor_id: 2,
      doctor_name: 'Dr. Michael Johnson',
      appointment_date: '2024-01-20',
      appointment_time: '10:30',
      appointment_type: 'Emergency',
      status: 'scheduled',
      priority: 'emergency',
      duration: 45,
      notes: 'Chest pain and shortness of breath',
      symptoms: 'Chest pain, shortness of breath, anxiety'
    },
    {
      id: 3,
      patient_id: 3,
      patient_name: 'Maria Garcia',
      patient_email: 'maria.garcia@email.com',
      patient_phone: '+1 (555) 345-6789',
      doctor_id: 1,
      doctor_name: 'Dr. Sarah Smith',
      appointment_date: '2024-01-20',
      appointment_time: '14:00',
      appointment_type: 'Follow-up',
      status: 'scheduled',
      priority: 'low',
      duration: 20,
      notes: 'Routine check-up',
      symptoms: 'None reported'
    },
    {
      id: 4,
      patient_id: 4,
      patient_name: 'Robert Wilson',
      patient_email: 'robert.wilson@email.com',
      patient_phone: '+1 (555) 456-7890',
      doctor_id: 3,
      doctor_name: 'Dr. Emily Davis',
      appointment_date: '2024-01-21',
      appointment_time: '11:00',
      appointment_type: 'Procedure',
      status: 'scheduled',
      priority: 'high',
      duration: 60,
      notes: 'Minor surgical procedure',
      symptoms: 'Chronic pain in right knee'
    }
  ]

  const mockStats: AppointmentStats = {
    total_appointments: 156,
    today_appointments: 12,
    completed_today: 8,
    cancelled_today: 1,
    no_shows_today: 1,
    upcoming_this_week: 45,
    average_duration: 32.5,
    completion_rate: 94.2,
    top_appointment_types: [
      { type: 'Consultation', count: 45 },
      { type: 'Follow-up', count: 38 },
      { type: 'Emergency', count: 12 },
      { type: 'Procedure', count: 8 },
      { type: 'Routine Checkup', count: 53 }
    ],
    doctor_workload: [
      { doctor: 'Dr. Sarah Smith', appointments: 25 },
      { doctor: 'Dr. Michael Johnson', appointments: 18 },
      { doctor: 'Dr. Emily Davis', appointments: 15 },
      { doctor: 'Dr. James Wilson', appointments: 12 }
    ]
  }

  useEffect(() => {
    const userData = localStorage.getItem('user')
    if (userData) {
      const parsedUser = JSON.parse(userData)
      if (parsedUser.role !== 'admin' && parsedUser.role !== 'doctor') {
        router.push('/auth/role-selection')
        return
      }
      setUser(parsedUser)
    }
    
    // Simulate API call
    setTimeout(() => {
      setAppointments(mockAppointments)
      setFilteredAppointments(mockAppointments)
      setStats(mockStats)
      setLoading(false)
    }, 1000)
  }, [router])

  useEffect(() => {
    const filtered = appointments.filter(appointment => {
      const matchesSearch = appointment.patient_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           appointment.doctor_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           appointment.appointment_type.toLowerCase().includes(searchTerm.toLowerCase())
      const matchesStatus = filterStatus === 'all' || appointment.status === filterStatus
      const matchesPriority = filterPriority === 'all' || appointment.priority === filterPriority
      return matchesSearch && matchesStatus && matchesPriority
    })
    setFilteredAppointments(filtered)
  }, [appointments, searchTerm, filterStatus, filterPriority])

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'scheduled':
        return 'bg-blue-100 text-blue-800'
      case 'confirmed':
        return 'bg-green-100 text-green-800'
      case 'completed':
        return 'bg-emerald-100 text-emerald-800'
      case 'cancelled':
        return 'bg-red-100 text-red-800'
      case 'no-show':
        return 'bg-orange-100 text-orange-800'
      default:
        return 'bg-gray-100 text-gray-800'
    }
  }

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'low':
        return 'bg-green-100 text-green-800'
      case 'medium':
        return 'bg-yellow-100 text-yellow-800'
      case 'high':
        return 'bg-orange-100 text-orange-800'
      case 'emergency':
        return 'bg-red-100 text-red-800'
      default:
        return 'bg-gray-100 text-gray-800'
    }
  }

  const getTodayAppointments = () => {
    const today = format(new Date(), 'yyyy-MM-dd')
    return appointments.filter(apt => apt.appointment_date === today)
  }

  const getUpcomingAppointments = () => {
    const today = new Date()
    const nextWeek = addDays(today, 7)
    return appointments.filter(apt => {
      const aptDate = new Date(apt.appointment_date)
      return aptDate >= today && aptDate <= nextWeek
    })
  }

  const handleAppointmentClick = (appointment: Appointment) => {
    setSelectedAppointment(appointment)
  }

  const handleStatusChange = (appointmentId: number, newStatus: string) => {
    setAppointments(prev => prev.map(apt => 
      apt.id === appointmentId ? { ...apt, status: newStatus as any } : apt
    ))
    toast.success(`Appointment status updated to ${newStatus}`)
  }

  const handleScheduleAppointment = () => {
    toast.success('Schedule appointment functionality coming soon!')
  }

  const handleExportAppointments = () => {
    toast.success('Appointment data exported successfully!')
  }

  const getWeekDays = () => {
    const start = startOfWeek(selectedDate)
    const end = endOfWeek(selectedDate)
    return eachDayOfInterval({ start, end })
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 flex items-center justify-center">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-blue-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-blue-700 text-lg font-medium">Loading appointment data...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-sm border-b border-gray-200">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Button variant="ghost" onClick={() => router.back()}>
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back
              </Button>
              <div>
                <h1 className="text-2xl font-bold text-gray-900">Appointment Management</h1>
                <p className="text-gray-600">Schedule and manage patient appointments</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Button variant="outline" size="sm" onClick={handleExportAppointments}>
                <DownloadIcon2 className="w-4 h-4 mr-2" />
                Export
              </Button>
              <Button onClick={handleScheduleAppointment}>
                <PlusIcon2 className="w-4 h-4 mr-2" />
                Schedule Appointment
              </Button>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-6 py-8">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="appointments">All Appointments</TabsTrigger>
            <TabsTrigger value="calendar">Calendar</TabsTrigger>
            <TabsTrigger value="analytics">Analytics</TabsTrigger>
          </TabsList>

          {/* Overview Tab */}
          <TabsContent value="overview" className="space-y-6">
            {/* Stats Cards */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="grid md:grid-cols-2 lg:grid-cols-4 gap-6"
            >
              <Card className="bg-white/80 backdrop-blur-sm border-0">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-gray-600">Today's Appointments</p>
                      <p className="text-2xl font-bold text-gray-900">{stats?.today_appointments}</p>
                    </div>
                    <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                      <CalendarIcon className="w-6 h-6 text-blue-600" />
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-white/80 backdrop-blur-sm border-0">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-gray-600">Completed Today</p>
                      <p className="text-2xl font-bold text-gray-900">{stats?.completed_today}</p>
                    </div>
                    <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
                      <CheckCircleIcon2 className="w-6 h-6 text-green-600" />
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-white/80 backdrop-blur-sm border-0">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-gray-600">This Week</p>
                      <p className="text-2xl font-bold text-gray-900">{stats?.upcoming_this_week}</p>
                    </div>
                    <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center">
                      <TrendingUpIcon2 className="w-6 h-6 text-purple-600" />
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-white/80 backdrop-blur-sm border-0">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-gray-600">Completion Rate</p>
                      <p className="text-2xl font-bold text-gray-900">{stats?.completion_rate}%</p>
                    </div>
                    <div className="w-12 h-12 bg-emerald-100 rounded-full flex items-center justify-center">
                      <ActivityIcon2 className="w-6 h-6 text-emerald-600" />
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            {/* Today's Schedule */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
            >
              <Card className="bg-white/80 backdrop-blur-sm border-0">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <ClockIcon3 className="w-5 h-5 text-blue-500" />
                    Today's Schedule
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {getTodayAppointments().map((appointment) => (
                      <div
                        key={appointment.id}
                        className="flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:bg-gray-50 cursor-pointer transition-colors"
                        onClick={() => handleAppointmentClick(appointment)}
                      >
                        <div className="flex items-center gap-4">
                          <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                            <ClockIcon className="w-6 h-6 text-blue-600" />
                          </div>
                          <div>
                            <h4 className="font-medium text-gray-900">{appointment.patient_name}</h4>
                            <p className="text-sm text-gray-600">{appointment.appointment_type} with {appointment.doctor_name}</p>
                            <p className="text-xs text-gray-500">{appointment.appointment_time} • {appointment.duration} min</p>
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          <Badge className={getStatusColor(appointment.status)}>
                            {appointment.status}
                          </Badge>
                          <Badge className={getPriorityColor(appointment.priority)}>
                            {appointment.priority}
                          </Badge>
                        </div>
                      </div>
                    ))}
                    {getTodayAppointments().length === 0 && (
                      <div className="text-center py-8 text-gray-500">
                        <CalendarIcon className="w-12 h-12 mx-auto mb-4 text-gray-300" />
                        <p>No appointments scheduled for today</p>
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            {/* Upcoming Appointments */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              <Card className="bg-white/80 backdrop-blur-sm border-0">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <TrendingUpIcon2 className="w-5 h-5 text-blue-500" />
                    Upcoming This Week
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {getUpcomingAppointments().slice(0, 5).map((appointment) => (
                      <div
                        key={appointment.id}
                        className="flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:bg-gray-50 cursor-pointer transition-colors"
                        onClick={() => handleAppointmentClick(appointment)}
                      >
                        <div className="flex items-center gap-4">
                          <div className="w-10 h-10 bg-purple-100 rounded-full flex items-center justify-center">
                            <UserIcon2 className="w-5 h-5 text-purple-600" />
                          </div>
                          <div>
                            <h4 className="font-medium text-gray-900">{appointment.patient_name}</h4>
                            <p className="text-sm text-gray-600">{format(new Date(appointment.appointment_date), 'MMM dd, yyyy')} at {appointment.appointment_time}</p>
                            <p className="text-xs text-gray-500">{appointment.appointment_type}</p>
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          <Badge className={getStatusColor(appointment.status)}>
                            {appointment.status}
                          </Badge>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </TabsContent>

          {/* Appointments Tab */}
          <TabsContent value="appointments" className="space-y-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <Card className="bg-white/80 backdrop-blur-sm border-0">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div>
                      <CardTitle className="flex items-center gap-2">
                        <CalendarIcon className="w-5 h-5 text-blue-500" />
                        All Appointments
                      </CardTitle>
                      <CardDescription>Manage and view all scheduled appointments</CardDescription>
                    </div>
                    <div className="flex items-center gap-2">
                      <Button
                        variant={viewMode === 'list' ? 'default' : 'outline'}
                        size="sm"
                        onClick={() => setViewMode('list')}
                      >
                        List
                      </Button>
                      <Button
                        variant={viewMode === 'calendar' ? 'default' : 'outline'}
                        size="sm"
                        onClick={() => setViewMode('calendar')}
                      >
                        Calendar
                      </Button>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  {/* Search and Filters */}
                  <div className="flex gap-4 mb-6">
                    <div className="flex-1 relative">
                      <SearchIcon2 className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                      <Input
                        placeholder="Search appointments by patient, doctor, or type..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="pl-10"
                      />
                    </div>
                    <select
                      value={filterStatus}
                      onChange={(e) => setFilterStatus(e.target.value)}
                      className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      <option value="all">All Status</option>
                      <option value="scheduled">Scheduled</option>
                      <option value="confirmed">Confirmed</option>
                      <option value="completed">Completed</option>
                      <option value="cancelled">Cancelled</option>
                      <option value="no-show">No Show</option>
                    </select>
                    <select
                      value={filterPriority}
                      onChange={(e) => setFilterPriority(e.target.value)}
                      className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      <option value="all">All Priorities</option>
                      <option value="low">Low</option>
                      <option value="medium">Medium</option>
                      <option value="high">High</option>
                      <option value="emergency">Emergency</option>
                    </select>
                  </div>

                  {/* Appointments List */}
                  <div className="space-y-4">
                    {filteredAppointments.map((appointment) => (
                      <div
                        key={appointment.id}
                        className="p-6 border border-gray-200 rounded-lg bg-white hover:shadow-md transition-shadow cursor-pointer"
                        onClick={() => handleAppointmentClick(appointment)}
                      >
                        <div className="flex items-start justify-between">
                          <div className="flex items-center gap-4">
                            <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                              <UserIcon2 className="w-6 h-6 text-blue-600" />
                            </div>
                            <div>
                              <h4 className="text-lg font-semibold text-gray-900">{appointment.patient_name}</h4>
                              <p className="text-sm text-gray-600">{appointment.patient_email}</p>
                              <p className="text-sm text-gray-600">{appointment.patient_phone}</p>
                              <div className="flex items-center gap-2 mt-2">
                                <span className="text-xs text-gray-500">
                                  {format(new Date(appointment.appointment_date), 'MMM dd, yyyy')}
                                </span>
                                <span className="text-xs text-gray-500">•</span>
                                <span className="text-xs text-gray-500">{appointment.appointment_time}</span>
                                <span className="text-xs text-gray-500">•</span>
                                <span className="text-xs text-gray-500">{appointment.duration} min</span>
                              </div>
                            </div>
                          </div>
                          <div className="flex items-center gap-2">
                            <Badge className={getStatusColor(appointment.status)}>
                              {appointment.status}
                            </Badge>
                            <Badge className={getPriorityColor(appointment.priority)}>
                              {appointment.priority}
                            </Badge>
                          </div>
                        </div>

                        <div className="mt-4 pt-4 border-t border-gray-200">
                          <div className="grid md:grid-cols-3 gap-4">
                            <div>
                              <h5 className="font-medium text-gray-900 mb-1">Doctor</h5>
                              <p className="text-sm text-gray-600">{appointment.doctor_name}</p>
                            </div>
                            <div>
                              <h5 className="font-medium text-gray-900 mb-1">Type</h5>
                              <p className="text-sm text-gray-600">{appointment.appointment_type}</p>
                            </div>
                            <div>
                              <h5 className="font-medium text-gray-900 mb-1">Notes</h5>
                              <p className="text-sm text-gray-600">{appointment.notes || 'No notes'}</p>
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </TabsContent>

          {/* Calendar Tab */}
          <TabsContent value="calendar" className="space-y-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <Card className="bg-white/80 backdrop-blur-sm border-0">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <CalendarIcon2 className="w-5 h-5 text-blue-500" />
                    Calendar View
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid lg:grid-cols-3 gap-6">
                    {/* Calendar */}
                    <div className="lg:col-span-2">
                      <Calendar
                        mode="single"
                        selected={selectedDate}
                        onSelect={(date) => date && setSelectedDate(date)}
                        className="rounded-md border"
                      />
                    </div>

                    {/* Day Schedule */}
                    <div>
                      <h4 className="font-medium text-gray-900 mb-4">
                        Schedule for {format(selectedDate, 'MMMM dd, yyyy')}
                      </h4>
                      <div className="space-y-3">
                        {appointments
                          .filter(apt => apt.appointment_date === format(selectedDate, 'yyyy-MM-dd'))
                          .sort((a, b) => a.appointment_time.localeCompare(b.appointment_time))
                          .map((appointment) => (
                            <div
                              key={appointment.id}
                              className="p-3 border border-gray-200 rounded-lg hover:bg-gray-50 cursor-pointer transition-colors"
                              onClick={() => handleAppointmentClick(appointment)}
                            >
                              <div className="flex items-center justify-between">
                                <div>
                                  <p className="font-medium text-gray-900">{appointment.appointment_time}</p>
                                  <p className="text-sm text-gray-600">{appointment.patient_name}</p>
                                  <p className="text-xs text-gray-500">{appointment.appointment_type}</p>
                                </div>
                                <Badge className={getStatusColor(appointment.status)}>
                                  {appointment.status}
                                </Badge>
                              </div>
                            </div>
                          ))}
                        {appointments.filter(apt => apt.appointment_date === format(selectedDate, 'yyyy-MM-dd')).length === 0 && (
                          <div className="text-center py-8 text-gray-500">
                            <CalendarIcon className="w-8 h-8 mx-auto mb-2 text-gray-300" />
                            <p className="text-sm">No appointments scheduled</p>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </TabsContent>

          {/* Analytics Tab */}
          <TabsContent value="analytics" className="space-y-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <Card className="bg-white/80 backdrop-blur-sm border-0">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <TrendingUpIcon2 className="w-5 h-5 text-blue-500" />
                    Appointment Analytics
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid md:grid-cols-2 gap-6">
                    {/* Top Appointment Types */}
                    <div>
                      <h4 className="font-medium text-gray-900 mb-4">Top Appointment Types</h4>
                      <div className="space-y-3">
                        {stats?.top_appointment_types.map((type, index) => (
                          <div key={type.type} className="flex items-center justify-between">
                            <div className="flex items-center gap-3">
                              <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                                <span className="text-sm font-medium text-blue-600">{index + 1}</span>
                              </div>
                              <span className="font-medium text-gray-900">{type.type}</span>
                            </div>
                            <Badge variant="outline">{type.count} appointments</Badge>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Doctor Workload */}
                    <div>
                      <h4 className="font-medium text-gray-900 mb-4">Doctor Workload</h4>
                      <div className="space-y-3">
                        {stats?.doctor_workload.map((doctor, index) => (
                          <div key={doctor.doctor} className="flex items-center justify-between">
                            <div className="flex items-center gap-3">
                              <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
                                <span className="text-sm font-medium text-green-600">{index + 1}</span>
                              </div>
                              <span className="font-medium text-gray-900">{doctor.doctor}</span>
                            </div>
                            <Badge variant="outline">{doctor.appointments} appointments</Badge>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </TabsContent>
        </Tabs>
      </div>

      {/* Appointment Detail Modal */}
      {selectedAppointment && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto"
          >
            <div className="p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold text-gray-900">Appointment Details</h2>
                <Button variant="ghost" onClick={() => setSelectedAppointment(null)}>
                  ×
                </Button>
              </div>
              
              <div className="space-y-6">
                {/* Basic Info */}
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center">
                    <UserIcon2 className="w-8 h-8 text-blue-600" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-gray-900">{selectedAppointment.patient_name}</h3>
                    <p className="text-gray-600">{selectedAppointment.patient_email}</p>
                    <p className="text-gray-600">{selectedAppointment.patient_phone}</p>
                  </div>
                  <div className="ml-auto flex gap-2">
                    <Badge className={getStatusColor(selectedAppointment.status)}>
                      {selectedAppointment.status}
                    </Badge>
                    <Badge className={getPriorityColor(selectedAppointment.priority)}>
                      {selectedAppointment.priority}
                    </Badge>
                  </div>
                </div>

                {/* Appointment Details */}
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <h4 className="font-medium text-gray-900 mb-3">Appointment Information</h4>
                    <div className="space-y-2 text-sm">
                      <p><span className="font-medium">Date:</span> {format(new Date(selectedAppointment.appointment_date), 'MMMM dd, yyyy')}</p>
                      <p><span className="font-medium">Time:</span> {selectedAppointment.appointment_time}</p>
                      <p><span className="font-medium">Duration:</span> {selectedAppointment.duration} minutes</p>
                      <p><span className="font-medium">Type:</span> {selectedAppointment.appointment_type}</p>
                      <p><span className="font-medium">Doctor:</span> {selectedAppointment.doctor_name}</p>
                    </div>
                  </div>
                  <div>
                    <h4 className="font-medium text-gray-900 mb-3">Medical Information</h4>
                    <div className="space-y-2 text-sm">
                      {selectedAppointment.symptoms && (
                        <p><span className="font-medium">Symptoms:</span> {selectedAppointment.symptoms}</p>
                      )}
                      {selectedAppointment.diagnosis && (
                        <p><span className="font-medium">Diagnosis:</span> {selectedAppointment.diagnosis}</p>
                      )}
                      {selectedAppointment.treatment && (
                        <p><span className="font-medium">Treatment:</span> {selectedAppointment.treatment}</p>
                      )}
                      {selectedAppointment.follow_up_date && (
                        <p><span className="font-medium">Follow-up:</span> {selectedAppointment.follow_up_date}</p>
                      )}
                    </div>
                  </div>
                </div>

                {/* Notes */}
                {selectedAppointment.notes && (
                  <div>
                    <h4 className="font-medium text-gray-900 mb-3">Notes</h4>
                    <p className="text-sm text-gray-600 bg-gray-50 p-3 rounded-lg">
                      {selectedAppointment.notes}
                    </p>
                  </div>
                )}

                {/* Status Actions */}
                <div>
                  <h4 className="font-medium text-gray-900 mb-3">Update Status</h4>
                  <div className="flex gap-2 flex-wrap">
                    {['scheduled', 'confirmed', 'completed', 'cancelled', 'no-show'].map((status) => (
                      <Button
                        key={status}
                        variant={selectedAppointment.status === status ? 'default' : 'outline'}
                        size="sm"
                        onClick={() => handleStatusChange(selectedAppointment.id, status)}
                      >
                        {status.charAt(0).toUpperCase() + status.slice(1)}
                      </Button>
                    ))}
                  </div>
                </div>

                {/* Actions */}
                <div className="flex gap-2 pt-4 border-t border-gray-200">
                  <Button variant="outline" className="flex-1">
                    <EditIcon2 className="w-4 h-4 mr-2" />
                    Edit Appointment
                  </Button>
                  <Button variant="outline" className="flex-1">
                    <FileTextIcon2 className="w-4 h-4 mr-2" />
                    View Patient Records
                  </Button>
                  <Button className="flex-1">
                    <BellIcon2 className="w-4 h-4 mr-2" />
                    Send Reminder
                  </Button>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </div>
  )
} 