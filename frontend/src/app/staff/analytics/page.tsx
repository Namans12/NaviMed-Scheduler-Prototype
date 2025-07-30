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
  TrendingUp,
  TrendingDown,
  Users,
  Calendar,
  Activity,
  Heart,
  AlertTriangle,
  CheckCircle,
  Clock,
  DollarSign,
  BarChart3,
  PieChart,
  LineChart,
  Download,
  Filter,
  RefreshCw,
  Eye,
  Target,
  Zap,
  Shield,
  Info,
  TrendingUp as TrendingUpIcon,
  TrendingDown as TrendingDownIcon,
  Users as UsersIcon,
  Calendar as CalendarIcon,
  Activity as ActivityIcon,
  Heart as HeartIcon,
  AlertTriangle as AlertTriangleIcon,
  CheckCircle as CheckCircleIcon,
  Clock as ClockIcon,
  DollarSign as DollarSignIcon,
  BarChart3 as BarChart3Icon,
  PieChart as PieChartIcon,
  LineChart as LineChartIcon,
  Download as DownloadIcon,
  Filter as FilterIcon,
  RefreshCw as RefreshCwIcon,
  Eye as EyeIcon,
  Target as TargetIcon,
  Zap as ZapIcon,
  Shield as ShieldIcon,
  Info as InfoIcon
} from 'lucide-react'
import { format, subDays, subMonths, startOfMonth, endOfMonth } from 'date-fns'
import { toast } from 'react-hot-toast'

interface AnalyticsData {
  overview: {
    total_patients: number
    total_appointments: number
    total_revenue: number
    avg_wait_time: number
    patient_satisfaction: number
    appointment_completion_rate: number
    emergency_appointments: number
    no_show_rate: number
  }
  trends: {
    daily_appointments: { date: string; count: number }[]
    weekly_revenue: { week: string; amount: number }[]
    monthly_patients: { month: string; count: number }[]
    appointment_types: { type: string; count: number }[]
  }
  performance: {
    doctor_performance: { doctor: string; appointments: number; satisfaction: number; revenue: number }[]
    department_stats: { department: string; patients: number; appointments: number; revenue: number }[]
    peak_hours: { hour: number; appointments: number }[]
    wait_times: { department: string; avg_wait: number }[]
  }
  insights: {
    top_conditions: { condition: string; count: number; trend: 'up' | 'down' }[]
    patient_demographics: { age_group: string; count: number; percentage: number }[]
    insurance_distribution: { insurance: string; count: number; percentage: number }[]
    risk_factors: { factor: string; patients: number; severity: 'low' | 'medium' | 'high' }[]
  }
}

export default function StaffAnalyticsPage() {
  const router = useRouter()
  const [user, setUser] = useState<any>(null)
  const [analyticsData, setAnalyticsData] = useState<AnalyticsData | null>(null)
  const [loading, setLoading] = useState(true)
  const [timeRange, setTimeRange] = useState('30d')
  const [activeTab, setActiveTab] = useState('overview')
  const [selectedMetric, setSelectedMetric] = useState<string | null>(null)

  // Mock data - in real app, this would come from API
  const mockAnalyticsData: AnalyticsData = {
    overview: {
      total_patients: 1250,
      total_appointments: 3456,
      total_revenue: 1250000,
      avg_wait_time: 18.5,
      patient_satisfaction: 4.6,
      appointment_completion_rate: 94.2,
      emergency_appointments: 89,
      no_show_rate: 5.8
    },
    trends: {
      daily_appointments: Array.from({ length: 30 }, (_, i) => ({
        date: format(subDays(new Date(), 29 - i), 'yyyy-MM-dd'),
        count: Math.floor(Math.random() * 50) + 20
      })),
      weekly_revenue: Array.from({ length: 12 }, (_, i) => ({
        week: `Week ${i + 1}`,
        amount: Math.floor(Math.random() * 50000) + 20000
      })),
      monthly_patients: Array.from({ length: 12 }, (_, i) => ({
        month: format(subMonths(new Date(), 11 - i), 'MMM yyyy'),
        count: Math.floor(Math.random() * 200) + 100
      })),
      appointment_types: [
        { type: 'Consultation', count: 45 },
        { type: 'Follow-up', count: 38 },
        { type: 'Emergency', count: 12 },
        { type: 'Procedure', count: 8 },
        { type: 'Routine Checkup', count: 53 }
      ]
    },
    performance: {
      doctor_performance: [
        { doctor: 'Dr. Sarah Smith', appointments: 25, satisfaction: 4.8, revenue: 125000 },
        { doctor: 'Dr. Michael Johnson', appointments: 18, satisfaction: 4.6, revenue: 98000 },
        { doctor: 'Dr. Emily Davis', appointments: 15, satisfaction: 4.7, revenue: 85000 },
        { doctor: 'Dr. James Wilson', appointments: 12, satisfaction: 4.5, revenue: 72000 }
      ],
      department_stats: [
        { department: 'Cardiology', patients: 234, appointments: 456, revenue: 180000 },
        { department: 'Orthopedics', patients: 189, appointments: 378, revenue: 145000 },
        { department: 'Neurology', patients: 156, appointments: 312, revenue: 120000 },
        { department: 'Pediatrics', patients: 298, appointments: 596, revenue: 95000 },
        { department: 'Emergency', patients: 89, appointments: 178, revenue: 85000 }
      ],
      peak_hours: Array.from({ length: 24 }, (_, i) => ({
        hour: i,
        appointments: Math.floor(Math.random() * 20) + 5
      })),
      wait_times: [
        { department: 'Cardiology', avg_wait: 25 },
        { department: 'Orthopedics', avg_wait: 18 },
        { department: 'Neurology', avg_wait: 22 },
        { department: 'Pediatrics', avg_wait: 15 },
        { department: 'Emergency', avg_wait: 8 }
      ]
    },
    insights: {
      top_conditions: [
        { condition: 'Hypertension', count: 234, trend: 'up' },
        { condition: 'Diabetes', count: 189, trend: 'up' },
        { condition: 'Asthma', count: 156, trend: 'down' },
        { condition: 'Depression', count: 134, trend: 'up' },
        { condition: 'High Cholesterol', count: 123, trend: 'stable' }
      ],
      patient_demographics: [
        { age_group: '0-18', count: 156, percentage: 12.5 },
        { age_group: '19-35', count: 234, percentage: 18.7 },
        { age_group: '36-50', count: 345, percentage: 27.6 },
        { age_group: '51-65', count: 298, percentage: 23.8 },
        { age_group: '65+', count: 217, percentage: 17.4 }
      ],
      insurance_distribution: [
        { insurance: 'Blue Cross Blue Shield', count: 456, percentage: 36.5 },
        { insurance: 'Aetna', count: 234, percentage: 18.7 },
        { insurance: 'Cigna', count: 189, percentage: 15.1 },
        { insurance: 'Medicare', count: 156, percentage: 12.5 },
        { insurance: 'Medicaid', count: 123, percentage: 9.8 },
        { insurance: 'Other', count: 92, percentage: 7.4 }
      ],
      risk_factors: [
        { factor: 'Smoking', patients: 89, severity: 'high' },
        { factor: 'Obesity', patients: 156, severity: 'medium' },
        { factor: 'Sedentary Lifestyle', patients: 234, severity: 'medium' },
        { factor: 'High Blood Pressure', patients: 345, severity: 'high' },
        { factor: 'Diabetes', patients: 189, severity: 'high' }
      ]
    }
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
      setAnalyticsData(mockAnalyticsData)
      setLoading(false)
    }, 1000)
  }, [router])

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(amount)
  }

  const getTrendIcon = (trend: string) => {
    switch (trend) {
      case 'up':
        return <TrendingUpIcon className="w-4 h-4 text-green-600" />
      case 'down':
        return <TrendingDownIcon className="w-4 h-4 text-red-600" />
      default:
        return <ActivityIcon className="w-4 h-4 text-gray-600" />
    }
  }

  const getSeverityColor = (severity: string) => {
    switch (severity) {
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

  const handleExportData = () => {
    toast.success('Analytics data exported successfully!')
  }

  const handleRefreshData = () => {
    setLoading(true)
    setTimeout(() => {
      setLoading(false)
      toast.success('Data refreshed successfully!')
    }, 1000)
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 flex items-center justify-center">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-blue-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-blue-700 text-lg font-medium">Loading analytics data...</p>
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
                <h1 className="text-2xl font-bold text-gray-900">Analytics Dashboard</h1>
                <p className="text-gray-600">Comprehensive healthcare analytics and insights</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <select
                value={timeRange}
                onChange={(e) => setTimeRange(e.target.value)}
                className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="7d">Last 7 days</option>
                <option value="30d">Last 30 days</option>
                <option value="90d">Last 90 days</option>
                <option value="1y">Last year</option>
              </select>
              <Button variant="outline" size="sm" onClick={handleRefreshData}>
                <RefreshCwIcon className="w-4 h-4 mr-2" />
                Refresh
              </Button>
              <Button variant="outline" size="sm" onClick={handleExportData}>
                <DownloadIcon className="w-4 h-4 mr-2" />
                Export
              </Button>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-6 py-8">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="trends">Trends</TabsTrigger>
            <TabsTrigger value="performance">Performance</TabsTrigger>
            <TabsTrigger value="insights">Insights</TabsTrigger>
          </TabsList>

          {/* Overview Tab */}
          <TabsContent value="overview" className="space-y-6">
            {/* Key Metrics */}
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
                      <p className="text-2xl font-bold text-gray-900">{analyticsData?.overview.total_patients}</p>
                      <p className="text-xs text-green-600 flex items-center gap-1 mt-1">
                        <TrendingUpIcon className="w-3 h-3" />
                        +12% from last month
                      </p>
                    </div>
                    <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                      <UsersIcon className="w-6 h-6 text-blue-600" />
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-white/80 backdrop-blur-sm border-0">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-gray-600">Total Revenue</p>
                      <p className="text-2xl font-bold text-gray-900">{formatCurrency(analyticsData?.overview.total_revenue || 0)}</p>
                      <p className="text-xs text-green-600 flex items-center gap-1 mt-1">
                        <TrendingUpIcon className="w-3 h-3" />
                        +8% from last month
                      </p>
                    </div>
                    <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
                      <DollarSignIcon className="w-6 h-6 text-green-600" />
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-white/80 backdrop-blur-sm border-0">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-gray-600">Patient Satisfaction</p>
                      <p className="text-2xl font-bold text-gray-900">{analyticsData?.overview.patient_satisfaction}/5.0</p>
                      <p className="text-xs text-green-600 flex items-center gap-1 mt-1">
                        <TrendingUpIcon className="w-3 h-3" />
                        +0.2 from last month
                      </p>
                    </div>
                    <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center">
                      <HeartIcon className="w-6 h-6 text-purple-600" />
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-white/80 backdrop-blur-sm border-0">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-gray-600">Completion Rate</p>
                      <p className="text-2xl font-bold text-gray-900">{analyticsData?.overview.appointment_completion_rate}%</p>
                      <p className="text-xs text-green-600 flex items-center gap-1 mt-1">
                        <TrendingUpIcon className="w-3 h-3" />
                        +2.1% from last month
                      </p>
                    </div>
                    <div className="w-12 h-12 bg-emerald-100 rounded-full flex items-center justify-center">
                      <CheckCircleIcon className="w-6 h-6 text-emerald-600" />
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            {/* Secondary Metrics */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="grid md:grid-cols-2 lg:grid-cols-4 gap-6"
            >
              <Card className="bg-white/80 backdrop-blur-sm border-0">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-gray-600">Avg Wait Time</p>
                      <p className="text-2xl font-bold text-gray-900">{analyticsData?.overview.avg_wait_time} min</p>
                      <p className="text-xs text-red-600 flex items-center gap-1 mt-1">
                        <TrendingDownIcon className="w-3 h-3" />
                        -2.5 min from last month
                      </p>
                    </div>
                    <div className="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center">
                      <ClockIcon className="w-6 h-6 text-orange-600" />
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-white/80 backdrop-blur-sm border-0">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-gray-600">Emergency Cases</p>
                      <p className="text-2xl font-bold text-gray-900">{analyticsData?.overview.emergency_appointments}</p>
                      <p className="text-xs text-red-600 flex items-center gap-1 mt-1">
                        <TrendingUpIcon className="w-3 h-3" />
                        +5 from last month
                      </p>
                    </div>
                    <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center">
                      <AlertTriangleIcon className="w-6 h-6 text-red-600" />
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-white/80 backdrop-blur-sm border-0">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-gray-600">No-Show Rate</p>
                      <p className="text-2xl font-bold text-gray-900">{analyticsData?.overview.no_show_rate}%</p>
                      <p className="text-xs text-green-600 flex items-center gap-1 mt-1">
                        <TrendingDownIcon className="w-3 h-3" />
                        -0.8% from last month
                      </p>
                    </div>
                    <div className="w-12 h-12 bg-yellow-100 rounded-full flex items-center justify-center">
                      <XCircle className="w-6 h-6 text-yellow-600" />
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-white/80 backdrop-blur-sm border-0">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-gray-600">Total Appointments</p>
                      <p className="text-2xl font-bold text-gray-900">{analyticsData?.overview.total_appointments}</p>
                      <p className="text-xs text-green-600 flex items-center gap-1 mt-1">
                        <TrendingUpIcon className="w-3 h-3" />
                        +15% from last month
                      </p>
                    </div>
                    <div className="w-12 h-12 bg-indigo-100 rounded-full flex items-center justify-center">
                      <CalendarIcon className="w-6 h-6 text-indigo-600" />
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            {/* Quick Insights */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="grid md:grid-cols-2 gap-6"
            >
              <Card className="bg-white/80 backdrop-blur-sm border-0">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <BarChart3Icon className="w-5 h-5 text-blue-500" />
                    Top Appointment Types
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {analyticsData?.trends.appointment_types.map((type, index) => (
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
                </CardContent>
              </Card>

              <Card className="bg-white/80 backdrop-blur-sm border-0">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <PieChart className="w-5 h-5 text-green-500" />
                    Department Performance
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {analyticsData?.performance.department_stats.slice(0, 5).map((dept, index) => (
                      <div key={dept.department} className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
                            <span className="text-sm font-medium text-green-600">{index + 1}</span>
                          </div>
                          <div>
                            <span className="font-medium text-gray-900">{dept.department}</span>
                            <p className="text-xs text-gray-600">{dept.patients} patients</p>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="font-medium text-gray-900">{formatCurrency(dept.revenue)}</p>
                          <p className="text-xs text-gray-600">{dept.appointments} appointments</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </TabsContent>

          {/* Trends Tab */}
          <TabsContent value="trends" className="space-y-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <Card className="bg-white/80 backdrop-blur-sm border-0">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <LineChart className="w-5 h-5 text-blue-500" />
                    Appointment Trends
                  </CardTitle>
                  <CardDescription>Daily appointment volume over the last 30 days</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="h-64 flex items-end justify-between gap-1">
                    {analyticsData?.trends.daily_appointments.map((day, index) => (
                      <div
                        key={day.date}
                        className="flex-1 bg-blue-500 rounded-t"
                        style={{
                          height: `${(day.count / Math.max(...analyticsData.trends.daily_appointments.map(d => d.count))) * 100}%`,
                          minHeight: '4px'
                        }}
                        title={`${day.date}: ${day.count} appointments`}
                      />
                    ))}
                  </div>
                  <div className="mt-4 grid grid-cols-6 gap-2 text-xs text-gray-600">
                    {analyticsData?.trends.daily_appointments
                      .filter((_, index) => index % 5 === 0)
                      .map(day => (
                        <div key={day.date} className="text-center">
                          {format(new Date(day.date), 'MMM dd')}
                        </div>
                      ))}
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="grid md:grid-cols-2 gap-6"
            >
              <Card className="bg-white/80 backdrop-blur-sm border-0">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <BarChart3Icon className="w-5 h-5 text-green-500" />
                    Revenue Trends
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {analyticsData?.trends.weekly_revenue.map((week, index) => (
                      <div key={week.week} className="flex items-center justify-between">
                        <span className="font-medium text-gray-900">{week.week}</span>
                        <div className="flex items-center gap-2">
                          <div className="w-32 bg-gray-200 rounded-full h-2">
                            <div
                              className="bg-green-500 h-2 rounded-full"
                              style={{
                                width: `${(week.amount / Math.max(...analyticsData.trends.weekly_revenue.map(w => w.amount))) * 100}%`
                              }}
                            />
                          </div>
                          <span className="text-sm font-medium">{formatCurrency(week.amount)}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-white/80 backdrop-blur-sm border-0">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <PieChart className="w-5 h-5 text-purple-500" />
                    Patient Growth
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {analyticsData?.trends.monthly_patients.map((month, index) => (
                      <div key={month.month} className="flex items-center justify-between">
                        <span className="font-medium text-gray-900">{month.month}</span>
                        <div className="flex items-center gap-2">
                          <div className="w-32 bg-gray-200 rounded-full h-2">
                            <div
                              className="bg-purple-500 h-2 rounded-full"
                              style={{
                                width: `${(month.count / Math.max(...analyticsData.trends.monthly_patients.map(m => m.count))) * 100}%`
                              }}
                            />
                          </div>
                          <span className="text-sm font-medium">{month.count} patients</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </TabsContent>

          {/* Performance Tab */}
          <TabsContent value="performance" className="space-y-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <Card className="bg-white/80 backdrop-blur-sm border-0">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <TargetIcon className="w-5 h-5 text-blue-500" />
                    Doctor Performance
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {analyticsData?.performance.doctor_performance.map((doctor, index) => (
                      <div key={doctor.doctor} className="p-4 border border-gray-200 rounded-lg">
                        <div className="flex items-center justify-between mb-3">
                          <div className="flex items-center gap-3">
                            <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                              <span className="text-sm font-medium text-blue-600">{index + 1}</span>
                            </div>
                            <div>
                              <h4 className="font-medium text-gray-900">{doctor.doctor}</h4>
                              <p className="text-sm text-gray-600">{doctor.appointments} appointments</p>
                            </div>
                          </div>
                          <div className="text-right">
                            <p className="font-medium text-gray-900">{formatCurrency(doctor.revenue)}</p>
                            <p className="text-sm text-gray-600">{doctor.satisfaction}/5.0 satisfaction</p>
                          </div>
                        </div>
                        <div className="flex gap-4 text-sm">
                          <div className="flex-1">
                            <div className="flex justify-between mb-1">
                              <span className="text-gray-600">Satisfaction</span>
                              <span className="font-medium">{doctor.satisfaction}/5.0</span>
                            </div>
                            <div className="w-full bg-gray-200 rounded-full h-2">
                              <div
                                className="bg-green-500 h-2 rounded-full"
                                style={{ width: `${(doctor.satisfaction / 5) * 100}%` }}
                              />
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="grid md:grid-cols-2 gap-6"
            >
              <Card className="bg-white/80 backdrop-blur-sm border-0">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <ClockIcon className="w-5 h-5 text-orange-500" />
                    Peak Hours Analysis
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="h-48 flex items-end justify-between gap-1">
                    {analyticsData?.performance.peak_hours.map((hour) => (
                      <div
                        key={hour.hour}
                        className="flex-1 bg-orange-500 rounded-t"
                        style={{
                          height: `${(hour.appointments / Math.max(...analyticsData.performance.peak_hours.map(h => h.appointments))) * 100}%`,
                          minHeight: '4px'
                        }}
                        title={`${hour.hour}:00 - ${hour.appointments} appointments`}
                      />
                    ))}
                  </div>
                  <div className="mt-2 text-xs text-gray-600 text-center">
                    Hour of Day (0-23)
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-white/80 backdrop-blur-sm border-0">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <ActivityIcon className="w-5 h-5 text-red-500" />
                    Wait Times by Department
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {analyticsData?.performance.wait_times.map((dept) => (
                      <div key={dept.department} className="flex items-center justify-between">
                        <span className="font-medium text-gray-900">{dept.department}</span>
                        <div className="flex items-center gap-2">
                          <div className="w-32 bg-gray-200 rounded-full h-2">
                            <div
                              className={`h-2 rounded-full ${
                                dept.avg_wait > 20 ? 'bg-red-500' : dept.avg_wait > 15 ? 'bg-yellow-500' : 'bg-green-500'
                              }`}
                              style={{ width: `${(dept.avg_wait / 30) * 100}%` }}
                            />
                          </div>
                          <span className="text-sm font-medium">{dept.avg_wait} min</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </TabsContent>

          {/* Insights Tab */}
          <TabsContent value="insights" className="space-y-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <Card className="bg-white/80 backdrop-blur-sm border-0">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <AlertTriangleIcon className="w-5 h-5 text-red-500" />
                    Top Medical Conditions
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {analyticsData?.insights.top_conditions.map((condition, index) => (
                      <div key={condition.condition} className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 bg-red-100 rounded-full flex items-center justify-center">
                            <span className="text-sm font-medium text-red-600">{index + 1}</span>
                          </div>
                          <span className="font-medium text-gray-900">{condition.condition}</span>
                          {getTrendIcon(condition.trend)}
                        </div>
                        <Badge variant="outline">{condition.count} patients</Badge>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="grid md:grid-cols-2 gap-6"
            >
              <Card className="bg-white/80 backdrop-blur-sm border-0">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <UsersIcon className="w-5 h-5 text-blue-500" />
                    Patient Demographics
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {analyticsData?.insights.patient_demographics.map((demo) => (
                      <div key={demo.age_group} className="flex items-center justify-between">
                        <span className="font-medium text-gray-900">{demo.age_group}</span>
                        <div className="flex items-center gap-2">
                          <div className="w-32 bg-gray-200 rounded-full h-2">
                            <div
                              className="bg-blue-500 h-2 rounded-full"
                              style={{ width: `${demo.percentage}%` }}
                            />
                          </div>
                          <span className="text-sm font-medium">{demo.count} ({demo.percentage}%)</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-white/80 backdrop-blur-sm border-0">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <ShieldIcon className="w-5 h-5 text-green-500" />
                    Risk Factors
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {analyticsData?.insights.risk_factors.map((factor) => (
                      <div key={factor.factor} className="flex items-center justify-between">
                        <span className="font-medium text-gray-900">{factor.factor}</span>
                        <div className="flex items-center gap-2">
                          <Badge className={getSeverityColor(factor.severity)}>
                            {factor.severity}
                          </Badge>
                          <span className="text-sm font-medium">{factor.patients} patients</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              <Card className="bg-white/80 backdrop-blur-sm border-0">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <DollarSignIcon className="w-5 h-5 text-purple-500" />
                    Insurance Distribution
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid md:grid-cols-2 gap-6">
                    {analyticsData?.insights.insurance_distribution.map((insurance) => (
                      <div key={insurance.insurance} className="flex items-center justify-between p-3 border border-gray-200 rounded-lg">
                        <span className="font-medium text-gray-900">{insurance.insurance}</span>
                        <div className="flex items-center gap-2">
                          <div className="w-24 bg-gray-200 rounded-full h-2">
                            <div
                              className="bg-purple-500 h-2 rounded-full"
                              style={{ width: `${insurance.percentage}%` }}
                            />
                          </div>
                          <span className="text-sm font-medium">{insurance.count} ({insurance.percentage}%)</span>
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