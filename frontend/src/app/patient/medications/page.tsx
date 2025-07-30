"use client"

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { motion } from 'framer-motion'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Progress } from '@/components/ui/progress'
import { 
  ArrowLeft,
  Pill,
  Clock,
  AlertTriangle,
  CheckCircle,
  Plus,
  Calendar,
  Bell,
  FileText,
  Download,
  Share2,
  Eye,
  Edit,
  Trash2,
  Search,
  Filter,
  TrendingUp,
  TrendingDown,
  Minus,
  Heart,
  Activity,
  Zap,
  Shield,
  Info,
  Clock as ClockIcon,
  Calendar as CalendarIcon,
  User,
  Stethoscope
} from 'lucide-react'
import { toast } from 'react-hot-toast'

interface Medication {
  id: number
  name: string
  generic_name: string
  dosage: string
  frequency: string
  start_date: string
  end_date?: string
  status: 'active' | 'discontinued' | 'completed' | 'pending'
  prescribed_by: string
  pharmacy: string
  refills_remaining: number
  next_refill_date?: string
  side_effects: string[]
  interactions: string[]
  instructions: string
  notes?: string
  category: string
  priority: 'high' | 'medium' | 'low'
}

interface MedicationSchedule {
  id: number
  medication_id: number
  time: string
  day: string
  taken: boolean
  date: string
}

export default function MedicationsPage() {
  const router = useRouter()
  const [user, setUser] = useState<any>(null)
  const [activeTab, setActiveTab] = useState('overview')
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState('')
  const [filterStatus, setFilterStatus] = useState('all')

  // Mock data - in real app, this would come from API
  const medications: Medication[] = [
    {
      id: 1,
      name: 'Metformin',
      generic_name: 'Metformin Hydrochloride',
      dosage: '500mg',
      frequency: 'Twice daily',
      start_date: '2023-12-01',
      status: 'active',
      prescribed_by: 'Dr. Sarah Smith',
      pharmacy: 'CVS Pharmacy',
      refills_remaining: 2,
      next_refill_date: '2024-02-15',
      side_effects: ['Nausea', 'Diarrhea', 'Stomach upset'],
      interactions: ['Alcohol', 'Certain antibiotics'],
      instructions: 'Take with food to reduce stomach upset',
      notes: 'For diabetes management',
      category: 'Diabetes',
      priority: 'high'
    },
    {
      id: 2,
      name: 'Lisinopril',
      generic_name: 'Lisinopril',
      dosage: '10mg',
      frequency: 'Once daily',
      start_date: '2023-11-15',
      status: 'active',
      prescribed_by: 'Dr. Michael Johnson',
      pharmacy: 'Walgreens',
      refills_remaining: 1,
      next_refill_date: '2024-02-01',
      side_effects: ['Dry cough', 'Dizziness', 'Fatigue'],
      interactions: ['NSAIDs', 'Lithium'],
      instructions: 'Take in the morning, same time each day',
      notes: 'For blood pressure control',
      category: 'Cardiovascular',
      priority: 'high'
    },
    {
      id: 3,
      name: 'Atorvastatin',
      generic_name: 'Atorvastatin Calcium',
      dosage: '20mg',
      frequency: 'Once daily',
      start_date: '2023-10-20',
      status: 'active',
      prescribed_by: 'Dr. Sarah Smith',
      pharmacy: 'CVS Pharmacy',
      refills_remaining: 3,
      next_refill_date: '2024-03-01',
      side_effects: ['Muscle pain', 'Headache', 'Nausea'],
      interactions: ['Grapefruit juice', 'Certain antibiotics'],
      instructions: 'Take in the evening',
      notes: 'For cholesterol management',
      category: 'Cardiovascular',
      priority: 'medium'
    }
  ]

  const medicationSchedule: MedicationSchedule[] = [
    {
      id: 1,
      medication_id: 1,
      time: '08:00',
      day: 'Every day',
      taken: true,
      date: '2024-01-20'
    },
    {
      id: 2,
      medication_id: 1,
      time: '20:00',
      day: 'Every day',
      taken: false,
      date: '2024-01-20'
    },
    {
      id: 3,
      medication_id: 2,
      time: '08:00',
      day: 'Every day',
      taken: true,
      date: '2024-01-20'
    },
    {
      id: 4,
      medication_id: 3,
      time: '20:00',
      day: 'Every day',
      taken: false,
      date: '2024-01-20'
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
      case 'active':
        return 'bg-green-100 text-green-800'
      case 'discontinued':
        return 'bg-red-100 text-red-800'
      case 'completed':
        return 'bg-blue-100 text-blue-800'
      case 'pending':
        return 'bg-yellow-100 text-yellow-800'
      default:
        return 'bg-gray-100 text-gray-800'
    }
  }

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high':
        return 'bg-red-100 text-red-800'
      case 'medium':
        return 'bg-yellow-100 text-yellow-800'
      case 'low':
        return 'bg-green-100 text-green-800'
      default:
        return 'bg-gray-100 text-gray-800'
    }
  }

  const getAdherenceRate = () => {
    const totalDoses = medicationSchedule.length
    const takenDoses = medicationSchedule.filter(dose => dose.taken).length
    return Math.round((takenDoses / totalDoses) * 100)
  }

  const getNextDose = () => {
    const nextDose = medicationSchedule.find(dose => !dose.taken && new Date(dose.date) >= new Date())
    return nextDose
  }

  const markAsTaken = (scheduleId: number) => {
    // In real app, this would update the API
    toast.success('Medication marked as taken!')
  }

  const requestRefill = (medicationId: number) => {
    toast.success('Refill request sent to pharmacy!')
  }

  const filteredMedications = medications.filter(med => {
    const matchesSearch = med.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         med.generic_name.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesStatus = filterStatus === 'all' || med.status === filterStatus
    return matchesSearch && matchesStatus
  })

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-teal-50 to-cyan-50 flex items-center justify-center">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-emerald-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-emerald-700 text-lg font-medium">Loading your medications...</p>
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
                <h1 className="text-2xl font-bold text-gray-900">Medications</h1>
                <p className="text-gray-600">Manage your prescriptions and medication schedule</p>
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
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="medications">My Medications</TabsTrigger>
            <TabsTrigger value="schedule">Schedule</TabsTrigger>
            <TabsTrigger value="refills">Refills</TabsTrigger>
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
                    <Pill className="w-5 h-5 text-emerald-500" />
                    Medication Overview
                  </CardTitle>
                  <CardDescription>
                    Summary of your medication management and adherence
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                    <div className="text-center p-4 bg-emerald-50 rounded-lg">
                      <Pill className="w-8 h-8 text-emerald-600 mx-auto mb-2" />
                      <h3 className="font-semibold text-gray-900">Active Medications</h3>
                      <p className="text-2xl font-bold text-emerald-600">
                        {medications.filter(m => m.status === 'active').length}
                      </p>
                      <p className="text-sm text-gray-600">Current prescriptions</p>
                    </div>
                    <div className="text-center p-4 bg-blue-50 rounded-lg">
                      <CheckCircle className="w-8 h-8 text-blue-600 mx-auto mb-2" />
                      <h3 className="font-semibold text-gray-900">Adherence Rate</h3>
                      <p className="text-2xl font-bold text-blue-600">{getAdherenceRate()}%</p>
                      <p className="text-sm text-gray-600">Doses taken on time</p>
                    </div>
                    <div className="text-center p-4 bg-orange-50 rounded-lg">
                      <AlertTriangle className="w-8 h-8 text-orange-600 mx-auto mb-2" />
                      <h3 className="font-semibold text-gray-900">Refills Needed</h3>
                      <p className="text-2xl font-bold text-orange-600">
                        {medications.filter(m => m.refills_remaining <= 1).length}
                      </p>
                      <p className="text-sm text-gray-600">Low on refills</p>
                    </div>
                    <div className="text-center p-4 bg-purple-50 rounded-lg">
                      <Calendar className="w-8 h-8 text-purple-600 mx-auto mb-2" />
                      <h3 className="font-semibold text-gray-900">Next Dose</h3>
                      <p className="text-2xl font-bold text-purple-600">
                        {getNextDose()?.time || 'None'}
                      </p>
                      <p className="text-sm text-gray-600">Today's schedule</p>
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
                    <Clock className="w-5 h-5 text-emerald-500" />
                    Today's Medication Schedule
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {medicationSchedule.map((dose) => {
                      const medication = medications.find(m => m.id === dose.medication_id)
                      return (
                        <div key={dose.id} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                          <div className="flex items-center gap-4">
                            <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                              dose.taken ? 'bg-green-100' : 'bg-gray-100'
                            }`}>
                              {dose.taken ? (
                                <CheckCircle className="w-5 h-5 text-green-600" />
                              ) : (
                                <Clock className="w-5 h-5 text-gray-600" />
                              )}
                            </div>
                            <div>
                              <h4 className="font-medium text-gray-900">{medication?.name}</h4>
                              <p className="text-sm text-gray-600">{medication?.dosage} • {dose.time}</p>
                            </div>
                          </div>
                          <div className="flex items-center gap-2">
                            {!dose.taken && (
                              <Button
                                size="sm"
                                onClick={() => markAsTaken(dose.id)}
                                className="bg-emerald-500 hover:bg-emerald-600"
                              >
                                Mark Taken
                              </Button>
                            )}
                            <Badge className={dose.taken ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'}>
                              {dose.taken ? 'Taken' : 'Pending'}
                            </Badge>
                          </div>
                        </div>
                      )
                    })}
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            {/* Medication Categories */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              <Card className="bg-white/80 backdrop-blur-sm border-0">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Activity className="w-5 h-5 text-emerald-500" />
                    Medication Categories
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid md:grid-cols-2 gap-4">
                    {['Diabetes', 'Cardiovascular'].map((category) => {
                      const categoryMeds = medications.filter(m => m.category === category)
                      return (
                        <div key={category} className="p-4 bg-gray-50 rounded-lg">
                          <h4 className="font-medium text-gray-900 mb-2">{category}</h4>
                          <p className="text-sm text-gray-600 mb-3">{categoryMeds.length} medications</p>
                          <div className="space-y-2">
                            {categoryMeds.map((med) => (
                              <div key={med.id} className="flex items-center justify-between text-sm">
                                <span className="text-gray-700">{med.name}</span>
                                <Badge className={getPriorityColor(med.priority)}>
                                  {med.priority}
                                </Badge>
                              </div>
                            ))}
                          </div>
                        </div>
                      )
                    })}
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
                  <div className="flex items-center justify-between">
                    <div>
                      <CardTitle className="flex items-center gap-2">
                        <Pill className="w-5 h-5 text-emerald-500" />
                        My Medications
                      </CardTitle>
                      <CardDescription>Manage your prescriptions and medication information</CardDescription>
                    </div>
                    <Button variant="outline" size="sm">
                      <Plus className="w-4 h-4 mr-2" />
                      Add Medication
                    </Button>
                  </div>
                </CardHeader>
                <CardContent>
                  {/* Search and Filter */}
                  <div className="flex gap-4 mb-6">
                    <div className="flex-1 relative">
                      <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                      <input
                        type="text"
                        placeholder="Search medications..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                      />
                    </div>
                    <select
                      value={filterStatus}
                      onChange={(e) => setFilterStatus(e.target.value)}
                      className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                    >
                      <option value="all">All Status</option>
                      <option value="active">Active</option>
                      <option value="discontinued">Discontinued</option>
                      <option value="completed">Completed</option>
                    </select>
                  </div>

                  {/* Medications List */}
                  <div className="space-y-4">
                    {filteredMedications.map((medication) => (
                      <div key={medication.id} className="p-6 border border-gray-200 rounded-lg bg-white">
                        <div className="flex items-start justify-between mb-4">
                          <div className="flex-1">
                            <div className="flex items-center gap-2 mb-2">
                              <h4 className="text-lg font-semibold text-gray-900">{medication.name}</h4>
                              <Badge className={getStatusColor(medication.status)}>
                                {medication.status}
                              </Badge>
                              <Badge className={getPriorityColor(medication.priority)}>
                                {medication.priority} priority
                              </Badge>
                            </div>
                            <p className="text-sm text-gray-600 mb-2">{medication.generic_name}</p>
                            <p className="text-sm text-gray-700 mb-2">
                              <span className="font-medium">Dosage:</span> {medication.dosage} • {medication.frequency}
                            </p>
                            <p className="text-sm text-gray-700 mb-2">
                              <span className="font-medium">Prescribed by:</span> {medication.prescribed_by}
                            </p>
                            <p className="text-sm text-gray-700 mb-2">
                              <span className="font-medium">Pharmacy:</span> {medication.pharmacy}
                            </p>
                            {medication.notes && (
                              <p className="text-sm text-gray-600 italic">"{medication.notes}"</p>
                            )}
                          </div>
                          <div className="flex gap-2">
                            <Button variant="outline" size="sm">
                              <Eye className="w-4 h-4" />
                            </Button>
                            <Button variant="outline" size="sm">
                              <Edit className="w-4 h-4" />
                            </Button>
                          </div>
                        </div>

                        {/* Additional Details */}
                        <div className="grid md:grid-cols-2 gap-4 pt-4 border-t border-gray-200">
                          <div>
                            <h5 className="font-medium text-gray-900 mb-2">Instructions</h5>
                            <p className="text-sm text-gray-600">{medication.instructions}</p>
                          </div>
                          <div>
                            <h5 className="font-medium text-gray-900 mb-2">Refill Information</h5>
                            <div className="space-y-1 text-sm">
                              <p className="text-gray-600">
                                Refills remaining: <span className="font-medium">{medication.refills_remaining}</span>
                              </p>
                              {medication.next_refill_date && (
                                <p className="text-gray-600">
                                  Next refill: <span className="font-medium">{medication.next_refill_date}</span>
                                </p>
                              )}
                              {medication.refills_remaining <= 1 && (
                                <Button
                                  size="sm"
                                  variant="outline"
                                  onClick={() => requestRefill(medication.id)}
                                  className="mt-2"
                                >
                                  Request Refill
                                </Button>
                              )}
                            </div>
                          </div>
                        </div>

                        {/* Side Effects and Interactions */}
                        <div className="grid md:grid-cols-2 gap-4 pt-4 border-t border-gray-200 mt-4">
                          <div>
                            <h5 className="font-medium text-gray-900 mb-2">Common Side Effects</h5>
                            <div className="flex flex-wrap gap-1">
                              {medication.side_effects.map((effect, index) => (
                                <Badge key={index} variant="outline" className="text-xs">
                                  {effect}
                                </Badge>
                              ))}
                            </div>
                          </div>
                          <div>
                            <h5 className="font-medium text-gray-900 mb-2">Drug Interactions</h5>
                            <div className="flex flex-wrap gap-1">
                              {medication.interactions.map((interaction, index) => (
                                <Badge key={index} variant="outline" className="text-xs bg-red-50 text-red-700">
                                  {interaction}
                                </Badge>
                              ))}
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

          {/* Schedule Tab */}
          <TabsContent value="schedule" className="space-y-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <Card className="bg-white/80 backdrop-blur-sm border-0">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Clock className="w-5 h-5 text-emerald-500" />
                    Medication Schedule
                  </CardTitle>
                  <CardDescription>Track your daily medication schedule and adherence</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-6">
                    {/* Weekly Schedule */}
                    <div>
                      <h4 className="font-medium text-gray-900 mb-4">This Week's Schedule</h4>
                      <div className="grid gap-4">
                        {['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'].map((day) => (
                          <div key={day} className="p-4 border border-gray-200 rounded-lg">
                            <h5 className="font-medium text-gray-900 mb-3">{day}</h5>
                            <div className="space-y-2">
                              {medicationSchedule.filter(dose => dose.day === 'Every day').map((dose) => {
                                const medication = medications.find(m => m.id === dose.medication_id)
                                return (
                                  <div key={`${day}-${dose.id}`} className="flex items-center justify-between p-2 bg-gray-50 rounded">
                                    <div className="flex items-center gap-3">
                                      <Clock className="w-4 h-4 text-gray-500" />
                                      <span className="text-sm font-medium">{dose.time}</span>
                                      <span className="text-sm text-gray-600">{medication?.name}</span>
                                    </div>
                                    <Badge className="bg-green-100 text-green-800">Scheduled</Badge>
                                  </div>
                                )
                              })}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </TabsContent>

          {/* Refills Tab */}
          <TabsContent value="refills" className="space-y-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <Card className="bg-white/80 backdrop-blur-sm border-0">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <AlertTriangle className="w-5 h-5 text-emerald-500" />
                    Refill Management
                  </CardTitle>
                  <CardDescription>Track and request medication refills</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {medications.map((medication) => (
                      <div key={medication.id} className="p-4 border border-gray-200 rounded-lg">
                        <div className="flex items-center justify-between">
                          <div>
                            <h4 className="font-medium text-gray-900">{medication.name}</h4>
                            <p className="text-sm text-gray-600">{medication.pharmacy}</p>
                            <p className="text-sm text-gray-600">
                              Refills remaining: <span className="font-medium">{medication.refills_remaining}</span>
                            </p>
                            {medication.next_refill_date && (
                              <p className="text-sm text-gray-600">
                                Next refill: <span className="font-medium">{medication.next_refill_date}</span>
                              </p>
                            )}
                          </div>
                          <div className="flex items-center gap-2">
                            {medication.refills_remaining <= 1 ? (
                              <Button
                                onClick={() => requestRefill(medication.id)}
                                className="bg-red-500 hover:bg-red-600"
                              >
                                Request Refill
                              </Button>
                            ) : (
                              <Badge className="bg-green-100 text-green-800">
                                Sufficient Supply
                              </Badge>
                            )}
                          </div>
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