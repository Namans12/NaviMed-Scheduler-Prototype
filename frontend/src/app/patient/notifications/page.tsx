"use client"

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { motion } from 'framer-motion'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Switch } from '@/components/ui/switch'
import { 
  ArrowLeft,
  Bell,
  Calendar,
  Heart,
  Pill,
  AlertTriangle,
  Info,
  Check,
  X,
  Clock,
  Star,
  Filter,
  Search,
  Settings,
  Trash2,
  Archive,
  MarkAllRead,
  Bell as BellIcon,
  Calendar as CalendarIcon,
  Heart as HeartIcon,
  Pill as PillIcon,
  AlertTriangle as AlertTriangleIcon,
  Info as InfoIcon,
  Check as CheckIcon,
  X as XIcon,
  Clock as ClockIcon,
  Star as StarIcon,
  Filter as FilterIcon,
  Search as SearchIcon,
  Settings as SettingsIcon,
  Trash2 as Trash2Icon,
  Archive as ArchiveIcon,
  MarkAllRead as MarkAllReadIcon
} from 'lucide-react'
import { format, formatDistanceToNow } from 'date-fns'
import { toast } from 'react-hot-toast'

interface Notification {
  id: string
  type: 'appointment' | 'medication' | 'health_tip' | 'emergency' | 'system' | 'reminder'
  title: string
  message: string
  timestamp: Date
  read: boolean
  priority: 'low' | 'medium' | 'high' | 'urgent'
  action_required?: boolean
  action_url?: string
  category: string
}

interface NotificationSettings {
  email: boolean
  push: boolean
  sms: boolean
  appointment_reminders: boolean
  medication_reminders: boolean
  health_tips: boolean
  emergency_alerts: boolean
  system_updates: boolean
  marketing: boolean
}

export default function PatientNotificationsPage() {
  const router = useRouter()
  const [user, setUser] = useState<any>(null)
  const [notifications, setNotifications] = useState<Notification[]>([])
  const [filteredNotifications, setFilteredNotifications] = useState<Notification[]>([])
  const [settings, setSettings] = useState<NotificationSettings | null>(null)
  const [loading, setLoading] = useState(true)
  const [activeTab, setActiveTab] = useState('all')
  const [searchTerm, setSearchTerm] = useState('')
  const [filterPriority, setFilterPriority] = useState('all')
  const [showSettings, setShowSettings] = useState(false)

  // Mock data - in real app, this would come from API
  const mockNotifications: Notification[] = [
    {
      id: '1',
      type: 'appointment',
      title: 'Appointment Reminder',
      message: 'Your appointment with Dr. Sarah Smith is scheduled for tomorrow at 2:00 PM.',
      timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000), // 2 hours ago
      read: false,
      priority: 'high',
      action_required: true,
      action_url: '/patient/appointments',
      category: 'Appointments'
    },
    {
      id: '2',
      type: 'medication',
      title: 'Medication Reminder',
      message: 'Time to take your Metformin. Please take 1 tablet with food.',
      timestamp: new Date(Date.now() - 30 * 60 * 1000), // 30 minutes ago
      read: false,
      priority: 'medium',
      action_required: true,
      action_url: '/patient/medications',
      category: 'Medications'
    },
    {
      id: '3',
      type: 'health_tip',
      title: 'Daily Health Tip',
      message: 'Did you know? Walking 10,000 steps daily can significantly improve your cardiovascular health.',
      timestamp: new Date(Date.now() - 4 * 60 * 60 * 1000), // 4 hours ago
      read: true,
      priority: 'low',
      category: 'Health Tips'
    },
    {
      id: '4',
      type: 'system',
      title: 'Profile Update Required',
      message: 'Please update your emergency contact information for better care coordination.',
      timestamp: new Date(Date.now() - 24 * 60 * 60 * 1000), // 1 day ago
      read: false,
      priority: 'medium',
      action_required: true,
      action_url: '/patient/profile',
      category: 'System'
    },
    {
      id: '5',
      type: 'emergency',
      title: 'Emergency Alert',
      message: 'Severe weather alert: Please reschedule non-urgent appointments for tomorrow.',
      timestamp: new Date(Date.now() - 6 * 60 * 60 * 1000), // 6 hours ago
      read: false,
      priority: 'urgent',
      category: 'Emergency'
    },
    {
      id: '6',
      type: 'reminder',
      title: 'Annual Checkup Due',
      message: 'Your annual health checkup is due. Schedule your appointment today.',
      timestamp: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000), // 2 days ago
      read: true,
      priority: 'medium',
      action_required: true,
      action_url: '/patient/book-appointment',
      category: 'Reminders'
    }
  ]

  const mockSettings: NotificationSettings = {
    email: true,
    push: true,
    sms: false,
    appointment_reminders: true,
    medication_reminders: true,
    health_tips: true,
    emergency_alerts: true,
    system_updates: false,
    marketing: false
  }

  useEffect(() => {
    const userData = localStorage.getItem('user')
    if (userData) {
      const parsedUser = JSON.parse(userData)
      if (parsedUser.role !== 'patient') {
        router.push('/auth/role-selection')
        return
      }
      setUser(parsedUser)
    }
    
    // Simulate API call
    setTimeout(() => {
      setNotifications(mockNotifications)
      setFilteredNotifications(mockNotifications)
      setSettings(mockSettings)
      setLoading(false)
    }, 1000)
  }, [router])

  useEffect(() => {
    let filtered = notifications

    // Filter by tab
    if (activeTab !== 'all') {
      filtered = filtered.filter(notification => {
        switch (activeTab) {
          case 'unread':
            return !notification.read
          case 'appointments':
            return notification.type === 'appointment'
          case 'medications':
            return notification.type === 'medication'
          case 'health_tips':
            return notification.type === 'health_tip'
          case 'emergency':
            return notification.type === 'emergency'
          case 'system':
            return notification.type === 'system'
          default:
            return true
        }
      })
    }

    // Filter by search term
    if (searchTerm) {
      filtered = filtered.filter(notification =>
        notification.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        notification.message.toLowerCase().includes(searchTerm.toLowerCase())
      )
    }

    // Filter by priority
    if (filterPriority !== 'all') {
      filtered = filtered.filter(notification => notification.priority === filterPriority)
    }

    setFilteredNotifications(filtered)
  }, [notifications, activeTab, searchTerm, filterPriority])

  const markAsRead = (notificationId: string) => {
    setNotifications(prev =>
      prev.map(notification =>
        notification.id === notificationId
          ? { ...notification, read: true }
          : notification
      )
    )
    toast.success('Notification marked as read')
  }

  const markAllAsRead = () => {
    setNotifications(prev =>
      prev.map(notification => ({ ...notification, read: true }))
    )
    toast.success('All notifications marked as read')
  }

  const deleteNotification = (notificationId: string) => {
    setNotifications(prev => prev.filter(notification => notification.id !== notificationId))
    toast.success('Notification deleted')
  }

  const archiveNotification = (notificationId: string) => {
    // In a real app, this would move to archived notifications
    setNotifications(prev => prev.filter(notification => notification.id !== notificationId))
    toast.success('Notification archived')
  }

  const handleNotificationClick = (notification: Notification) => {
    if (!notification.read) {
      markAsRead(notification.id)
    }
    
    if (notification.action_url) {
      router.push(notification.action_url)
    }
  }

  const handleSettingToggle = (key: keyof NotificationSettings) => {
    if (!settings) return
    setSettings(prev => ({
      ...prev!,
      [key]: !prev![key]
    }))
    toast.success('Notification settings updated')
  }

  const getNotificationIcon = (type: string) => {
    switch (type) {
      case 'appointment':
        return <CalendarIcon className="w-5 h-5 text-blue-500" />
      case 'medication':
        return <PillIcon className="w-5 h-5 text-purple-500" />
      case 'health_tip':
        return <HeartIcon className="w-5 h-5 text-green-500" />
      case 'emergency':
        return <AlertTriangleIcon className="w-5 h-5 text-red-500" />
      case 'system':
        return <InfoIcon className="w-5 h-5 text-gray-500" />
      case 'reminder':
        return <ClockIcon className="w-5 h-5 text-orange-500" />
      default:
        return <BellIcon className="w-5 h-5 text-gray-500" />
    }
  }

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'urgent':
        return 'bg-red-100 text-red-800'
      case 'high':
        return 'bg-orange-100 text-orange-800'
      case 'medium':
        return 'bg-yellow-100 text-yellow-800'
      case 'low':
        return 'bg-green-100 text-green-800'
      default:
        return 'bg-gray-100 text-gray-800'
    }
  }

  const getUnreadCount = () => notifications.filter(n => !n.read).length

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 flex items-center justify-center">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-blue-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-blue-700 text-lg font-medium">Loading notifications...</p>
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
                <h1 className="text-2xl font-bold text-gray-900">Notifications</h1>
                <p className="text-gray-600">Stay updated with your healthcare information</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              {getUnreadCount() > 0 && (
                <Button variant="outline" onClick={markAllAsRead}>
                  <MarkAllReadIcon className="w-4 h-4 mr-2" />
                  Mark All Read
                </Button>
              )}
              <Button variant="outline" onClick={() => setShowSettings(!showSettings)}>
                <SettingsIcon className="w-4 h-4 mr-2" />
                Settings
              </Button>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-6 py-8">
        <div className="grid lg:grid-cols-4 gap-6">
          {/* Main Content */}
          <div className="lg:col-span-3">
            <Card className="bg-white/80 backdrop-blur-sm border-0">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle className="flex items-center gap-2">
                      <BellIcon className="w-5 h-5 text-blue-500" />
                      Notifications
                      {getUnreadCount() > 0 && (
                        <Badge variant="destructive">{getUnreadCount()}</Badge>
                      )}
                    </CardTitle>
                    <CardDescription>
                      {filteredNotifications.length} notification{filteredNotifications.length !== 1 ? 's' : ''}
                    </CardDescription>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="relative">
                      <SearchIcon className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                      <input
                        type="text"
                        placeholder="Search notifications..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      />
                    </div>
                    <select
                      value={filterPriority}
                      onChange={(e) => setFilterPriority(e.target.value)}
                      className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      <option value="all">All Priorities</option>
                      <option value="urgent">Urgent</option>
                      <option value="high">High</option>
                      <option value="medium">Medium</option>
                      <option value="low">Low</option>
                    </select>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-4">
                  <TabsList className="grid w-full grid-cols-7">
                    <TabsTrigger value="all">All</TabsTrigger>
                    <TabsTrigger value="unread">Unread</TabsTrigger>
                    <TabsTrigger value="appointments">Appointments</TabsTrigger>
                    <TabsTrigger value="medications">Medications</TabsTrigger>
                    <TabsTrigger value="health_tips">Health Tips</TabsTrigger>
                    <TabsTrigger value="emergency">Emergency</TabsTrigger>
                    <TabsTrigger value="system">System</TabsTrigger>
                  </TabsList>

                  <TabsContent value={activeTab} className="space-y-4">
                    {filteredNotifications.length === 0 ? (
                      <div className="text-center py-12">
                        <BellIcon className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                        <h3 className="text-lg font-medium text-gray-900 mb-2">No notifications</h3>
                        <p className="text-gray-500">You're all caught up!</p>
                      </div>
                    ) : (
                      filteredNotifications.map((notification) => (
                        <motion.div
                          key={notification.id}
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          className={`p-4 border rounded-lg cursor-pointer transition-all hover:shadow-md ${
                            notification.read 
                              ? 'bg-gray-50 border-gray-200' 
                              : 'bg-white border-blue-200 shadow-sm'
                          }`}
                          onClick={() => handleNotificationClick(notification)}
                        >
                          <div className="flex items-start gap-4">
                            <div className="flex-shrink-0">
                              {getNotificationIcon(notification.type)}
                            </div>
                            <div className="flex-1 min-w-0">
                              <div className="flex items-start justify-between">
                                <div className="flex-1">
                                  <div className="flex items-center gap-2 mb-1">
                                    <h4 className={`font-medium ${notification.read ? 'text-gray-700' : 'text-gray-900'}`}>
                                      {notification.title}
                                    </h4>
                                    {!notification.read && (
                                      <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                                    )}
                                    <Badge className={getPriorityColor(notification.priority)}>
                                      {notification.priority}
                                    </Badge>
                                    {notification.action_required && (
                                      <Badge variant="outline" className="text-orange-600 border-orange-200">
                                        Action Required
                                      </Badge>
                                    )}
                                  </div>
                                  <p className={`text-sm ${notification.read ? 'text-gray-600' : 'text-gray-700'}`}>
                                    {notification.message}
                                  </p>
                                  <div className="flex items-center gap-4 mt-2">
                                    <span className="text-xs text-gray-500">
                                      {formatDistanceToNow(notification.timestamp, { addSuffix: true })}
                                    </span>
                                    <span className="text-xs text-gray-500">
                                      {format(notification.timestamp, 'MMM dd, yyyy HH:mm')}
                                    </span>
                                  </div>
                                </div>
                                <div className="flex items-center gap-1">
                                  {!notification.read && (
                                    <Button
                                      size="sm"
                                      variant="ghost"
                                      onClick={(e) => {
                                        e.stopPropagation()
                                        markAsRead(notification.id)
                                      }}
                                    >
                                      <CheckIcon className="w-4 h-4" />
                                    </Button>
                                  )}
                                  <Button
                                    size="sm"
                                    variant="ghost"
                                    onClick={(e) => {
                                      e.stopPropagation()
                                      archiveNotification(notification.id)
                                    }}
                                  >
                                    <ArchiveIcon className="w-4 h-4" />
                                  </Button>
                                  <Button
                                    size="sm"
                                    variant="ghost"
                                    onClick={(e) => {
                                      e.stopPropagation()
                                      deleteNotification(notification.id)
                                    }}
                                  >
                                    <Trash2Icon className="w-4 h-4" />
                                  </Button>
                                </div>
                              </div>
                            </div>
                          </div>
                        </motion.div>
                      ))
                    )}
                  </TabsContent>
                </Tabs>
              </CardContent>
            </Card>
          </div>

          {/* Settings Sidebar */}
          <div className="lg:col-span-1">
            <Card className="bg-white/80 backdrop-blur-sm border-0">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <SettingsIcon className="w-5 h-5 text-gray-500" />
                  Quick Stats
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="text-center p-3 bg-blue-50 rounded-lg">
                    <div className="text-2xl font-bold text-blue-600">{getUnreadCount()}</div>
                    <div className="text-xs text-blue-600">Unread</div>
                  </div>
                  <div className="text-center p-3 bg-green-50 rounded-lg">
                    <div className="text-2xl font-bold text-green-600">{notifications.length}</div>
                    <div className="text-xs text-green-600">Total</div>
                  </div>
                </div>

                <div className="space-y-3">
                  <div className="flex items-center justify-between text-sm">
                    <span>Appointments</span>
                    <Badge variant="outline">
                      {notifications.filter(n => n.type === 'appointment').length}
                    </Badge>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span>Medications</span>
                    <Badge variant="outline">
                      {notifications.filter(n => n.type === 'medication').length}
                    </Badge>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span>Health Tips</span>
                    <Badge variant="outline">
                      {notifications.filter(n => n.type === 'health_tip').length}
                    </Badge>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span>Emergency</span>
                    <Badge variant="outline">
                      {notifications.filter(n => n.type === 'emergency').length}
                    </Badge>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Notification Settings */}
            {showSettings && settings && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="mt-6"
              >
                <Card className="bg-white/80 backdrop-blur-sm border-0">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <SettingsIcon className="w-5 h-5 text-gray-500" />
                      Notification Settings
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <div>
                          <label className="text-sm font-medium text-gray-700">Email Notifications</label>
                          <p className="text-xs text-gray-500">Receive notifications via email</p>
                        </div>
                        <Switch
                          checked={settings.email}
                          onCheckedChange={() => handleSettingToggle('email')}
                        />
                      </div>
                      <div className="flex items-center justify-between">
                        <div>
                          <label className="text-sm font-medium text-gray-700">Push Notifications</label>
                          <p className="text-xs text-gray-500">Receive browser push notifications</p>
                        </div>
                        <Switch
                          checked={settings.push}
                          onCheckedChange={() => handleSettingToggle('push')}
                        />
                      </div>
                      <div className="flex items-center justify-between">
                        <div>
                          <label className="text-sm font-medium text-gray-700">SMS Notifications</label>
                          <p className="text-xs text-gray-500">Receive notifications via SMS</p>
                        </div>
                        <Switch
                          checked={settings.sms}
                          onCheckedChange={() => handleSettingToggle('sms')}
                        />
                      </div>
                    </div>

                    <div className="border-t pt-4">
                      <h4 className="font-medium text-gray-900 mb-3">Notification Types</h4>
                      <div className="space-y-3">
                        <div className="flex items-center justify-between">
                          <div>
                            <label className="text-sm font-medium text-gray-700">Appointment Reminders</label>
                          </div>
                          <Switch
                            checked={settings.appointment_reminders}
                            onCheckedChange={() => handleSettingToggle('appointment_reminders')}
                          />
                        </div>
                        <div className="flex items-center justify-between">
                          <div>
                            <label className="text-sm font-medium text-gray-700">Medication Reminders</label>
                          </div>
                          <Switch
                            checked={settings.medication_reminders}
                            onCheckedChange={() => handleSettingToggle('medication_reminders')}
                          />
                        </div>
                        <div className="flex items-center justify-between">
                          <div>
                            <label className="text-sm font-medium text-gray-700">Health Tips</label>
                          </div>
                          <Switch
                            checked={settings.health_tips}
                            onCheckedChange={() => handleSettingToggle('health_tips')}
                          />
                        </div>
                        <div className="flex items-center justify-between">
                          <div>
                            <label className="text-sm font-medium text-gray-700">Emergency Alerts</label>
                          </div>
                          <Switch
                            checked={settings.emergency_alerts}
                            onCheckedChange={() => handleSettingToggle('emergency_alerts')}
                          />
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
} 