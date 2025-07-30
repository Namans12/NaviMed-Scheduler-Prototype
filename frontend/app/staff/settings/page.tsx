"use client"

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { motion } from 'framer-motion'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Switch } from '@/components/ui/switch'
import { 
  ArrowLeft,
  Settings,
  User,
  Shield,
  Bell,
  Palette,
  Database,
  Globe,
  Key,
  Eye,
  EyeOff,
  Save,
  RefreshCw,
  Download,
  Upload,
  Trash2,
  Plus,
  Edit,
  Check,
  X,
  AlertTriangle,
  Info,
  Settings as SettingsIcon,
  User as UserIcon,
  Shield as ShieldIcon,
  Bell as BellIcon,
  Palette as PaletteIcon,
  Database as DatabaseIcon,
  Globe as GlobeIcon,
  Key as KeyIcon,
  Eye as EyeIcon,
  EyeOff as EyeOffIcon,
  Save as SaveIcon,
  RefreshCw as RefreshCwIcon,
  Download as DownloadIcon,
  Upload as UploadIcon,
  Trash2 as Trash2Icon,
  Plus as PlusIcon,
  Edit as EditIcon,
  Check as CheckIcon,
  X as XIcon,
  AlertTriangle as AlertTriangleIcon,
  Info as InfoIcon
} from 'lucide-react'
import { toast } from 'react-hot-toast'

interface UserSettings {
  profile: {
    name: string
    email: string
    role: string
    department: string
    phone: string
    avatar?: string
  }
  preferences: {
    theme: 'light' | 'dark' | 'auto'
    language: string
    timezone: string
    notifications: {
      email: boolean
      push: boolean
      sms: boolean
      appointment_reminders: boolean
      emergency_alerts: boolean
      system_updates: boolean
    }
    dashboard: {
      default_view: string
      auto_refresh: boolean
      refresh_interval: number
    }
  }
  security: {
    two_factor_enabled: boolean
    session_timeout: number
    password_expiry_days: number
    login_attempts_limit: number
    ip_whitelist: string[]
  }
  system: {
    maintenance_mode: boolean
    backup_frequency: string
    log_retention_days: number
    api_rate_limit: number
    max_file_size: number
  }
}

export default function StaffSettingsPage() {
  const router = useRouter()
  const [user, setUser] = useState<any>(null)
  const [settings, setSettings] = useState<UserSettings | null>(null)
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [activeTab, setActiveTab] = useState('profile')
  const [showPassword, setShowPassword] = useState(false)
  const [editingField, setEditingField] = useState<string | null>(null)
  const [editValue, setEditValue] = useState('')

  // Mock data - in real app, this would come from API
  const mockSettings: UserSettings = {
    profile: {
      name: 'Dr. Sarah Smith',
      email: 'sarah.smith@navimed.com',
      role: 'Doctor',
      department: 'Cardiology',
      phone: '+1 (555) 123-4567',
      avatar: '/api/avatar/1'
    },
    preferences: {
      theme: 'light',
      language: 'English',
      timezone: 'America/New_York',
      notifications: {
        email: true,
        push: true,
        sms: false,
        appointment_reminders: true,
        emergency_alerts: true,
        system_updates: false
      },
      dashboard: {
        default_view: 'overview',
        auto_refresh: true,
        refresh_interval: 30
      }
    },
    security: {
      two_factor_enabled: true,
      session_timeout: 30,
      password_expiry_days: 90,
      login_attempts_limit: 5,
      ip_whitelist: ['192.168.1.100', '10.0.0.50']
    },
    system: {
      maintenance_mode: false,
      backup_frequency: 'daily',
      log_retention_days: 30,
      api_rate_limit: 1000,
      max_file_size: 10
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
      setSettings(mockSettings)
      setLoading(false)
    }, 1000)
  }, [router])

  const handleSaveSettings = async () => {
    setSaving(true)
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 2000))
      toast.success('Settings saved successfully!')
    } catch (error) {
      toast.error('Failed to save settings')
    } finally {
      setSaving(false)
    }
  }

  const handleExportSettings = () => {
    const dataStr = JSON.stringify(settings, null, 2)
    const dataBlob = new Blob([dataStr], { type: 'application/json' })
    const url = URL.createObjectURL(dataBlob)
    const link = document.createElement('a')
    link.href = url
    link.download = 'navimed-settings.json'
    link.click()
    URL.revokeObjectURL(url)
    toast.success('Settings exported successfully!')
  }

  const handleResetSettings = () => {
    if (confirm('Are you sure you want to reset all settings to default? This action cannot be undone.')) {
      setSettings(mockSettings)
      toast.success('Settings reset to default!')
    }
  }

  const handleNotificationToggle = (key: keyof UserSettings['preferences']['notifications']) => {
    if (!settings) return
    setSettings(prev => ({
      ...prev!,
      preferences: {
        ...prev!.preferences,
        notifications: {
          ...prev!.preferences.notifications,
          [key]: !prev!.preferences.notifications[key]
        }
      }
    }))
  }

  const handleSecurityToggle = (key: keyof UserSettings['security']) => {
    if (!settings) return
    setSettings(prev => ({
      ...prev!,
      security: {
        ...prev!.security,
        [key]: !prev!.security[key]
      }
    }))
  }

  const handleSystemToggle = (key: keyof UserSettings['system']) => {
    if (!settings) return
    setSettings(prev => ({
      ...prev!,
      system: {
        ...prev!.system,
        [key]: !prev!.system[key]
      }
    }))
  }

  const startEditing = (field: string, value: string) => {
    setEditingField(field)
    setEditValue(value)
  }

  const saveEdit = () => {
    if (!settings || !editingField) return
    
    setSettings(prev => ({
      ...prev!,
      profile: {
        ...prev!.profile,
        [editingField]: editValue
      }
    }))
    setEditingField(null)
    setEditValue('')
    toast.success('Profile updated successfully!')
  }

  const cancelEdit = () => {
    setEditingField(null)
    setEditValue('')
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 flex items-center justify-center">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-blue-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-blue-700 text-lg font-medium">Loading settings...</p>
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
                <h1 className="text-2xl font-bold text-gray-900">Settings</h1>
                <p className="text-gray-600">Manage your account and system preferences</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Button variant="outline" onClick={handleExportSettings}>
                <DownloadIcon className="w-4 h-4 mr-2" />
                Export
              </Button>
              <Button variant="outline" onClick={handleResetSettings}>
                <RefreshCwIcon className="w-4 h-4 mr-2" />
                Reset
              </Button>
              <Button onClick={handleSaveSettings} disabled={saving}>
                <SaveIcon className="w-4 h-4 mr-2" />
                {saving ? 'Saving...' : 'Save Changes'}
              </Button>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-6 py-8">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="profile">Profile</TabsTrigger>
            <TabsTrigger value="preferences">Preferences</TabsTrigger>
            <TabsTrigger value="security">Security</TabsTrigger>
            <TabsTrigger value="system">System</TabsTrigger>
          </TabsList>

          {/* Profile Tab */}
          <TabsContent value="profile" className="space-y-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <Card className="bg-white/80 backdrop-blur-sm border-0">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <UserIcon className="w-5 h-5 text-blue-500" />
                    Profile Information
                  </CardTitle>
                  <CardDescription>Update your personal information and contact details</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-4">
                      <div>
                        <label className="text-sm font-medium text-gray-700 mb-2 block">Full Name</label>
                        {editingField === 'name' ? (
                          <div className="flex gap-2">
                            <Input
                              value={editValue}
                              onChange={(e) => setEditValue(e.target.value)}
                              className="flex-1"
                            />
                            <Button size="sm" onClick={saveEdit}>
                              <CheckIcon className="w-4 h-4" />
                            </Button>
                            <Button size="sm" variant="outline" onClick={cancelEdit}>
                              <XIcon className="w-4 h-4" />
                            </Button>
                          </div>
                        ) : (
                          <div className="flex items-center justify-between p-3 border border-gray-200 rounded-lg">
                            <span>{settings?.profile.name}</span>
                            <Button size="sm" variant="ghost" onClick={() => startEditing('name', settings?.profile.name || '')}>
                              <EditIcon className="w-4 h-4" />
                            </Button>
                          </div>
                        )}
                      </div>

                      <div>
                        <label className="text-sm font-medium text-gray-700 mb-2 block">Email Address</label>
                        {editingField === 'email' ? (
                          <div className="flex gap-2">
                            <Input
                              type="email"
                              value={editValue}
                              onChange={(e) => setEditValue(e.target.value)}
                              className="flex-1"
                            />
                            <Button size="sm" onClick={saveEdit}>
                              <CheckIcon className="w-4 h-4" />
                            </Button>
                            <Button size="sm" variant="outline" onClick={cancelEdit}>
                              <XIcon className="w-4 h-4" />
                            </Button>
                          </div>
                        ) : (
                          <div className="flex items-center justify-between p-3 border border-gray-200 rounded-lg">
                            <span>{settings?.profile.email}</span>
                            <Button size="sm" variant="ghost" onClick={() => startEditing('email', settings?.profile.email || '')}>
                              <EditIcon className="w-4 h-4" />
                            </Button>
                          </div>
                        )}
                      </div>

                      <div>
                        <label className="text-sm font-medium text-gray-700 mb-2 block">Phone Number</label>
                        {editingField === 'phone' ? (
                          <div className="flex gap-2">
                            <Input
                              value={editValue}
                              onChange={(e) => setEditValue(e.target.value)}
                              className="flex-1"
                            />
                            <Button size="sm" onClick={saveEdit}>
                              <CheckIcon className="w-4 h-4" />
                            </Button>
                            <Button size="sm" variant="outline" onClick={cancelEdit}>
                              <XIcon className="w-4 h-4" />
                            </Button>
                          </div>
                        ) : (
                          <div className="flex items-center justify-between p-3 border border-gray-200 rounded-lg">
                            <span>{settings?.profile.phone}</span>
                            <Button size="sm" variant="ghost" onClick={() => startEditing('phone', settings?.profile.phone || '')}>
                              <EditIcon className="w-4 h-4" />
                            </Button>
                          </div>
                        )}
                      </div>
                    </div>

                    <div className="space-y-4">
                      <div>
                        <label className="text-sm font-medium text-gray-700 mb-2 block">Role</label>
                        <div className="p-3 border border-gray-200 rounded-lg bg-gray-50">
                          <Badge variant="secondary">{settings?.profile.role}</Badge>
                        </div>
                      </div>

                      <div>
                        <label className="text-sm font-medium text-gray-700 mb-2 block">Department</label>
                        <div className="p-3 border border-gray-200 rounded-lg bg-gray-50">
                          <Badge variant="outline">{settings?.profile.department}</Badge>
                        </div>
                      </div>

                      <div>
                        <label className="text-sm font-medium text-gray-700 mb-2 block">Password</label>
                        <div className="flex gap-2">
                          <Input
                            type={showPassword ? 'text' : 'password'}
                            value="••••••••"
                            disabled
                            className="flex-1"
                          />
                          <Button
                            variant="outline"
                            onClick={() => setShowPassword(!showPassword)}
                          >
                            {showPassword ? <EyeOffIcon className="w-4 h-4" /> : <EyeIcon className="w-4 h-4" />}
                          </Button>
                          <Button variant="outline">
                            Change
                          </Button>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </TabsContent>

          {/* Preferences Tab */}
          <TabsContent value="preferences" className="space-y-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <Card className="bg-white/80 backdrop-blur-sm border-0">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <PaletteIcon className="w-5 h-5 text-purple-500" />
                    User Preferences
                  </CardTitle>
                  <CardDescription>Customize your experience and interface settings</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  {/* Theme and Language */}
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <h4 className="font-medium text-gray-900 mb-4">Interface</h4>
                      <div className="space-y-4">
                        <div>
                          <label className="text-sm font-medium text-gray-700 mb-2 block">Theme</label>
                          <select className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                            <option value="light">Light</option>
                            <option value="dark">Dark</option>
                            <option value="auto">Auto</option>
                          </select>
                        </div>
                        <div>
                          <label className="text-sm font-medium text-gray-700 mb-2 block">Language</label>
                          <select className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                            <option value="en">English</option>
                            <option value="es">Spanish</option>
                            <option value="fr">French</option>
                            <option value="de">German</option>
                          </select>
                        </div>
                        <div>
                          <label className="text-sm font-medium text-gray-700 mb-2 block">Timezone</label>
                          <select className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                            <option value="America/New_York">Eastern Time</option>
                            <option value="America/Chicago">Central Time</option>
                            <option value="America/Denver">Mountain Time</option>
                            <option value="America/Los_Angeles">Pacific Time</option>
                          </select>
                        </div>
                      </div>
                    </div>

                    <div>
                      <h4 className="font-medium text-gray-900 mb-4">Dashboard</h4>
                      <div className="space-y-4">
                        <div>
                          <label className="text-sm font-medium text-gray-700 mb-2 block">Default View</label>
                          <select className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                            <option value="overview">Overview</option>
                            <option value="appointments">Appointments</option>
                            <option value="patients">Patients</option>
                            <option value="analytics">Analytics</option>
                          </select>
                        </div>
                        <div className="flex items-center justify-between">
                          <div>
                            <label className="text-sm font-medium text-gray-700">Auto Refresh</label>
                            <p className="text-xs text-gray-500">Automatically refresh dashboard data</p>
                          </div>
                          <Switch
                            checked={settings?.preferences.dashboard.auto_refresh}
                            onCheckedChange={() => handleSystemToggle('maintenance_mode')}
                          />
                        </div>
                        <div>
                          <label className="text-sm font-medium text-gray-700 mb-2 block">Refresh Interval (seconds)</label>
                          <Input
                            type="number"
                            value={settings?.preferences.dashboard.refresh_interval}
                            className="w-full"
                          />
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Notifications */}
                  <div>
                    <h4 className="font-medium text-gray-900 mb-4">Notifications</h4>
                    <div className="grid md:grid-cols-2 gap-4">
                      <div className="flex items-center justify-between p-3 border border-gray-200 rounded-lg">
                        <div>
                          <label className="text-sm font-medium text-gray-700">Email Notifications</label>
                          <p className="text-xs text-gray-500">Receive notifications via email</p>
                        </div>
                        <Switch
                          checked={settings?.preferences.notifications.email}
                          onCheckedChange={() => handleNotificationToggle('email')}
                        />
                      </div>
                      <div className="flex items-center justify-between p-3 border border-gray-200 rounded-lg">
                        <div>
                          <label className="text-sm font-medium text-gray-700">Push Notifications</label>
                          <p className="text-xs text-gray-500">Receive browser push notifications</p>
                        </div>
                        <Switch
                          checked={settings?.preferences.notifications.push}
                          onCheckedChange={() => handleNotificationToggle('push')}
                        />
                      </div>
                      <div className="flex items-center justify-between p-3 border border-gray-200 rounded-lg">
                        <div>
                          <label className="text-sm font-medium text-gray-700">SMS Notifications</label>
                          <p className="text-xs text-gray-500">Receive notifications via SMS</p>
                        </div>
                        <Switch
                          checked={settings?.preferences.notifications.sms}
                          onCheckedChange={() => handleNotificationToggle('sms')}
                        />
                      </div>
                      <div className="flex items-center justify-between p-3 border border-gray-200 rounded-lg">
                        <div>
                          <label className="text-sm font-medium text-gray-700">Appointment Reminders</label>
                          <p className="text-xs text-gray-500">Get reminded about upcoming appointments</p>
                        </div>
                        <Switch
                          checked={settings?.preferences.notifications.appointment_reminders}
                          onCheckedChange={() => handleNotificationToggle('appointment_reminders')}
                        />
                      </div>
                      <div className="flex items-center justify-between p-3 border border-gray-200 rounded-lg">
                        <div>
                          <label className="text-sm font-medium text-gray-700">Emergency Alerts</label>
                          <p className="text-xs text-gray-500">Receive emergency notifications</p>
                        </div>
                        <Switch
                          checked={settings?.preferences.notifications.emergency_alerts}
                          onCheckedChange={() => handleNotificationToggle('emergency_alerts')}
                        />
                      </div>
                      <div className="flex items-center justify-between p-3 border border-gray-200 rounded-lg">
                        <div>
                          <label className="text-sm font-medium text-gray-700">System Updates</label>
                          <p className="text-xs text-gray-500">Get notified about system updates</p>
                        </div>
                        <Switch
                          checked={settings?.preferences.notifications.system_updates}
                          onCheckedChange={() => handleNotificationToggle('system_updates')}
                        />
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </TabsContent>

          {/* Security Tab */}
          <TabsContent value="security" className="space-y-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <Card className="bg-white/80 backdrop-blur-sm border-0">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <ShieldIcon className="w-5 h-5 text-green-500" />
                    Security Settings
                  </CardTitle>
                  <CardDescription>Manage your account security and authentication</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-4">
                      <div className="flex items-center justify-between p-3 border border-gray-200 rounded-lg">
                        <div>
                          <label className="text-sm font-medium text-gray-700">Two-Factor Authentication</label>
                          <p className="text-xs text-gray-500">Add an extra layer of security</p>
                        </div>
                        <Switch
                          checked={settings?.security.two_factor_enabled}
                          onCheckedChange={() => handleSecurityToggle('two_factor_enabled')}
                        />
                      </div>

                      <div>
                        <label className="text-sm font-medium text-gray-700 mb-2 block">Session Timeout (minutes)</label>
                        <Input
                          type="number"
                          value={settings?.security.session_timeout}
                          className="w-full"
                        />
                      </div>

                      <div>
                        <label className="text-sm font-medium text-gray-700 mb-2 block">Password Expiry (days)</label>
                        <Input
                          type="number"
                          value={settings?.security.password_expiry_days}
                          className="w-full"
                        />
                      </div>

                      <div>
                        <label className="text-sm font-medium text-gray-700 mb-2 block">Login Attempts Limit</label>
                        <Input
                          type="number"
                          value={settings?.security.login_attempts_limit}
                          className="w-full"
                        />
                      </div>
                    </div>

                    <div>
                      <h4 className="font-medium text-gray-900 mb-4">IP Whitelist</h4>
                      <div className="space-y-3">
                        {settings?.security.ip_whitelist.map((ip, index) => (
                          <div key={index} className="flex items-center gap-2">
                            <Input value={ip} className="flex-1" />
                            <Button size="sm" variant="outline">
                              <EditIcon className="w-4 h-4" />
                            </Button>
                            <Button size="sm" variant="outline">
                              <Trash2Icon className="w-4 h-4" />
                            </Button>
                          </div>
                        ))}
                        <Button variant="outline" size="sm">
                          <PlusIcon className="w-4 h-4 mr-2" />
                          Add IP Address
                        </Button>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </TabsContent>

          {/* System Tab */}
          <TabsContent value="system" className="space-y-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <Card className="bg-white/80 backdrop-blur-sm border-0">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <DatabaseIcon className="w-5 h-5 text-orange-500" />
                    System Configuration
                  </CardTitle>
                  <CardDescription>Manage system settings and maintenance</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-4">
                      <div className="flex items-center justify-between p-3 border border-gray-200 rounded-lg">
                        <div>
                          <label className="text-sm font-medium text-gray-700">Maintenance Mode</label>
                          <p className="text-xs text-gray-500">Temporarily disable system access</p>
                        </div>
                        <Switch
                          checked={settings?.system.maintenance_mode}
                          onCheckedChange={() => handleSystemToggle('maintenance_mode')}
                        />
                      </div>

                      <div>
                        <label className="text-sm font-medium text-gray-700 mb-2 block">Backup Frequency</label>
                        <select className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                          <option value="hourly">Hourly</option>
                          <option value="daily">Daily</option>
                          <option value="weekly">Weekly</option>
                          <option value="monthly">Monthly</option>
                        </select>
                      </div>

                      <div>
                        <label className="text-sm font-medium text-gray-700 mb-2 block">Log Retention (days)</label>
                        <Input
                          type="number"
                          value={settings?.system.log_retention_days}
                          className="w-full"
                        />
                      </div>
                    </div>

                    <div className="space-y-4">
                      <div>
                        <label className="text-sm font-medium text-gray-700 mb-2 block">API Rate Limit (requests/min)</label>
                        <Input
                          type="number"
                          value={settings?.system.api_rate_limit}
                          className="w-full"
                        />
                      </div>

                      <div>
                        <label className="text-sm font-medium text-gray-700 mb-2 block">Max File Size (MB)</label>
                        <Input
                          type="number"
                          value={settings?.system.max_file_size}
                          className="w-full"
                        />
                      </div>

                      <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
                        <div className="flex items-start gap-2">
                          <InfoIcon className="w-5 h-5 text-blue-500 mt-0.5" />
                          <div>
                            <h4 className="font-medium text-blue-900">System Information</h4>
                            <p className="text-sm text-blue-700 mt-1">
                              These settings affect the entire system and should be configured carefully. 
                              Changes may require system restart.
                            </p>
                          </div>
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
    </div>
  )
} 