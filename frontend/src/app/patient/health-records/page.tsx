"use client"

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { motion } from 'framer-motion'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { 
  ArrowLeft,
  FileText,
  Activity,
  Heart,
  Pill,
  Thermometer,
  Weight,
  Droplets,
  Brain,
  Eye,
  Tooth,
  Bone,
  Calendar,
  Clock,
  User,
  Stethoscope,
  AlertTriangle,
  CheckCircle,
  TrendingUp,
  TrendingDown,
  Minus,
  Download,
  Share2,
  Filter,
  Search,
  Plus,
  FileDown,
  Printer,
  Eye as EyeIcon
} from 'lucide-react'
import { toast } from 'react-hot-toast'

interface VitalSign {
  id: number
  date: string
  blood_pressure: string
  heart_rate: number
  temperature: number
  weight: number
  blood_sugar: number
  notes?: string
}

interface Medication {
  id: number
  name: string
  dosage: string
  frequency: string
  start_date: string
  end_date?: string
  status: 'active' | 'discontinued' | 'completed'
  prescribed_by: string
  notes?: string
}

interface LabResult {
  id: number
  test_name: string
  test_date: string
  result: string
  normal_range: string
  status: 'normal' | 'abnormal' | 'critical'
  lab: string
  ordered_by: string
}

interface Appointment {
  id: number
  date: string
  doctor: string
  specialty: string
  type: string
  status: 'completed' | 'scheduled' | 'cancelled'
  notes?: string
  diagnosis?: string
  treatment?: string
}

export default function HealthRecordsPage() {
  const router = useRouter()
  const [user, setUser] = useState<any>(null)
  const [activeTab, setActiveTab] = useState('overview')
  const [loading, setLoading] = useState(true)

  // Mock data - in real app, this would come from API
  const vitalSigns: VitalSign[] = [
    {
      id: 1,
      date: '2024-01-15',
      blood_pressure: '120/80',
      heart_rate: 72,
      temperature: 98.6,
      weight: 150,
      blood_sugar: 95,
      notes: 'All vitals within normal range'
    },
    {
      id: 2,
      date: '2024-01-08',
      blood_pressure: '118/78',
      heart_rate: 68,
      temperature: 98.4,
      weight: 149,
      blood_sugar: 92,
      notes: 'Good progress on weight management'
    }
  ]

  const medications: Medication[] = [
    {
      id: 1,
      name: 'Metformin',
      dosage: '500mg',
      frequency: 'Twice daily',
      start_date: '2023-12-01',
      status: 'active',
      prescribed_by: 'Dr. Smith',
      notes: 'For diabetes management'
    },
    {
      id: 2,
      name: 'Lisinopril',
      dosage: '10mg',
      frequency: 'Once daily',
      start_date: '2023-11-15',
      status: 'active',
      prescribed_by: 'Dr. Johnson',
      notes: 'For blood pressure control'
    }
  ]

  const labResults: LabResult[] = [
    {
      id: 1,
      test_name: 'Complete Blood Count',
      test_date: '2024-01-10',
      result: 'Normal',
      normal_range: '4.5-11.0 x10^9/L',
      status: 'normal',
      lab: 'LabCorp',
      ordered_by: 'Dr. Smith'
    },
    {
      id: 2,
      test_name: 'Hemoglobin A1C',
      test_date: '2024-01-10',
      result: '6.2%',
      normal_range: '<5.7%',
      status: 'abnormal',
      lab: 'LabCorp',
      ordered_by: 'Dr. Smith'
    }
  ]

  const appointments: Appointment[] = [
    {
      id: 1,
      date: '2024-01-15',
      doctor: 'Dr. Smith',
      specialty: 'Endocrinology',
      type: 'Follow-up',
      status: 'completed',
      diagnosis: 'Type 2 Diabetes',
      treatment: 'Continue Metformin, monitor blood sugar'
    },
    {
      id: 2,
      date: '2024-01-08',
      doctor: 'Dr. Johnson',
      specialty: 'Cardiology',
      type: 'Consultation',
      status: 'completed',
      diagnosis: 'Hypertension',
      treatment: 'Prescribed Lisinopril'
    }
  ]

  useEffect(() => {
    const userData = localStorage.getItem('user')
    if (userData) {
      setUser(JSON.parse(userData))
    }
    setLoading(false)
  }, [])

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'normal':
      case 'active':
      case 'completed':
        return 'bg-green-100 text-green-800'
      case 'abnormal':
        return 'bg-yellow-100 text-yellow-800'
      case 'critical':
      case 'discontinued':
        return 'bg-red-100 text-red-800'
      default:
        return 'bg-gray-100 text-gray-800'
    }
  }

  const getTrendIcon = (current: number, previous: number) => {
    if (current > previous) return <TrendingUp className="w-4 h-4 text-red-500" />
    if (current < previous) return <TrendingDown className="w-4 h-4 text-green-500" />
    return <Minus className="w-4 h-4 text-gray-500" />
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-teal-50 to-cyan-50 flex items-center justify-center">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-emerald-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-emerald-700 text-lg font-medium">Loading your health records...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-teal-50 to-cyan-50">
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
                <h1 className="text-2xl font-bold text-gray-900">Health Records</h1>
                <p className="text-gray-600">Your complete medical history and data</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Button variant="outline" size="sm">
                <Download className="w-4 h-4 mr-2" />
                Export
              </Button>
              <Button variant="outline" size="sm">
                <Share2 className="w-4 h-4 mr-2" />
                Share
              </Button>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-6 py-8">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-5">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="vitals">Vital Signs</TabsTrigger>
            <TabsTrigger value="medications">Medications</TabsTrigger>
            <TabsTrigger value="labs">Lab Results</TabsTrigger>
            <TabsTrigger value="appointments">Appointments</TabsTrigger>
          </TabsList>

          {/* Overview Tab */}
          <TabsContent value="overview" className="space-y-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <Card className="bg-white/80 backdrop-blur-sm border-0">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <User className="w-5 h-5 text-emerald-500" />
                    Patient Overview
                  </CardTitle>
                  <CardDescription>
                    Summary of your health status and recent activities
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                    <div className="text-center p-4 bg-emerald-50 rounded-lg">
                      <Heart className="w-8 h-8 text-emerald-600 mx-auto mb-2" />
                      <h3 className="font-semibold text-gray-900">Health Score</h3>
                      <p className="text-2xl font-bold text-emerald-600">85/100</p>
                      <p className="text-sm text-gray-600">Excellent</p>
                    </div>
                    <div className="text-center p-4 bg-blue-50 rounded-lg">
                      <Activity className="w-8 h-8 text-blue-600 mx-auto mb-2" />
                      <h3 className="font-semibold text-gray-900">Active Medications</h3>
                      <p className="text-2xl font-bold text-blue-600">2</p>
                      <p className="text-sm text-gray-600">Current prescriptions</p>
                    </div>
                    <div className="text-center p-4 bg-purple-50 rounded-lg">
                      <Calendar className="w-8 h-8 text-purple-600 mx-auto mb-2" />
                      <h3 className="font-semibold text-gray-900">Last Visit</h3>
                      <p className="text-2xl font-bold text-purple-600">15</p>
                      <p className="text-sm text-gray-600">Days ago</p>
                    </div>
                    <div className="text-center p-4 bg-orange-50 rounded-lg">
                      <FileText className="w-8 h-8 text-orange-600 mx-auto mb-2" />
                      <h3 className="font-semibold text-gray-900">Lab Results</h3>
                      <p className="text-2xl font-bold text-orange-600">8</p>
                      <p className="text-sm text-gray-600">This year</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            {/* Recent Vital Signs */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
            >
              <Card className="bg-white/80 backdrop-blur-sm border-0">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Activity className="w-5 h-5 text-emerald-500" />
                    Recent Vital Signs
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
                    {vitalSigns.slice(0, 1).map((vital) => (
                      <>
                        <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                          <div className="flex items-center gap-2">
                            <Droplets className="w-4 h-4 text-red-500" />
                            <span className="text-sm text-gray-600">Blood Pressure</span>
                          </div>
                          <div className="text-right">
                            <p className="font-semibold text-gray-900">{vital.blood_pressure}</p>
                            <p className="text-xs text-gray-500">mmHg</p>
                          </div>
                        </div>
                        <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                          <div className="flex items-center gap-2">
                            <Heart className="w-4 h-4 text-red-500" />
                            <span className="text-sm text-gray-600">Heart Rate</span>
                          </div>
                          <div className="text-right">
                            <p className="font-semibold text-gray-900">{vital.heart_rate}</p>
                            <p className="text-xs text-gray-500">bpm</p>
                          </div>
                        </div>
                        <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                          <div className="flex items-center gap-2">
                            <Thermometer className="w-4 h-4 text-orange-500" />
                            <span className="text-sm text-gray-600">Temperature</span>
                          </div>
                          <div className="text-right">
                            <p className="font-semibold text-gray-900">{vital.temperature}°F</p>
                            <p className="text-xs text-gray-500">Normal</p>
                          </div>
                        </div>
                        <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                          <div className="flex items-center gap-2">
                            <Weight className="w-4 h-4 text-blue-500" />
                            <span className="text-sm text-gray-600">Weight</span>
                          </div>
                          <div className="text-right">
                            <p className="font-semibold text-gray-900">{vital.weight} lbs</p>
                            <p className="text-xs text-gray-500">Stable</p>
                          </div>
                        </div>
                      </>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            {/* Health Timeline */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              <Card className="bg-white/80 backdrop-blur-sm border-0">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Clock className="w-5 h-5 text-emerald-500" />
                    Recent Health Timeline
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {appointments.slice(0, 3).map((appointment, index) => (
                      <div key={appointment.id} className="flex items-start gap-4">
                        <div className="w-8 h-8 bg-emerald-100 rounded-full flex items-center justify-center flex-shrink-0">
                          <Stethoscope className="w-4 h-4 text-emerald-600" />
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center justify-between">
                            <h4 className="font-medium text-gray-900">{appointment.doctor}</h4>
                            <Badge className={getStatusColor(appointment.status)}>
                              {appointment.status}
                            </Badge>
                          </div>
                          <p className="text-sm text-gray-600">{appointment.specialty} - {appointment.type}</p>
                          <p className="text-xs text-gray-500">{appointment.date}</p>
                          {appointment.diagnosis && (
                            <p className="text-sm text-gray-700 mt-1">
                              <span className="font-medium">Diagnosis:</span> {appointment.diagnosis}
                            </p>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </TabsContent>

          {/* Vital Signs Tab */}
          <TabsContent value="vitals" className="space-y-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <Card className="bg-white/80 backdrop-blur-sm border-0">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div>
                      <CardTitle className="flex items-center gap-2">
                        <Activity className="w-5 h-5 text-emerald-500" />
                        Vital Signs History
                      </CardTitle>
                      <CardDescription>Track your vital signs over time</CardDescription>
                    </div>
                    <Button variant="outline" size="sm">
                      <Plus className="w-4 h-4 mr-2" />
                      Add Reading
                    </Button>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {vitalSigns.map((vital) => (
                      <div key={vital.id} className="p-4 border border-gray-200 rounded-lg">
                        <div className="flex items-center justify-between mb-3">
                          <h4 className="font-medium text-gray-900">{vital.date}</h4>
                          <Badge variant="outline" className="bg-green-50 text-green-700">
                            Normal
                          </Badge>
                        </div>
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                          <div className="text-center">
                            <p className="text-sm text-gray-600">Blood Pressure</p>
                            <p className="font-semibold text-gray-900">{vital.blood_pressure}</p>
                          </div>
                          <div className="text-center">
                            <p className="text-sm text-gray-600">Heart Rate</p>
                            <p className="font-semibold text-gray-900">{vital.heart_rate} bpm</p>
                          </div>
                          <div className="text-center">
                            <p className="text-sm text-gray-600">Temperature</p>
                            <p className="font-semibold text-gray-900">{vital.temperature}°F</p>
                          </div>
                          <div className="text-center">
                            <p className="text-sm text-gray-600">Weight</p>
                            <p className="font-semibold text-gray-900">{vital.weight} lbs</p>
                          </div>
                        </div>
                        {vital.notes && (
                          <p className="text-sm text-gray-600 mt-3 italic">"{vital.notes}"</p>
                        )}
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </TabsContent>

          {/* Medications Tab */}
          <TabsContent value="medications" className="space-y-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <Card className="bg-white/80 backdrop-blur-sm border-0">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Pill className="w-5 h-5 text-emerald-500" />
                    Current Medications
                  </CardTitle>
                  <CardDescription>Your active prescriptions and medication history</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {medications.map((med) => (
                      <div key={med.id} className="p-4 border border-gray-200 rounded-lg">
                        <div className="flex items-start justify-between">
                          <div className="flex-1">
                            <div className="flex items-center gap-2 mb-2">
                              <h4 className="font-medium text-gray-900">{med.name}</h4>
                              <Badge className={getStatusColor(med.status)}>
                                {med.status}
                              </Badge>
                            </div>
                            <p className="text-sm text-gray-600">
                              {med.dosage} • {med.frequency}
                            </p>
                            <p className="text-sm text-gray-600">
                              Prescribed by {med.prescribed_by} on {med.start_date}
                            </p>
                            {med.notes && (
                              <p className="text-sm text-gray-700 mt-2">{med.notes}</p>
                            )}
                          </div>
                          <Button variant="outline" size="sm">
                            <EyeIcon className="w-4 h-4" />
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </TabsContent>

          {/* Lab Results Tab */}
          <TabsContent value="labs" className="space-y-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <Card className="bg-white/80 backdrop-blur-sm border-0">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <FileText className="w-5 h-5 text-emerald-500" />
                    Laboratory Results
                  </CardTitle>
                  <CardDescription>Your test results and lab reports</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {labResults.map((lab) => (
                      <div key={lab.id} className="p-4 border border-gray-200 rounded-lg">
                        <div className="flex items-start justify-between">
                          <div className="flex-1">
                            <div className="flex items-center gap-2 mb-2">
                              <h4 className="font-medium text-gray-900">{lab.test_name}</h4>
                              <Badge className={getStatusColor(lab.status)}>
                                {lab.status}
                              </Badge>
                            </div>
                            <p className="text-sm text-gray-600">
                              Result: <span className="font-medium">{lab.result}</span>
                            </p>
                            <p className="text-sm text-gray-600">
                              Normal Range: {lab.normal_range}
                            </p>
                            <p className="text-sm text-gray-600">
                              Test Date: {lab.test_date} • Lab: {lab.lab}
                            </p>
                            <p className="text-sm text-gray-600">
                              Ordered by: {lab.ordered_by}
                            </p>
                          </div>
                          <div className="flex gap-2">
                            <Button variant="outline" size="sm">
                              <FileDown className="w-4 h-4" />
                            </Button>
                            <Button variant="outline" size="sm">
                              <Printer className="w-4 h-4" />
                            </Button>
                          </div>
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
                  <CardTitle className="flex items-center gap-2">
                    <Calendar className="w-5 h-5 text-emerald-500" />
                    Appointment History
                  </CardTitle>
                  <CardDescription>Your past and upcoming medical appointments</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {appointments.map((appointment) => (
                      <div key={appointment.id} className="p-4 border border-gray-200 rounded-lg">
                        <div className="flex items-start justify-between">
                          <div className="flex-1">
                            <div className="flex items-center gap-2 mb-2">
                              <h4 className="font-medium text-gray-900">{appointment.doctor}</h4>
                              <Badge className={getStatusColor(appointment.status)}>
                                {appointment.status}
                              </Badge>
                            </div>
                            <p className="text-sm text-gray-600">
                              {appointment.specialty} • {appointment.type}
                            </p>
                            <p className="text-sm text-gray-600">Date: {appointment.date}</p>
                            {appointment.diagnosis && (
                              <p className="text-sm text-gray-700 mt-2">
                                <span className="font-medium">Diagnosis:</span> {appointment.diagnosis}
                              </p>
                            )}
                            {appointment.treatment && (
                              <p className="text-sm text-gray-700">
                                <span className="font-medium">Treatment:</span> {appointment.treatment}
                              </p>
                            )}
                            {appointment.notes && (
                              <p className="text-sm text-gray-600 mt-2 italic">"{appointment.notes}"</p>
                            )}
                          </div>
                          <Button variant="outline" size="sm">
                            <EyeIcon className="w-4 h-4" />
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
} 