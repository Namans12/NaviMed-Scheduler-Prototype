"use client"

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { motion } from 'framer-motion'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { 
  ArrowLeft,
  Users,
  Search,
  Filter,
  Plus,
  Eye,
  Edit,
  Phone,
  Mail,
  Calendar,
  Heart,
  Activity,
  AlertTriangle,
  CheckCircle,
  Clock,
  User,
  Stethoscope,
  FileText,
  Pill,
  TrendingUp,
  TrendingDown,
  Minus,
  Download,
  Share2,
  Bell,
  MapPin,
  Phone as PhoneIcon,
  Mail as MailIcon,
  Calendar as CalendarIcon,
  Activity as ActivityIcon,
  Heart as HeartIcon,
  AlertTriangle as AlertTriangleIcon,
  CheckCircle as CheckCircleIcon,
  Clock as ClockIcon,
  User as UserIcon,
  Stethoscope as StethoscopeIcon,
  FileText as FileTextIcon,
  Pill as PillIcon,
  TrendingUp as TrendingUpIcon,
  TrendingDown as TrendingDownIcon,
  Minus as MinusIcon,
  Download as DownloadIcon,
  Share2 as Share2Icon,
  Bell as BellIcon,
  MapPin as MapPinIcon
} from 'lucide-react'
import { toast } from 'react-hot-toast'

interface Patient {
  id: number
  name: string
  email: string
  phone: string
  date_of_birth: string
  gender: string
  address: string
  emergency_contact: string
  blood_type: string
  allergies: string[]
  conditions: string[]
  medications: string[]
  last_visit: string
  next_appointment?: string
  status: 'active' | 'inactive' | 'emergency'
  risk_level: 'low' | 'medium' | 'high'
  insurance: string
  primary_doctor: string
  notes?: string
}

interface PatientStats {
  total_patients: number
  active_patients: number
  new_patients_this_month: number
  high_risk_patients: number
  average_age: number
  gender_distribution: { male: number; female: number; other: number }
  top_conditions: { condition: string; count: number }[]
  appointment_completion_rate: number
}

export default function StaffPatientsPage() {
  const router = useRouter()
  const [user, setUser] = useState<any>(null)
  const [patients, setPatients] = useState<Patient[]>([])
  const [filteredPatients, setFilteredPatients] = useState<Patient[]>([])
  const [stats, setStats] = useState<PatientStats | null>(null)
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState('')
  const [filterStatus, setFilterStatus] = useState('all')
  const [filterRisk, setFilterRisk] = useState('all')
  const [selectedPatient, setSelectedPatient] = useState<Patient | null>(null)
  const [activeTab, setActiveTab] = useState('overview')

  // Mock data - in real app, this would come from API
  const mockPatients: Patient[] = [
    {
      id: 1,
      name: 'Jane Doe',
      email: 'jane.doe@email.com',
      phone: '+1 (555) 123-4567',
      date_of_birth: '1985-03-15',
      gender: 'Female',
      address: '123 Main St, City, State 12345',
      emergency_contact: '+1 (555) 987-6543',
      blood_type: 'O+',
      allergies: ['Penicillin', 'Peanuts'],
      conditions: ['Type 2 Diabetes', 'Hypertension'],
      medications: ['Metformin', 'Lisinopril'],
      last_visit: '2024-01-15',
      next_appointment: '2024-02-15',
      status: 'active',
      risk_level: 'medium',
      insurance: 'Blue Cross Blue Shield',
      primary_doctor: 'Dr. Sarah Smith',
      notes: 'Patient shows good adherence to medication regimen'
    },
    {
      id: 2,
      name: 'John Smith',
      email: 'john.smith@email.com',
      phone: '+1 (555) 234-5678',
      date_of_birth: '1978-07-22',
      gender: 'Male',
      address: '456 Oak Ave, City, State 12345',
      emergency_contact: '+1 (555) 876-5432',
      blood_type: 'A-',
      allergies: ['Sulfa drugs'],
      conditions: ['Asthma', 'High Cholesterol'],
      medications: ['Albuterol', 'Atorvastatin'],
      last_visit: '2024-01-10',
      status: 'active',
      risk_level: 'low',
      insurance: 'Aetna',
      primary_doctor: 'Dr. Michael Johnson',
      notes: 'Asthma well controlled with current treatment'
    },
    {
      id: 3,
      name: 'Maria Garcia',
      email: 'maria.garcia@email.com',
      phone: '+1 (555) 345-6789',
      date_of_birth: '1992-11-08',
      gender: 'Female',
      address: '789 Pine Rd, City, State 12345',
      emergency_contact: '+1 (555) 765-4321',
      blood_type: 'B+',
      allergies: ['Latex'],
      conditions: ['Migraine', 'Anxiety'],
      medications: ['Sumatriptan', 'Sertraline'],
      last_visit: '2024-01-20',
      status: 'active',
      risk_level: 'high',
      insurance: 'Cigna',
      primary_doctor: 'Dr. Sarah Smith',
      notes: 'Requires close monitoring for anxiety symptoms'
    }
  ]

  const mockStats: PatientStats = {
    total_patients: 1250,
    active_patients: 1180,
    new_patients_this_month: 45,
    high_risk_patients: 89,
    average_age: 42.5,
    gender_distribution: { male: 580, female: 650, other: 20 },
    top_conditions: [
      { condition: 'Hypertension', count: 234 },
      { condition: 'Diabetes', count: 189 },
      { condition: 'Asthma', count: 156 },
      { condition: 'Depression', count: 134 },
      { condition: 'High Cholesterol', count: 123 }
    ],
    appointment_completion_rate: 94.2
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
      setPatients(mockPatients)
      setFilteredPatients(mockPatients)
      setStats(mockStats)
      setLoading(false)
    }, 1000)
  }, [router])

  useEffect(() => {
    const filtered = patients.filter(patient => {
      const matchesSearch = patient.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           patient.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           patient.phone.includes(searchTerm)
      const matchesStatus = filterStatus === 'all' || patient.status === filterStatus
      const matchesRisk = filterRisk === 'all' || patient.risk_level === filterRisk
      return matchesSearch && matchesStatus && matchesRisk
    })
    setFilteredPatients(filtered)
  }, [patients, searchTerm, filterStatus, filterRisk])

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active':
        return 'bg-green-100 text-green-800'
      case 'inactive':
        return 'bg-gray-100 text-gray-800'
      case 'emergency':
        return 'bg-red-100 text-red-800'
      default:
        return 'bg-gray-100 text-gray-800'
    }
  }

  const getRiskColor = (risk: string) => {
    switch (risk) {
      case 'low':
        return 'bg-green-100 text-green-800'
      case 'medium':
        return 'bg-yellow-100 text-yellow-800'
      case 'high':
        return 'bg-red-100 text-red-800'
      default:
        return 'bg-gray-100 text-gray-800'
    }
  }

  const calculateAge = (dateOfBirth: string) => {
    const today = new Date()
    const birthDate = new Date(dateOfBirth)
    let age = today.getFullYear() - birthDate.getFullYear()
    const monthDiff = today.getMonth() - birthDate.getMonth()
    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
      age--
    }
    return age
  }

  const handlePatientClick = (patient: Patient) => {
    setSelectedPatient(patient)
  }

  const handleAddPatient = () => {
    toast.success('Add patient functionality coming soon!')
  }

  const handleExportPatients = () => {
    toast.success('Patient data exported successfully!')
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 flex items-center justify-center">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-blue-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-blue-700 text-lg font-medium">Loading patient data...</p>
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
                <h1 className="text-2xl font-bold text-gray-900">Patient Management</h1>
                <p className="text-gray-600">Manage patient records and information</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Button variant="outline" size="sm" onClick={handleExportPatients}>
                <DownloadIcon className="w-4 h-4 mr-2" />
                Export
              </Button>
              <Button onClick={handleAddPatient}>
                <Plus className="w-4 h-4 mr-2" />
                Add Patient
              </Button>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-6 py-8">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="patients">All Patients</TabsTrigger>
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
                      <p className="text-sm font-medium text-gray-600">Total Patients</p>
                      <p className="text-2xl font-bold text-gray-900">{stats?.total_patients}</p>
                    </div>
                    <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                      <Users className="w-6 h-6 text-blue-600" />
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-white/80 backdrop-blur-sm border-0">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-gray-600">Active Patients</p>
                      <p className="text-2xl font-bold text-gray-900">{stats?.active_patients}</p>
                    </div>
                    <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
                      <CheckCircleIcon className="w-6 h-6 text-green-600" />
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-white/80 backdrop-blur-sm border-0">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-gray-600">New This Month</p>
                      <p className="text-2xl font-bold text-gray-900">{stats?.new_patients_this_month}</p>
                    </div>
                    <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center">
                      <TrendingUpIcon className="w-6 h-6 text-purple-600" />
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-white/80 backdrop-blur-sm border-0">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-gray-600">High Risk</p>
                      <p className="text-2xl font-bold text-gray-900">{stats?.high_risk_patients}</p>
                    </div>
                    <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center">
                      <AlertTriangleIcon className="w-6 h-6 text-red-600" />
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            {/* Recent Patients */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
            >
              <Card className="bg-white/80 backdrop-blur-sm border-0">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <ClockIcon className="w-5 h-5 text-blue-500" />
                    Recent Patients
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {patients.slice(0, 5).map((patient) => (
                      <div
                        key={patient.id}
                        className="flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:bg-gray-50 cursor-pointer transition-colors"
                        onClick={() => handlePatientClick(patient)}
                      >
                        <div className="flex items-center gap-4">
                          <Avatar className="w-10 h-10">
                            <AvatarImage src={`/api/avatar/${patient.id}`} />
                            <AvatarFallback className="bg-blue-500 text-white">
                              {patient.name.split(' ').map(n => n[0]).join('')}
                            </AvatarFallback>
                          </Avatar>
                          <div>
                            <h4 className="font-medium text-gray-900">{patient.name}</h4>
                            <p className="text-sm text-gray-600">{patient.email}</p>
                            <p className="text-xs text-gray-500">Age: {calculateAge(patient.date_of_birth)} • {patient.gender}</p>
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          <Badge className={getStatusColor(patient.status)}>
                            {patient.status}
                          </Badge>
                          <Badge className={getRiskColor(patient.risk_level)}>
                            {patient.risk_level} risk
                          </Badge>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            {/* Top Conditions */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              <Card className="bg-white/80 backdrop-blur-sm border-0">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <ActivityIcon className="w-5 h-5 text-blue-500" />
                    Top Medical Conditions
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {stats?.top_conditions.map((condition, index) => (
                      <div key={condition.condition} className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                            <span className="text-sm font-medium text-blue-600">{index + 1}</span>
                          </div>
                          <span className="font-medium text-gray-900">{condition.condition}</span>
                        </div>
                        <Badge variant="outline">{condition.count} patients</Badge>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </TabsContent>

          {/* Patients Tab */}
          <TabsContent value="patients" className="space-y-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <Card className="bg-white/80 backdrop-blur-sm border-0">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Users className="w-5 h-5 text-blue-500" />
                    All Patients
                  </CardTitle>
                  <CardDescription>Search and filter patient records</CardDescription>
                </CardHeader>
                <CardContent>
                  {/* Search and Filters */}
                  <div className="flex gap-4 mb-6">
                    <div className="flex-1 relative">
                      <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                      <Input
                        placeholder="Search patients by name, email, or phone..."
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
                      <option value="active">Active</option>
                      <option value="inactive">Inactive</option>
                      <option value="emergency">Emergency</option>
                    </select>
                    <select
                      value={filterRisk}
                      onChange={(e) => setFilterRisk(e.target.value)}
                      className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      <option value="all">All Risk Levels</option>
                      <option value="low">Low Risk</option>
                      <option value="medium">Medium Risk</option>
                      <option value="high">High Risk</option>
                    </select>
                  </div>

                  {/* Patients List */}
                  <div className="space-y-4">
                    {filteredPatients.map((patient) => (
                      <div
                        key={patient.id}
                        className="p-6 border border-gray-200 rounded-lg bg-white hover:shadow-md transition-shadow cursor-pointer"
                        onClick={() => handlePatientClick(patient)}
                      >
                        <div className="flex items-start justify-between">
                          <div className="flex items-center gap-4">
                            <Avatar className="w-12 h-12">
                              <AvatarImage src={`/api/avatar/${patient.id}`} />
                              <AvatarFallback className="bg-blue-500 text-white">
                                {patient.name.split(' ').map(n => n[0]).join('')}
                              </AvatarFallback>
                            </Avatar>
                            <div>
                              <h4 className="text-lg font-semibold text-gray-900">{patient.name}</h4>
                              <p className="text-sm text-gray-600">{patient.email}</p>
                              <p className="text-sm text-gray-600">{patient.phone}</p>
                              <div className="flex items-center gap-2 mt-2">
                                <span className="text-xs text-gray-500">Age: {calculateAge(patient.date_of_birth)}</span>
                                <span className="text-xs text-gray-500">•</span>
                                <span className="text-xs text-gray-500">{patient.gender}</span>
                                <span className="text-xs text-gray-500">•</span>
                                <span className="text-xs text-gray-500">{patient.blood_type}</span>
                              </div>
                            </div>
                          </div>
                          <div className="flex items-center gap-2">
                            <Badge className={getStatusColor(patient.status)}>
                              {patient.status}
                            </Badge>
                            <Badge className={getRiskColor(patient.risk_level)}>
                              {patient.risk_level} risk
                            </Badge>
                          </div>
                        </div>

                        <div className="mt-4 pt-4 border-t border-gray-200">
                          <div className="grid md:grid-cols-3 gap-4">
                            <div>
                              <h5 className="font-medium text-gray-900 mb-1">Conditions</h5>
                              <div className="flex flex-wrap gap-1">
                                {patient.conditions.slice(0, 2).map((condition) => (
                                  <Badge key={condition} variant="outline" className="text-xs">
                                    {condition}
                                  </Badge>
                                ))}
                                {patient.conditions.length > 2 && (
                                  <Badge variant="outline" className="text-xs">
                                    +{patient.conditions.length - 2} more
                                  </Badge>
                                )}
                              </div>
                            </div>
                            <div>
                              <h5 className="font-medium text-gray-900 mb-1">Medications</h5>
                              <div className="flex flex-wrap gap-1">
                                {patient.medications.slice(0, 2).map((medication) => (
                                  <Badge key={medication} variant="outline" className="text-xs">
                                    {medication}
                                  </Badge>
                                ))}
                                {patient.medications.length > 2 && (
                                  <Badge variant="outline" className="text-xs">
                                    +{patient.medications.length - 2} more
                                  </Badge>
                                )}
                              </div>
                            </div>
                            <div>
                              <h5 className="font-medium text-gray-900 mb-1">Last Visit</h5>
                              <p className="text-sm text-gray-600">{patient.last_visit}</p>
                              {patient.next_appointment && (
                                <p className="text-sm text-gray-600">Next: {patient.next_appointment}</p>
                              )}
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

          {/* Analytics Tab */}
          <TabsContent value="analytics" className="space-y-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <Card className="bg-white/80 backdrop-blur-sm border-0">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <TrendingUpIcon className="w-5 h-5 text-blue-500" />
                    Patient Analytics
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid md:grid-cols-2 gap-6">
                    {/* Gender Distribution */}
                    <div>
                      <h4 className="font-medium text-gray-900 mb-4">Gender Distribution</h4>
                      <div className="space-y-3">
                        <div className="flex items-center justify-between">
                          <span className="text-sm text-gray-600">Male</span>
                          <div className="flex items-center gap-2">
                            <div className="w-32 bg-gray-200 rounded-full h-2">
                              <div 
                                className="bg-blue-500 h-2 rounded-full" 
                                style={{ width: `${(stats?.gender_distribution.male || 0) / (stats?.total_patients || 1) * 100}%` }}
                              ></div>
                            </div>
                            <span className="text-sm font-medium">{stats?.gender_distribution.male}</span>
                          </div>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-sm text-gray-600">Female</span>
                          <div className="flex items-center gap-2">
                            <div className="w-32 bg-gray-200 rounded-full h-2">
                              <div 
                                className="bg-pink-500 h-2 rounded-full" 
                                style={{ width: `${(stats?.gender_distribution.female || 0) / (stats?.total_patients || 1) * 100}%` }}
                              ></div>
                            </div>
                            <span className="text-sm font-medium">{stats?.gender_distribution.female}</span>
                          </div>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-sm text-gray-600">Other</span>
                          <div className="flex items-center gap-2">
                            <div className="w-32 bg-gray-200 rounded-full h-2">
                              <div 
                                className="bg-purple-500 h-2 rounded-full" 
                                style={{ width: `${(stats?.gender_distribution.other || 0) / (stats?.total_patients || 1) * 100}%` }}
                              ></div>
                            </div>
                            <span className="text-sm font-medium">{stats?.gender_distribution.other}</span>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Key Metrics */}
                    <div>
                      <h4 className="font-medium text-gray-900 mb-4">Key Metrics</h4>
                      <div className="space-y-4">
                        <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                          <span className="text-sm text-gray-600">Average Age</span>
                          <span className="font-medium">{stats?.average_age} years</span>
                        </div>
                        <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                          <span className="text-sm text-gray-600">Appointment Completion Rate</span>
                          <span className="font-medium">{stats?.appointment_completion_rate}%</span>
                        </div>
                        <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                          <span className="text-sm text-gray-600">High Risk Patients</span>
                          <span className="font-medium text-red-600">{stats?.high_risk_patients}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </TabsContent>
        </Tabs>
      </div>

      {/* Patient Detail Modal */}
      {selectedPatient && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto"
          >
            <div className="p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold text-gray-900">Patient Details</h2>
                <Button variant="ghost" onClick={() => setSelectedPatient(null)}>
                  ×
                </Button>
              </div>
              
              <div className="space-y-6">
                {/* Basic Info */}
                <div className="flex items-center gap-4">
                  <Avatar className="w-16 h-16">
                    <AvatarImage src={`/api/avatar/${selectedPatient.id}`} />
                    <AvatarFallback className="bg-blue-500 text-white text-lg">
                      {selectedPatient.name.split(' ').map(n => n[0]).join('')}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <h3 className="text-xl font-semibold text-gray-900">{selectedPatient.name}</h3>
                    <p className="text-gray-600">{selectedPatient.email}</p>
                    <p className="text-gray-600">{selectedPatient.phone}</p>
                  </div>
                  <div className="ml-auto flex gap-2">
                    <Badge className={getStatusColor(selectedPatient.status)}>
                      {selectedPatient.status}
                    </Badge>
                    <Badge className={getRiskColor(selectedPatient.risk_level)}>
                      {selectedPatient.risk_level} risk
                    </Badge>
                  </div>
                </div>

                {/* Contact & Demographics */}
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <h4 className="font-medium text-gray-900 mb-3">Contact Information</h4>
                    <div className="space-y-2 text-sm">
                      <p><span className="font-medium">Address:</span> {selectedPatient.address}</p>
                      <p><span className="font-medium">Emergency Contact:</span> {selectedPatient.emergency_contact}</p>
                      <p><span className="font-medium">Insurance:</span> {selectedPatient.insurance}</p>
                      <p><span className="font-medium">Primary Doctor:</span> {selectedPatient.primary_doctor}</p>
                    </div>
                  </div>
                  <div>
                    <h4 className="font-medium text-gray-900 mb-3">Demographics</h4>
                    <div className="space-y-2 text-sm">
                      <p><span className="font-medium">Date of Birth:</span> {selectedPatient.date_of_birth}</p>
                      <p><span className="font-medium">Age:</span> {calculateAge(selectedPatient.date_of_birth)} years</p>
                      <p><span className="font-medium">Gender:</span> {selectedPatient.gender}</p>
                      <p><span className="font-medium">Blood Type:</span> {selectedPatient.blood_type}</p>
                    </div>
                  </div>
                </div>

                {/* Medical Information */}
                <div>
                  <h4 className="font-medium text-gray-900 mb-3">Medical Information</h4>
                  <div className="grid md:grid-cols-3 gap-4">
                    <div>
                      <h5 className="font-medium text-gray-700 mb-2">Conditions</h5>
                      <div className="flex flex-wrap gap-1">
                        {selectedPatient.conditions.map((condition) => (
                          <Badge key={condition} variant="outline" className="text-xs">
                            {condition}
                          </Badge>
                        ))}
                      </div>
                    </div>
                    <div>
                      <h5 className="font-medium text-gray-700 mb-2">Medications</h5>
                      <div className="flex flex-wrap gap-1">
                        {selectedPatient.medications.map((medication) => (
                          <Badge key={medication} variant="outline" className="text-xs">
                            {medication}
                          </Badge>
                        ))}
                      </div>
                    </div>
                    <div>
                      <h5 className="font-medium text-gray-700 mb-2">Allergies</h5>
                      <div className="flex flex-wrap gap-1">
                        {selectedPatient.allergies.map((allergy) => (
                          <Badge key={allergy} variant="outline" className="text-xs bg-red-50 text-red-700">
                            {allergy}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Notes */}
                {selectedPatient.notes && (
                  <div>
                    <h4 className="font-medium text-gray-900 mb-3">Notes</h4>
                    <p className="text-sm text-gray-600 bg-gray-50 p-3 rounded-lg">
                      {selectedPatient.notes}
                    </p>
                  </div>
                )}

                {/* Actions */}
                <div className="flex gap-2 pt-4 border-t border-gray-200">
                  <Button variant="outline" className="flex-1">
                    <Edit className="w-4 h-4 mr-2" />
                    Edit Patient
                  </Button>
                  <Button variant="outline" className="flex-1">
                    <FileTextIcon className="w-4 h-4 mr-2" />
                    View Records
                  </Button>
                  <Button className="flex-1">
                    <CalendarIcon className="w-4 h-4 mr-2" />
                    Schedule Appointment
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