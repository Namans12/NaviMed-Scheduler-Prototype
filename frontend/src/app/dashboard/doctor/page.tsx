"use client"

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Alert, AlertDescription } from '@/components/ui/alert'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { 
  Calendar, 
  Clock, 
  Users, 
  Activity, 
  Heart, 
  Stethoscope, 
  FileText, 
  AlertTriangle,
  CheckCircle,
  Plus,
  Eye,
  Edit,
  MessageSquare,
  Video,
  Phone,
  Mail,
  MapPin,
  Star,
  TrendingUp,
  Bell,
  Settings
} from 'lucide-react'
import DashboardLayout from '@/components/layout/DashboardLayout'
import { useRealTimeAppointments } from '@/hooks/useRealTimeUpdates'

interface Patient {
  id: number
  name: string
  age: number
  lastVisit: string
  condition: string
  priority: 'high' | 'medium' | 'low'
  avatar?: string
}

interface Appointment {
  id: number
  patient: string
  time: string
  type: string
  status: 'upcoming' | 'completed' | 'cancelled'
  priority: 'urgent' | 'normal' | 'low'
}

export default function DoctorDashboard() {
  const [activeTab, setActiveTab] = useState('appointments')
  const { data: appointments, loading: appointmentsLoading } = useRealTimeAppointments()
  const [patients, setPatients] = useState<Patient[]>([])
  const [todayStats, setTodayStats] = useState({
    totalAppointments: 12,
    completed: 8,
    remaining: 4,
    emergencies: 2
  })

  useEffect(() => {
    // Mock patient data
    const mockPatients: Patient[] = [
      {
        id: 1,
        name: 'Emily Johnson',
        age: 34,
        lastVisit: '2024-01-15',
        condition: 'Hypertension',
        priority: 'medium'
      },
      {
        id: 2,
        name: 'Robert Chen',
        age: 67,
        lastVisit: '2024-01-10',
        condition: 'Diabetes Type 2',
        priority: 'high'
      },
      {
        id: 3,
        name: 'Sarah Williams',
        age: 28,
        lastVisit: '2024-01-20',
        condition: 'Routine Checkup',
        priority: 'low'
      }
    ]
    setPatients(mockPatients)
  }, [])

  const todayAppointments: Appointment[] = [
    {
      id: 1,
      patient: 'Emily Johnson',
      time: '9:00 AM',
      type: 'Follow-up',
      status: 'completed',
      priority: 'normal'
    },
    {
      id: 2,
      patient: 'Robert Chen',
      time: '10:30 AM',
      type: 'Emergency',
      status: 'upcoming',
      priority: 'urgent'
    },
    {
      id: 3,
      patient: 'Sarah Williams',
      time: '2:00 PM',
      type: 'Checkup',
      status: 'upcoming',
      priority: 'normal'
    }
  ]

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'urgent':
      case 'high':
        return 'bg-red-100 text-red-700 border-red-200'
      case 'medium':
      case 'normal':
        return 'bg-yellow-100 text-yellow-700 border-yellow-200'
      case 'low':
        return 'bg-green-100 text-green-700 border-green-200'
      default:
        return 'bg-gray-100 text-gray-700 border-gray-200'
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed':
        return 'bg-green-100 text-green-700 border-green-200'
      case 'upcoming':
        return 'bg-blue-100 text-blue-700 border-blue-200'
      case 'cancelled':
        return 'bg-red-100 text-red-700 border-red-200'
      default:
        return 'bg-gray-100 text-gray-700 border-gray-200'
    }
  }

  return (
    <DashboardLayout>
      <div className="space-y-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4"
        >
          <div>
            <h1 className="text-3xl font-bold text-foreground">Doctor Dashboard</h1>
            <p className="text-muted-foreground">
              Manage your patients and appointments efficiently
            </p>
          </div>
          <div className="flex items-center gap-3">
            <Button variant="outline" className="gap-2">
              <Video className="w-4 h-4" />
              Start Telehealth
            </Button>
            <Button className="gap-2">
              <Plus className="w-4 h-4" />
              Add Patient
            </Button>
          </div>
        </motion.div>

        {/* Today's Overview */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          <Card className="hover:shadow-md transition-shadow">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Today's Appointments</CardTitle>
              <Calendar className="h-4 w-4 text-blue-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{todayStats.totalAppointments}</div>
              <p className="text-xs text-muted-foreground">
                {todayStats.remaining} remaining
              </p>
            </CardContent>
          </Card>

          <Card className="hover:shadow-md transition-shadow">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Completed</CardTitle>
              <CheckCircle className="h-4 w-4 text-green-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{todayStats.completed}</div>
              <p className="text-xs text-muted-foreground">
                {Math.round((todayStats.completed / todayStats.totalAppointments) * 100)}% completion rate
              </p>
            </CardContent>
          </Card>

          <Card className="hover:shadow-md transition-shadow">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Emergency Cases</CardTitle>
              <AlertTriangle className="h-4 w-4 text-red-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{todayStats.emergencies}</div>
              <p className="text-xs text-muted-foreground">
                Requires immediate attention
              </p>
            </CardContent>
          </Card>

          <Card className="hover:shadow-md transition-shadow">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Patient Satisfaction</CardTitle>
              <Star className="h-4 w-4 text-yellow-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">4.8</div>
              <p className="text-xs text-muted-foreground">
                Average rating this month
              </p>
            </CardContent>
          </Card>
        </motion.div>

        {/* Main Content Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="appointments">Today's Schedule</TabsTrigger>
              <TabsTrigger value="patients">My Patients</TabsTrigger>
              <TabsTrigger value="analytics">Analytics</TabsTrigger>
            </TabsList>

            <TabsContent value="appointments" className="space-y-6">
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Appointment Schedule */}
                <Card className="lg:col-span-2">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Clock className="w-5 h-5" />
                      Today's Schedule
                    </CardTitle>
                    <CardDescription>
                      Your appointments for {new Date().toLocaleDateString()}
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {todayAppointments.map((appointment) => (
                      <div key={appointment.id} className="flex items-center justify-between p-4 border rounded-lg">
                        <div className="flex items-center gap-4">
                          <div className="text-center">
                            <div className="font-semibold text-sm">{appointment.time}</div>
                            <div className="text-xs text-muted-foreground">
                              {appointment.type}
                            </div>
                          </div>
                          <div>
                            <h4 className="font-semibold">{appointment.patient}</h4>
                            <p className="text-sm text-muted-foreground">
                              {appointment.type} appointment
                            </p>
                          </div>
                        </div>
                        <div className="flex items-center gap-3">
                          <Badge variant="outline" className={getPriorityColor(appointment.priority)}>
                            {appointment.priority}
                          </Badge>
                          <Badge variant="outline" className={getStatusColor(appointment.status)}>
                            {appointment.status}
                          </Badge>
                          <div className="flex items-center gap-1">
                            <Button variant="ghost" size="sm">
                              <Eye className="w-4 h-4" />
                            </Button>
                            <Button variant="ghost" size="sm">
                              <MessageSquare className="w-4 h-4" />
                            </Button>
                            <Button variant="ghost" size="sm">
                              <Video className="w-4 h-4" />
                            </Button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </CardContent>
                </Card>

                {/* Quick Actions */}
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Activity className="w-5 h-5" />
                      Quick Actions
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <Button className="w-full justify-start gap-3">
                      <Plus className="w-4 h-4" />
                      Add New Patient
                    </Button>
                    <Button variant="outline" className="w-full justify-start gap-3">
                      <Calendar className="w-4 h-4" />
                      Schedule Appointment
                    </Button>
                    <Button variant="outline" className="w-full justify-start gap-3">
                      <FileText className="w-4 h-4" />
                      Create Prescription
                    </Button>
                    <Button variant="outline" className="w-full justify-start gap-3">
                      <Video className="w-4 h-4" />
                      Start Video Call
                    </Button>
                    
                    <Alert className="mt-4">
                      <AlertTriangle className="h-4 w-4" />
                      <AlertDescription>
                        Emergency protocol: Call 911 for immediate assistance
                      </AlertDescription>
                    </Alert>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            <TabsContent value="patients" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Users className="w-5 h-5" />
                    My Patients
                  </CardTitle>
                  <CardDescription>
                    Manage your assigned patients and their care plans
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {patients.map((patient) => (
                      <div key={patient.id} className="flex items-center justify-between p-4 border rounded-lg">
                        <div className="flex items-center gap-4">
                          <Avatar>
                            <AvatarImage src={`https://avatar.vercel.sh/${patient.name}`} />
                            <AvatarFallback>
                              {patient.name.split(' ').map(n => n[0]).join('')}
                            </AvatarFallback>
                          </Avatar>
                          <div>
                            <h4 className="font-semibold">{patient.name}</h4>
                            <p className="text-sm text-muted-foreground">
                              Age: {patient.age} • Last visit: {patient.lastVisit}
                            </p>
                            <p className="text-sm font-medium">{patient.condition}</p>
                          </div>
                        </div>
                        <div className="flex items-center gap-3">
                          <Badge variant="outline" className={getPriorityColor(patient.priority)}>
                            {patient.priority} priority
                          </Badge>
                          <div className="flex items-center gap-1">
                            <Button variant="ghost" size="sm">
                              <Eye className="w-4 h-4" />
                            </Button>
                            <Button variant="ghost" size="sm">
                              <Edit className="w-4 h-4" />
                            </Button>
                            <Button variant="ghost" size="sm">
                              <MessageSquare className="w-4 h-4" />
                            </Button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="analytics" className="space-y-6">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Patient Outcomes</CardTitle>
                    <CardDescription>Treatment success rates</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="space-y-2">
                        <div className="flex justify-between">
                          <span className="text-sm font-medium">Recovery Rate</span>
                          <span className="text-sm text-muted-foreground">92%</span>
                        </div>
                        <Progress value={92} className="h-2" />
                      </div>
                      <div className="space-y-2">
                        <div className="flex justify-between">
                          <span className="text-sm font-medium">Patient Satisfaction</span>
                          <span className="text-sm text-muted-foreground">96%</span>
                        </div>
                        <Progress value={96} className="h-2" />
                      </div>
                      <div className="space-y-2">
                        <div className="flex justify-between">
                          <span className="text-sm font-medium">Follow-up Compliance</span>
                          <span className="text-sm text-muted-foreground">78%</span>
                        </div>
                        <Progress value={78} className="h-2" />
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Monthly Statistics</CardTitle>
                    <CardDescription>Your performance this month</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="flex justify-between items-center">
                        <span>Patients Treated</span>
                        <span className="font-bold text-blue-600">156</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span>Average Consultation Time</span>
                        <span className="font-bold">24 min</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span>Emergency Cases</span>
                        <span className="font-bold text-red-600">8</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span>Telemedicine Sessions</span>
                        <span className="font-bold text-green-600">42</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>
          </Tabs>
        </motion.div>
      </div>
    </DashboardLayout>
  )
} 