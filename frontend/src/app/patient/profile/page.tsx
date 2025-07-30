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
import { Switch } from '@/components/ui/switch'
import { 
  ArrowLeft,
  User,
  Shield,
  Bell,
  Palette,
  Heart,
  FileText,
  Edit,
  Save,
  X,
  Check,
  Eye,
  EyeOff,
  Camera,
  Download,
  Upload,
  Trash2,
  Plus,
  AlertTriangle,
  Info,
  User as UserIcon,
  Shield as ShieldIcon,
  Bell as BellIcon,
  Palette as PaletteIcon,
  Heart as HeartIcon,
  FileText as FileTextIcon,
  Edit as EditIcon,
  Save as SaveIcon,
  X as XIcon,
  Check as CheckIcon,
  Eye as EyeIcon,
  EyeOff as EyeOffIcon,
  Camera as CameraIcon,
  Download as DownloadIcon,
  Upload as UploadIcon,
  Trash2 as Trash2Icon,
  Plus as PlusIcon,
  AlertTriangle as AlertTriangleIcon,
  Info as InfoIcon,
  Calendar,
  Phone,
  Mail,
  MapPin,
  Activity,
  TrendingUp,
  Clock,
  Star
} from 'lucide-react'
import { toast } from 'react-hot-toast'

interface PatientProfile {
  personal: {
    name: string
    email: string
    phone: string
    date_of_birth: string
    gender: string
    address: string
    emergency_contact: string
    blood_type: string
    avatar?: string
  }
  medical: {
    conditions: string[]
    allergies: string[]
    medications: string[]
    surgeries: string[]
    family_history: string[]
    lifestyle: {
      smoking: boolean
      alcohol: boolean
      exercise_frequency: string
      diet_type: string
    }
  }
  preferences: {
    theme: 'light' | 'dark' | 'auto'
    language: string
    notifications: {
      email: boolean
      push: boolean
      sms: boolean
      appointment_reminders: boolean
      medication_reminders: boolean
      health_tips: boolean
      emergency_alerts: boolean
    }
    privacy: {
      share_data_research: boolean
      share_data_providers: boolean
      allow_emergency_access: boolean
    }
  }
  security: {
    two_factor_enabled: boolean
    session_timeout: number
    password_expiry_days: number
    login_attempts_limit: number
  }
}

export default function PatientProfilePage() {
  const router = useRouter()
  const [user, setUser] = useState<any>(null)
  const [profile, setProfile] = useState<PatientProfile | null>(null)
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [activeTab, setActiveTab] = useState('personal')
  const [showPassword, setShowPassword] = useState(false)
  const [editingField, setEditingField] = useState<string | null>(null)
  const [editValue, setEditValue] = useState('')
  const [editingArray, setEditingArray] = useState<{ field: string; index: number } | null>(null)

  // Mock data - in real app, this would come from API
  const mockProfile: PatientProfile = {
    personal: {
      name: 'Jane Doe',
      email: 'jane.doe@email.com',
      phone: '+1 (555) 123-4567',
      date_of_birth: '1985-03-15',
      gender: 'Female',
      address: '123 Main St, City, State 12345',
      emergency_contact: '+1 (555) 987-6543',
      blood_type: 'O+',
      avatar: '/api/avatar/1'
    },
    medical: {
      conditions: ['Type 2 Diabetes', 'Hypertension'],
      allergies: ['Penicillin', 'Peanuts'],
      medications: ['Metformin', 'Lisinopril'],
      surgeries: ['Appendectomy (2010)'],
      family_history: ['Diabetes (Father)', 'Heart Disease (Mother)'],
      lifestyle: {
        smoking: false,
        alcohol: false,
        exercise_frequency: '3-4 times per week',
        diet_type: 'Balanced'
      }
    },
    preferences: {
      theme: 'light',
      language: 'English',
      notifications: {
        email: true,
        push: true,
        sms: false,
        appointment_reminders: true,
        medication_reminders: true,
        health_tips: true,
        emergency_alerts: true
      },
      privacy: {
        share_data_research: true,
        share_data_providers: true,
        allow_emergency_access: true
      }
    },
    security: {
      two_factor_enabled: false,
      session_timeout: 30,
      password_expiry_days: 90,
      login_attempts_limit: 5
    }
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
      setProfile(mockProfile)
      setLoading(false)
    }, 1000)
  }, [router])

  const handleSaveProfile = async () => {
    setSaving(true)
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 2000))
      toast.success('Profile updated successfully!')
    } catch (error) {
      toast.error('Failed to update profile')
    } finally {
      setSaving(false)
    }
  }

  const handleExportData = () => {
    const dataStr = JSON.stringify(profile, null, 2)
    const dataBlob = new Blob([dataStr], { type: 'application/json' })
    const url = URL.createObjectURL(dataBlob)
    const link = document.createElement('a')
    link.href = url
    link.download = 'patient-profile.json'
    link.click()
    URL.revokeObjectURL(url)
    toast.success('Profile data exported successfully!')
  }

  const handleNotificationToggle = (key: keyof PatientProfile['preferences']['notifications']) => {
    if (!profile) return
    setProfile(prev => ({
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

  const handlePrivacyToggle = (key: keyof PatientProfile['preferences']['privacy']) => {
    if (!profile) return
    setProfile(prev => ({
      ...prev!,
      preferences: {
        ...prev!.preferences,
        privacy: {
          ...prev!.preferences.privacy,
          [key]: !prev!.preferences.privacy[key]
        }
      }
    }))
  }

  const handleSecurityToggle = (key: keyof PatientProfile['security']) => {
    if (!profile) return
    setProfile(prev => ({
      ...prev!,
      security: {
        ...prev!.security,
        [key]: !prev!.security[key]
      }
    }))
  }

  const startEditing = (field: string, value: string) => {
    setEditingField(field)
    setEditValue(value)
  }

  const saveEdit = () => {
    if (!profile || !editingField) return
    
    setProfile(prev => ({
      ...prev!,
      personal: {
        ...prev!.personal,
        [editingField]: editValue
      }
    }))
    setEditingField(null)
    setEditValue('')
    toast.success('Information updated successfully!')
  }

  const cancelEdit = () => {
    setEditingField(null)
    setEditValue('')
  }

  const addMedicalItem = (field: keyof PatientProfile['medical'], value: string) => {
    if (!profile || !value.trim()) return
    
    setProfile(prev => ({
      ...prev!,
      medical: {
        ...prev!.medical,
        [field]: [...prev!.medical[field], value]
      }
    }))
    toast.success(`${field.charAt(0).toUpperCase() + field.slice(1)} added successfully!`)
  }

  const removeMedicalItem = (field: keyof PatientProfile['medical'], index: number) => {
    if (!profile) return
    
    setProfile(prev => ({
      ...prev!,
      medical: {
        ...prev!.medical,
        [field]: prev!.medical[field].filter((_, i) => i !== index)
      }
    }))
    toast.success('Item removed successfully!')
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

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 flex items-center justify-center">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-blue-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-blue-700 text-lg font-medium">Loading profile...</p>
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
                <h1 className="text-2xl font-bold text-gray-900">My Profile</h1>
                <p className="text-gray-600">Manage your personal information and preferences</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Button variant="outline" onClick={handleExportData}>
                <DownloadIcon className="w-4 h-4 mr-2" />
                Export Data
              </Button>
              <Button onClick={handleSaveProfile} disabled={saving}>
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
            <TabsTrigger value="personal">Personal</TabsTrigger>
            <TabsTrigger value="medical">Medical</TabsTrigger>
            <TabsTrigger value="preferences">Preferences</TabsTrigger>
            <TabsTrigger value="security">Security</TabsTrigger>
          </TabsList>

          {/* Personal Tab */}
          <TabsContent value="personal" className="space-y-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <Card className="bg-white/80 backdrop-blur-sm border-0">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <UserIcon className="w-5 h-5 text-blue-500" />
                    Personal Information
                  </CardTitle>
                  <CardDescription>Update your personal details and contact information</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  {/* Avatar Section */}
                  <div className="flex items-center gap-6">
                    <div className="relative">
                      <Avatar className="w-24 h-24">
                        <AvatarImage src={profile?.personal.avatar} />
                        <AvatarFallback className="bg-blue-500 text-white text-2xl">
                          {profile?.personal.name.split(' ').map(n => n[0]).join('')}
                        </AvatarFallback>
                      </Avatar>
                      <Button
                        size="sm"
                        variant="outline"
                        className="absolute -bottom-2 -right-2 w-8 h-8 rounded-full p-0"
                      >
                        <CameraIcon className="w-4 h-4" />
                      </Button>
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold text-gray-900">{profile?.personal.name}</h3>
                      <p className="text-gray-600">Patient ID: {user?.id || 'N/A'}</p>
                      <p className="text-sm text-gray-500">Age: {calculateAge(profile?.personal.date_of_birth || '')} years</p>
                    </div>
                  </div>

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
                            <span>{profile?.personal.name}</span>
                            <Button size="sm" variant="ghost" onClick={() => startEditing('name', profile?.personal.name || '')}>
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
                            <span>{profile?.personal.email}</span>
                            <Button size="sm" variant="ghost" onClick={() => startEditing('email', profile?.personal.email || '')}>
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
                            <span>{profile?.personal.phone}</span>
                            <Button size="sm" variant="ghost" onClick={() => startEditing('phone', profile?.personal.phone || '')}>
                              <EditIcon className="w-4 h-4" />
                            </Button>
                          </div>
                        )}
                      </div>

                      <div>
                        <label className="text-sm font-medium text-gray-700 mb-2 block">Address</label>
                        {editingField === 'address' ? (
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
                            <span>{profile?.personal.address}</span>
                            <Button size="sm" variant="ghost" onClick={() => startEditing('address', profile?.personal.address || '')}>
                              <EditIcon className="w-4 h-4" />
                            </Button>
                          </div>
                        )}
                      </div>
                    </div>

                    <div className="space-y-4">
                      <div>
                        <label className="text-sm font-medium text-gray-700 mb-2 block">Date of Birth</label>
                        <div className="p-3 border border-gray-200 rounded-lg bg-gray-50">
                          <span>{profile?.personal.date_of_birth}</span>
                        </div>
                      </div>

                      <div>
                        <label className="text-sm font-medium text-gray-700 mb-2 block">Gender</label>
                        <div className="p-3 border border-gray-200 rounded-lg bg-gray-50">
                          <Badge variant="secondary">{profile?.personal.gender}</Badge>
                        </div>
                      </div>

                      <div>
                        <label className="text-sm font-medium text-gray-700 mb-2 block">Blood Type</label>
                        <div className="p-3 border border-gray-200 rounded-lg bg-gray-50">
                          <Badge variant="outline">{profile?.personal.blood_type}</Badge>
                        </div>
                      </div>

                      <div>
                        <label className="text-sm font-medium text-gray-700 mb-2 block">Emergency Contact</label>
                        {editingField === 'emergency_contact' ? (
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
                            <span>{profile?.personal.emergency_contact}</span>
                            <Button size="sm" variant="ghost" onClick={() => startEditing('emergency_contact', profile?.personal.emergency_contact || '')}>
                              <EditIcon className="w-4 h-4" />
                            </Button>
                          </div>
                        )}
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

          {/* Medical Tab */}
          <TabsContent value="medical" className="space-y-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <Card className="bg-white/80 backdrop-blur-sm border-0">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <HeartIcon className="w-5 h-5 text-red-500" />
                    Medical Information
                  </CardTitle>
                  <CardDescription>Manage your medical history and health information</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    {/* Medical Conditions */}
                    <div>
                      <h4 className="font-medium text-gray-900 mb-4">Medical Conditions</h4>
                      <div className="space-y-2">
                        {profile?.medical.conditions.map((condition, index) => (
                          <div key={index} className="flex items-center justify-between p-2 border border-gray-200 rounded">
                            <span className="text-sm">{condition}</span>
                            <Button
                              size="sm"
                              variant="ghost"
                              onClick={() => removeMedicalItem('conditions', index)}
                            >
                              <Trash2Icon className="w-4 h-4 text-red-500" />
                            </Button>
                          </div>
                        ))}
                        <div className="flex gap-2">
                          <Input
                            placeholder="Add new condition"
                            className="flex-1"
                            onKeyPress={(e) => {
                              if (e.key === 'Enter') {
                                addMedicalItem('conditions', e.currentTarget.value)
                                e.currentTarget.value = ''
                              }
                            }}
                          />
                          <Button size="sm">
                            <PlusIcon className="w-4 h-4" />
                          </Button>
                        </div>
                      </div>
                    </div>

                    {/* Allergies */}
                    <div>
                      <h4 className="font-medium text-gray-900 mb-4">Allergies</h4>
                      <div className="space-y-2">
                        {profile?.medical.allergies.map((allergy, index) => (
                          <div key={index} className="flex items-center justify-between p-2 border border-red-200 rounded bg-red-50">
                            <span className="text-sm">{allergy}</span>
                            <Button
                              size="sm"
                              variant="ghost"
                              onClick={() => removeMedicalItem('allergies', index)}
                            >
                              <Trash2Icon className="w-4 h-4 text-red-500" />
                            </Button>
                          </div>
                        ))}
                        <div className="flex gap-2">
                          <Input
                            placeholder="Add new allergy"
                            className="flex-1"
                            onKeyPress={(e) => {
                              if (e.key === 'Enter') {
                                addMedicalItem('allergies', e.currentTarget.value)
                                e.currentTarget.value = ''
                              }
                            }}
                          />
                          <Button size="sm">
                            <PlusIcon className="w-4 h-4" />
                          </Button>
                        </div>
                      </div>
                    </div>

                    {/* Medications */}
                    <div>
                      <h4 className="font-medium text-gray-900 mb-4">Current Medications</h4>
                      <div className="space-y-2">
                        {profile?.medical.medications.map((medication, index) => (
                          <div key={index} className="flex items-center justify-between p-2 border border-blue-200 rounded bg-blue-50">
                            <span className="text-sm">{medication}</span>
                            <Button
                              size="sm"
                              variant="ghost"
                              onClick={() => removeMedicalItem('medications', index)}
                            >
                              <Trash2Icon className="w-4 h-4 text-red-500" />
                            </Button>
                          </div>
                        ))}
                        <div className="flex gap-2">
                          <Input
                            placeholder="Add new medication"
                            className="flex-1"
                            onKeyPress={(e) => {
                              if (e.key === 'Enter') {
                                addMedicalItem('medications', e.currentTarget.value)
                                e.currentTarget.value = ''
                              }
                            }}
                          />
                          <Button size="sm">
                            <PlusIcon className="w-4 h-4" />
                          </Button>
                        </div>
                      </div>
                    </div>

                    {/* Surgeries */}
                    <div>
                      <h4 className="font-medium text-gray-900 mb-4">Past Surgeries</h4>
                      <div className="space-y-2">
                        {profile?.medical.surgeries.map((surgery, index) => (
                          <div key={index} className="flex items-center justify-between p-2 border border-gray-200 rounded">
                            <span className="text-sm">{surgery}</span>
                            <Button
                              size="sm"
                              variant="ghost"
                              onClick={() => removeMedicalItem('surgeries', index)}
                            >
                              <Trash2Icon className="w-4 h-4 text-red-500" />
                            </Button>
                          </div>
                        ))}
                        <div className="flex gap-2">
                          <Input
                            placeholder="Add new surgery"
                            className="flex-1"
                            onKeyPress={(e) => {
                              if (e.key === 'Enter') {
                                addMedicalItem('surgeries', e.currentTarget.value)
                                e.currentTarget.value = ''
                              }
                            }}
                          />
                          <Button size="sm">
                            <PlusIcon className="w-4 h-4" />
                          </Button>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Lifestyle Information */}
                  <div>
                    <h4 className="font-medium text-gray-900 mb-4">Lifestyle Information</h4>
                    <div className="grid md:grid-cols-2 gap-4">
                      <div className="flex items-center justify-between p-3 border border-gray-200 rounded-lg">
                        <div>
                          <label className="text-sm font-medium text-gray-700">Smoking</label>
                          <p className="text-xs text-gray-500">Do you currently smoke?</p>
                        </div>
                        <Switch
                          checked={profile?.medical.lifestyle.smoking}
                          onCheckedChange={() => {
                            if (!profile) return
                            setProfile(prev => ({
                              ...prev!,
                              medical: {
                                ...prev!.medical,
                                lifestyle: {
                                  ...prev!.medical.lifestyle,
                                  smoking: !prev!.medical.lifestyle.smoking
                                }
                              }
                            }))
                          }}
                        />
                      </div>
                      <div className="flex items-center justify-between p-3 border border-gray-200 rounded-lg">
                        <div>
                          <label className="text-sm font-medium text-gray-700">Alcohol</label>
                          <p className="text-xs text-gray-500">Do you consume alcohol?</p>
                        </div>
                        <Switch
                          checked={profile?.medical.lifestyle.alcohol}
                          onCheckedChange={() => {
                            if (!profile) return
                            setProfile(prev => ({
                              ...prev!,
                              medical: {
                                ...prev!.medical,
                                lifestyle: {
                                  ...prev!.medical.lifestyle,
                                  alcohol: !prev!.medical.lifestyle.alcohol
                                }
                              }
                            }))
                          }}
                        />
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
                    Preferences & Privacy
                  </CardTitle>
                  <CardDescription>Customize your experience and privacy settings</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  {/* Interface Preferences */}
                  <div>
                    <h4 className="font-medium text-gray-900 mb-4">Interface Preferences</h4>
                    <div className="grid md:grid-cols-2 gap-4">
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
                          checked={profile?.preferences.notifications.email}
                          onCheckedChange={() => handleNotificationToggle('email')}
                        />
                      </div>
                      <div className="flex items-center justify-between p-3 border border-gray-200 rounded-lg">
                        <div>
                          <label className="text-sm font-medium text-gray-700">Push Notifications</label>
                          <p className="text-xs text-gray-500">Receive browser push notifications</p>
                        </div>
                        <Switch
                          checked={profile?.preferences.notifications.push}
                          onCheckedChange={() => handleNotificationToggle('push')}
                        />
                      </div>
                      <div className="flex items-center justify-between p-3 border border-gray-200 rounded-lg">
                        <div>
                          <label className="text-sm font-medium text-gray-700">SMS Notifications</label>
                          <p className="text-xs text-gray-500">Receive notifications via SMS</p>
                        </div>
                        <Switch
                          checked={profile?.preferences.notifications.sms}
                          onCheckedChange={() => handleNotificationToggle('sms')}
                        />
                      </div>
                      <div className="flex items-center justify-between p-3 border border-gray-200 rounded-lg">
                        <div>
                          <label className="text-sm font-medium text-gray-700">Appointment Reminders</label>
                          <p className="text-xs text-gray-500">Get reminded about upcoming appointments</p>
                        </div>
                        <Switch
                          checked={profile?.preferences.notifications.appointment_reminders}
                          onCheckedChange={() => handleNotificationToggle('appointment_reminders')}
                        />
                      </div>
                      <div className="flex items-center justify-between p-3 border border-gray-200 rounded-lg">
                        <div>
                          <label className="text-sm font-medium text-gray-700">Medication Reminders</label>
                          <p className="text-xs text-gray-500">Get reminded to take medications</p>
                        </div>
                        <Switch
                          checked={profile?.preferences.notifications.medication_reminders}
                          onCheckedChange={() => handleNotificationToggle('medication_reminders')}
                        />
                      </div>
                      <div className="flex items-center justify-between p-3 border border-gray-200 rounded-lg">
                        <div>
                          <label className="text-sm font-medium text-gray-700">Health Tips</label>
                          <p className="text-xs text-gray-500">Receive health and wellness tips</p>
                        </div>
                        <Switch
                          checked={profile?.preferences.notifications.health_tips}
                          onCheckedChange={() => handleNotificationToggle('health_tips')}
                        />
                      </div>
                    </div>
                  </div>

                  {/* Privacy Settings */}
                  <div>
                    <h4 className="font-medium text-gray-900 mb-4">Privacy Settings</h4>
                    <div className="grid md:grid-cols-2 gap-4">
                      <div className="flex items-center justify-between p-3 border border-gray-200 rounded-lg">
                        <div>
                          <label className="text-sm font-medium text-gray-700">Share Data for Research</label>
                          <p className="text-xs text-gray-500">Allow anonymized data to be used for medical research</p>
                        </div>
                        <Switch
                          checked={profile?.preferences.privacy.share_data_research}
                          onCheckedChange={() => handlePrivacyToggle('share_data_research')}
                        />
                      </div>
                      <div className="flex items-center justify-between p-3 border border-gray-200 rounded-lg">
                        <div>
                          <label className="text-sm font-medium text-gray-700">Share Data with Providers</label>
                          <p className="text-xs text-gray-500">Allow healthcare providers to access your data</p>
                        </div>
                        <Switch
                          checked={profile?.preferences.privacy.share_data_providers}
                          onCheckedChange={() => handlePrivacyToggle('share_data_providers')}
                        />
                      </div>
                      <div className="flex items-center justify-between p-3 border border-gray-200 rounded-lg">
                        <div>
                          <label className="text-sm font-medium text-gray-700">Emergency Access</label>
                          <p className="text-xs text-gray-500">Allow emergency personnel to access critical information</p>
                        </div>
                        <Switch
                          checked={profile?.preferences.privacy.allow_emergency_access}
                          onCheckedChange={() => handlePrivacyToggle('allow_emergency_access')}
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
                          checked={profile?.security.two_factor_enabled}
                          onCheckedChange={() => handleSecurityToggle('two_factor_enabled')}
                        />
                      </div>

                      <div>
                        <label className="text-sm font-medium text-gray-700 mb-2 block">Session Timeout (minutes)</label>
                        <Input
                          type="number"
                          value={profile?.security.session_timeout}
                          className="w-full"
                        />
                      </div>

                      <div>
                        <label className="text-sm font-medium text-gray-700 mb-2 block">Password Expiry (days)</label>
                        <Input
                          type="number"
                          value={profile?.security.password_expiry_days}
                          className="w-full"
                        />
                      </div>

                      <div>
                        <label className="text-sm font-medium text-gray-700 mb-2 block">Login Attempts Limit</label>
                        <Input
                          type="number"
                          value={profile?.security.login_attempts_limit}
                          className="w-full"
                        />
                      </div>
                    </div>

                    <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
                      <div className="flex items-start gap-2">
                        <InfoIcon className="w-5 h-5 text-blue-500 mt-0.5" />
                        <div>
                          <h4 className="font-medium text-blue-900">Security Tips</h4>
                          <ul className="text-sm text-blue-700 mt-2 space-y-1">
                            <li>• Use a strong, unique password</li>
                            <li>• Enable two-factor authentication</li>
                            <li>• Keep your contact information updated</li>
                            <li>• Never share your login credentials</li>
                            <li>• Log out when using shared devices</li>
                          </ul>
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