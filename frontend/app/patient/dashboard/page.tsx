"use client"

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { motion, AnimatePresence } from 'framer-motion'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Separator } from '@/components/ui/separator'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Alert, AlertDescription } from '@/components/ui/alert'
import { Progress } from '@/components/ui/progress'
import { 
  Calendar, 
  Clock, 
  User, 
  Heart, 
  AlertTriangle, 
  Bot, 
  Star, 
  Activity, 
  FileText, 
  Pill, 
  Stethoscope, 
  CalendarDays, 
  Thermometer, 
  Weight, 
  Zap, 
  TrendingUp, 
  Shield, 
  Sparkles, 
  Award,
  MessageCircle,
  Plus,
  Search,
  Filter,
  Bell,
  CheckCircle,
  XCircle,
  MapPin,
  Phone
} from 'lucide-react'
import { useRealTimeAppointments } from '@/hooks/useRealTimeUpdates'
import { LoadingSpinner } from '@/components/common/LoadingSpinner'
import ChatbotWidget from '@/components/chatbot/ChatbotWidget'
import { toast } from 'react-hot-toast'

interface Appointment {
  id: number
  patient_id: number
  doctor_id: number
  appointment_date: string
  appointment_time: string
  appointment_type: string
  status: string
  priority: string
  notes?: string
}

interface HealthMetric {
  label: string
  value: string
  unit: string
  status: 'normal' | 'warning' | 'critical'
  lastUpdated: string
}

export default function PatientDashboard() {
  const [user, setUser] = useState<any>(null)
  const [isBooking, setIsBooking] = useState(false)
  const { data: appointments, loading: appointmentsLoading } = useRealTimeAppointments()
  const router = useRouter()

  useEffect(() => {
    const storedUser = localStorage.getItem('user')
    if (storedUser) {
      setUser(JSON.parse(storedUser))
    } else {
      router.push('/auth/login')
    }
  }, [router])

  const handleBookAppointment = async (appointmentType: string, priority: string) => {
    if (!user) return

    setIsBooking(true)
    try {
      const token = localStorage.getItem('token')
      const response = await fetch('http://localhost:8000/ai-schedule/recommend', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          patient_id: user.id,
          appointment_type: appointmentType,
          priority: priority,
          emergency: priority === 'urgent'
        })
      })

      if (response.ok) {
        const recommendation = await response.json()
        toast.success(`Appointment scheduled! ${recommendation.message || 'AI has found the optimal slot for you.'}`)
      } else {
        toast.error('Failed to schedule appointment')
      }
    } catch (error) {
      toast.error('Error scheduling appointment')
    } finally {
      setIsBooking(false)
    }
  }

  // Mock data for demonstration
  const healthMetrics: HealthMetric[] = [
    { label: 'Blood Pressure', value: '120/80', unit: 'mmHg', status: 'normal', lastUpdated: '2 hours ago' },
    { label: 'Heart Rate', value: '72', unit: 'bpm', status: 'normal', lastUpdated: '2 hours ago' },
    { label: 'Temperature', value: '98.6', unit: '°F', status: 'normal', lastUpdated: '2 hours ago' },
    { label: 'Weight', value: '165', unit: 'lbs', status: 'normal', lastUpdated: '1 day ago' },
  ]

  const upcomingAppointments = appointments?.filter(apt => apt.status === 'scheduled').slice(0, 3) || []
  const healthScore = 85

  if (!user) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <LoadingSpinner />
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background p-6 space-y-8">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4"
      >
        <div className="space-y-1">
          <h1 className="text-3xl font-bold text-foreground">
            Welcome back, {user.name}!
          </h1>
          <p className="text-muted-foreground">
            Here's your health overview for today
          </p>
        </div>
        <div className="flex items-center gap-3">
          <Badge variant="outline" className="bg-green-50 text-green-700 border-green-200">
            <Shield className="w-3 h-3 mr-1" />
            Health Score: {healthScore}%
          </Badge>
          <Button onClick={() => router.push('/patient/book-appointment')} className="gap-2">
            <Plus className="w-4 h-4" />
            Book Appointment
          </Button>
        </div>
      </motion.div>

      {/* Quick Actions */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="grid grid-cols-1 md:grid-cols-4 gap-4"
      >
        {[
          {
            title: 'Emergency',
            description: 'Book urgent appointment',
            icon: AlertTriangle,
            color: 'bg-red-50 hover:bg-red-100 border-red-200 text-red-700',
            action: () => handleBookAppointment('emergency', 'urgent')
          },
          {
            title: 'Routine Checkup',
            description: 'Schedule regular visit',
            icon: Stethoscope,
            color: 'bg-blue-50 hover:bg-blue-100 border-blue-200 text-blue-700',
            action: () => handleBookAppointment('checkup', 'normal')
          },
          {
            title: 'AI Chat',
            description: 'Get health advice',
            icon: Bot,
            color: 'bg-purple-50 hover:bg-purple-100 border-purple-200 text-purple-700',
            action: () => {} // Chatbot will handle this
          },
          {
            title: 'Health Records',
            description: 'View your records',
            icon: FileText,
            color: 'bg-green-50 hover:bg-green-100 border-green-200 text-green-700',
            action: () => router.push('/patient/health-records')
          }
        ].map((action, index) => (
          <Card 
            key={index}
            className={`cursor-pointer transition-all duration-200 hover:shadow-md ${action.color}`}
            onClick={action.action}
          >
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <action.icon className="w-8 h-8" />
                <div>
                  <h3 className="font-semibold">{action.title}</h3>
                  <p className="text-sm opacity-80">{action.description}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </motion.div>

      {/* Main Content */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
        {/* Left Column - Health Metrics & Appointments */}
        <div className="xl:col-span-2 space-y-6">
          {/* Health Metrics */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Activity className="w-5 h-5" />
                  Vital Signs
                </CardTitle>
                <CardDescription>
                  Your latest health measurements
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {healthMetrics.map((metric, index) => (
                    <div key={index} className="p-4 rounded-lg border bg-card">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm font-medium text-muted-foreground">
                          {metric.label}
                        </span>
                        <Badge 
                          variant={metric.status === 'normal' ? 'secondary' : 'destructive'}
                          className="text-xs"
                        >
                          {metric.status}
                        </Badge>
                      </div>
                      <div className="flex items-baseline gap-1">
                        <span className="text-2xl font-bold">
                          {metric.value}
                        </span>
                        <span className="text-sm text-muted-foreground">
                          {metric.unit}
                        </span>
                      </div>
                      <p className="text-xs text-muted-foreground mt-1">
                        Updated {metric.lastUpdated}
                      </p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Upcoming Appointments */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <CalendarDays className="w-5 h-5" />
                  Upcoming Appointments
                </CardTitle>
                <CardDescription>
                  Your scheduled visits
                </CardDescription>
              </CardHeader>
              <CardContent>
                {appointmentsLoading ? (
                  <div className="flex items-center justify-center py-8">
                    <LoadingSpinner />
                  </div>
                ) : upcomingAppointments.length > 0 ? (
                  <div className="space-y-4">
                    {upcomingAppointments.map((appointment) => (
                      <div key={appointment.id} className="p-4 rounded-lg border bg-card">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                              <Stethoscope className="w-5 h-5 text-primary" />
                            </div>
                            <div>
                              <h4 className="font-semibold capitalize">
                                {appointment.appointment_type}
                              </h4>
                              <p className="text-sm text-muted-foreground">
                                {appointment.appointment_date} at {appointment.appointment_time}
                              </p>
                            </div>
                          </div>
                          <Badge 
                            variant={appointment.priority === 'urgent' ? 'destructive' : 'secondary'}
                          >
                            {appointment.priority}
                          </Badge>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-8">
                    <Calendar className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                    <p className="text-muted-foreground">No upcoming appointments</p>
                    <Button 
                      variant="outline" 
                      className="mt-4"
                      onClick={() => router.push('/patient/book-appointment')}
                    >
                      Schedule your first appointment
                    </Button>
                  </div>
                )}
              </CardContent>
            </Card>
          </motion.div>
        </div>

        {/* Right Column - Health Score & Notifications */}
        <div className="space-y-6">
          {/* Health Score */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
          >
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <TrendingUp className="w-5 h-5" />
                  Health Score
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="text-center">
                  <div className="text-4xl font-bold text-green-600 mb-2">
                    {healthScore}%
                  </div>
                  <Progress value={healthScore} className="w-full" />
                  <p className="text-sm text-muted-foreground mt-2">
                    Great! You're maintaining excellent health.
                  </p>
                </div>
                <Separator />
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-green-500" />
                    <span className="text-sm">Regular checkups</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-green-500" />
                    <span className="text-sm">Normal vital signs</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <XCircle className="w-4 h-4 text-red-500" />
                    <span className="text-sm">Overdue: Eye exam</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Notifications */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
          >
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Bell className="w-5 h-5" />
                  Recent Notifications
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <Alert>
                  <Pill className="h-4 w-4" />
                  <AlertDescription>
                    Reminder: Take your daily medication at 8 PM
                  </AlertDescription>
                </Alert>
                <Alert>
                  <Calendar className="h-4 w-4" />
                  <AlertDescription>
                    Appointment with Dr. Smith tomorrow at 2 PM
                  </AlertDescription>
                </Alert>
                <Button variant="outline" className="w-full">
                  View All Notifications
                </Button>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>

      {/* Chatbot Widget */}
      <ChatbotWidget />
    </div>
  )
} 