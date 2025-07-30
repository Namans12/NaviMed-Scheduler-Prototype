"use client"

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { motion } from 'framer-motion'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Badge } from '@/components/ui/badge'
import { Calendar } from '@/components/ui/calendar'
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover'
import { 
  Calendar as CalendarIcon,
  Clock,
  User,
  Bot,
  Stethoscope,
  AlertTriangle,
  CheckCircle,
  ArrowLeft,
  Sparkles,
  Brain,
  Zap,
  Heart,
  Activity,
  FileText,
  MessageCircle,
  Loader2,
  Star,
  TrendingUp,
  Shield
} from 'lucide-react'
import { format } from 'date-fns'
import { cn } from '@/lib/utils'
import { toast } from 'react-hot-toast'

interface Doctor {
  id: number
  name: string
  specialty: string
  rating: number
  availability: string[]
  experience: number
}

interface AppointmentSlot {
  id: number
  doctor_id: number
  date: string
  time: string
  available: boolean
  doctor: Doctor
}

interface AIRecommendation {
  recommended_slots: AppointmentSlot[]
  reasoning: string
  confidence_score: number
  alternative_slots: AppointmentSlot[]
}

export default function BookAppointmentPage() {
  const router = useRouter()
  const [user, setUser] = useState<any>(null)
  const [loading, setLoading] = useState(false)
  const [aiLoading, setAiLoading] = useState(false)
  const [date, setDate] = useState<Date>()
  const [selectedSpecialty, setSelectedSpecialty] = useState('')
  const [appointmentType, setAppointmentType] = useState('')
  const [urgency, setUrgency] = useState('')
  const [notes, setNotes] = useState('')
  const [aiRecommendation, setAiRecommendation] = useState<AIRecommendation | null>(null)
  const [availableSlots, setAvailableSlots] = useState<AppointmentSlot[]>([])
  const [selectedSlot, setSelectedSlot] = useState<AppointmentSlot | null>(null)

  const specialties = [
    'Cardiology', 'Dermatology', 'Endocrinology', 'Gastroenterology',
    'Neurology', 'Oncology', 'Orthopedics', 'Pediatrics',
    'Psychiatry', 'Radiology', 'Urology', 'General Medicine'
  ]

  const appointmentTypes = [
    'Consultation', 'Follow-up', 'Emergency', 'Routine Checkup',
    'Specialist Visit', 'Lab Work', 'Imaging', 'Procedure'
  ]

  const urgencyLevels = [
    { value: 'LOW', label: 'Low Priority', color: 'bg-green-100 text-green-800' },
    { value: 'MEDIUM', label: 'Medium Priority', color: 'bg-yellow-100 text-yellow-800' },
    { value: 'HIGH', label: 'High Priority', color: 'bg-red-100 text-red-800' },
    { value: 'EMERGENCY', label: 'Emergency', color: 'bg-red-500 text-white' }
  ]

  useEffect(() => {
    const userData = localStorage.getItem('user')
    if (userData) {
      setUser(JSON.parse(userData))
    }
  }, [])

  const getAIRecommendation = async () => {
    if (!date || !selectedSpecialty || !appointmentType || !urgency) {
      toast.error('Please fill in all required fields')
      return
    }

    setAiLoading(true)
    try {
      const token = localStorage.getItem('token')
      const response = await fetch('http://localhost:8000/ai-schedule/recommend', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({
          patient_id: user?.id,
          preferred_date: format(date, 'yyyy-MM-dd'),
          specialty: selectedSpecialty,
          appointment_type: appointmentType,
          urgency: urgency,
          notes: notes
        })
      })

      if (response.ok) {
        const data = await response.json()
        setAiRecommendation(data)
        setAvailableSlots(data.recommended_slots || [])
        toast.success('AI recommendation received!')
      } else {
        throw new Error('Failed to get AI recommendation')
      }
    } catch (error) {
      toast.error('Failed to get AI recommendation')
      console.error('AI recommendation error:', error)
    } finally {
      setAiLoading(false)
    }
  }

  const bookAppointment = async (slot: AppointmentSlot) => {
    setLoading(true)
    try {
      const token = localStorage.getItem('token')
      const response = await fetch('http://localhost:8000/appointments/', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({
          patient_id: user?.id,
          doctor_id: slot.doctor_id,
          appointment_date: `${slot.date} ${slot.time}`,
          appointment_type: appointmentType,
          priority: urgency,
          notes: notes
        })
      })

      if (response.ok) {
        toast.success('Appointment booked successfully!')
        router.push('/patient/dashboard')
      } else {
        throw new Error('Failed to book appointment')
      }
    } catch (error) {
      toast.error('Failed to book appointment')
      console.error('Booking error:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleEmergencyBooking = async () => {
    setLoading(true)
    try {
      const token = localStorage.getItem('token')
      const response = await fetch('http://localhost:8000/ai-schedule/emergency', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({
          patient_id: user?.id,
          emergency: true,
          priority: 'EMERGENCY',
          notes: notes
        })
      })

      if (response.ok) {
        const data = await response.json()
        toast.success('Emergency appointment scheduled!')
        router.push('/patient/dashboard')
      } else {
        throw new Error('Failed to schedule emergency appointment')
      }
    } catch (error) {
      toast.error('Failed to schedule emergency appointment')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-teal-50 to-cyan-50">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-sm border-b border-gray-200">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center gap-4">
            <Button variant="ghost" onClick={() => router.back()}>
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back
            </Button>
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Book Appointment</h1>
              <p className="text-gray-600">AI-powered scheduling assistance</p>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-6 py-8">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Left Column - Booking Form */}
          <div className="lg:col-span-2 space-y-6">
            {/* AI Assistant Card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <Card className="bg-gradient-to-r from-emerald-500 to-teal-600 text-white border-0">
                <CardContent className="p-6">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center">
                      <Bot className="w-6 h-6" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold">AI Scheduling Assistant</h3>
                      <p className="text-emerald-100">Get personalized appointment recommendations</p>
                    </div>
                  </div>
                  <div className="grid grid-cols-3 gap-4 text-center">
                    <div className="bg-white/10 rounded-lg p-3">
                      <Brain className="w-6 h-6 mx-auto mb-2" />
                      <p className="text-sm font-medium">Smart Matching</p>
                    </div>
                    <div className="bg-white/10 rounded-lg p-3">
                      <Zap className="w-6 h-6 mx-auto mb-2" />
                      <p className="text-sm font-medium">Instant Booking</p>
                    </div>
                    <div className="bg-white/10 rounded-lg p-3">
                      <TrendingUp className="w-6 h-6 mx-auto mb-2" />
                      <p className="text-sm font-medium">Optimized Schedule</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            {/* Booking Form */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
            >
              <Card className="bg-white/80 backdrop-blur-sm border-0">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <CalendarIcon className="w-5 h-5 text-emerald-500" />
                    Appointment Details
                  </CardTitle>
                  <CardDescription>
                    Fill in your appointment preferences and let AI find the best options
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-4">
                    {/* Date Selection */}
                    <div className="space-y-2">
                      <Label>Preferred Date</Label>
                      <Popover>
                        <PopoverTrigger asChild>
                          <Button
                            variant="outline"
                            className={cn(
                              "w-full justify-start text-left font-normal",
                              !date && "text-muted-foreground"
                            )}
                          >
                            <CalendarIcon className="mr-2 h-4 w-4" />
                            {date ? format(date, "PPP") : "Pick a date"}
                          </Button>
                        </PopoverTrigger>
                        <PopoverContent className="w-auto p-0">
                          <Calendar
                            mode="single"
                            selected={date}
                            onSelect={setDate}
                            initialFocus
                            disabled={(date) => date < new Date()}
                          />
                        </PopoverContent>
                      </Popover>
                    </div>

                    {/* Specialty */}
                    <div className="space-y-2">
                      <Label>Medical Specialty</Label>
                      <Select value={selectedSpecialty} onValueChange={setSelectedSpecialty}>
                        <SelectTrigger>
                          <SelectValue placeholder="Select specialty" />
                        </SelectTrigger>
                        <SelectContent>
                          {specialties.map((specialty) => (
                            <SelectItem key={specialty} value={specialty}>
                              {specialty}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>

                    {/* Appointment Type */}
                    <div className="space-y-2">
                      <Label>Appointment Type</Label>
                      <Select value={appointmentType} onValueChange={setAppointmentType}>
                        <SelectTrigger>
                          <SelectValue placeholder="Select type" />
                        </SelectTrigger>
                        <SelectContent>
                          {appointmentTypes.map((type) => (
                            <SelectItem key={type} value={type}>
                              {type}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>

                    {/* Urgency */}
                    <div className="space-y-2">
                      <Label>Urgency Level</Label>
                      <Select value={urgency} onValueChange={setUrgency}>
                        <SelectTrigger>
                          <SelectValue placeholder="Select urgency" />
                        </SelectTrigger>
                        <SelectContent>
                          {urgencyLevels.map((level) => (
                            <SelectItem key={level.value} value={level.value}>
                              <div className="flex items-center gap-2">
                                <Badge className={level.color}>{level.label}</Badge>
                              </div>
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  {/* Notes */}
                  <div className="space-y-2">
                    <Label>Additional Notes</Label>
                    <Textarea
                      placeholder="Describe your symptoms, concerns, or any specific requirements..."
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      rows={3}
                    />
                  </div>

                  {/* Action Buttons */}
                  <div className="flex gap-4">
                    <Button
                      onClick={getAIRecommendation}
                      disabled={aiLoading || !date || !selectedSpecialty || !appointmentType || !urgency}
                      className="flex-1 bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700"
                    >
                      {aiLoading ? (
                        <>
                          <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                          Getting AI Recommendation...
                        </>
                      ) : (
                        <>
                          <Bot className="w-4 h-4 mr-2" />
                          Get AI Recommendation
                        </>
                      )}
                    </Button>

                    {urgency === 'EMERGENCY' && (
                      <Button
                        onClick={handleEmergencyBooking}
                        disabled={loading}
                        variant="destructive"
                        className="flex-1"
                      >
                        {loading ? (
                          <>
                            <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                            Scheduling...
                          </>
                        ) : (
                          <>
                            <AlertTriangle className="w-4 h-4 mr-2" />
                            Emergency Booking
                          </>
                        )}
                      </Button>
                    )}
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            {/* AI Recommendation Results */}
            {aiRecommendation && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
              >
                <Card className="bg-white/80 backdrop-blur-sm border-0">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Sparkles className="w-5 h-5 text-emerald-500" />
                      AI Recommendations
                    </CardTitle>
                    <CardDescription>
                      Based on your preferences and current availability
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    {/* AI Reasoning */}
                    <div className="bg-emerald-50 p-4 rounded-lg border border-emerald-200">
                      <h4 className="font-semibold text-emerald-800 mb-2">AI Analysis</h4>
                      <p className="text-emerald-700 text-sm">{aiRecommendation.reasoning}</p>
                      <div className="mt-3 flex items-center gap-2">
                        <Shield className="w-4 h-4 text-emerald-600" />
                        <span className="text-sm text-emerald-600">
                          Confidence Score: {aiRecommendation.confidence_score}%
                        </span>
                      </div>
                    </div>

                    {/* Recommended Slots */}
                    <div>
                      <h4 className="font-semibold text-gray-900 mb-4">Recommended Time Slots</h4>
                      <div className="grid gap-3">
                        {availableSlots.map((slot) => (
                          <div
                            key={slot.id}
                            className={`p-4 rounded-lg border-2 cursor-pointer transition-all ${
                              selectedSlot?.id === slot.id
                                ? 'border-emerald-500 bg-emerald-50'
                                : 'border-gray-200 bg-white hover:border-emerald-300'
                            }`}
                            onClick={() => setSelectedSlot(slot)}
                          >
                            <div className="flex items-center justify-between">
                              <div className="flex items-center gap-3">
                                <div className="w-10 h-10 bg-emerald-100 rounded-full flex items-center justify-center">
                                  <Stethoscope className="w-5 h-5 text-emerald-600" />
                                </div>
                                <div>
                                  <p className="font-medium text-gray-900">Dr. {slot.doctor.name}</p>
                                  <p className="text-sm text-gray-600">{slot.doctor.specialty}</p>
                                  <div className="flex items-center gap-2 mt-1">
                                    <div className="flex items-center gap-1">
                                      {[...Array(5)].map((_, i) => (
                                        <Star
                                          key={i}
                                          className={`w-3 h-3 ${
                                            i < slot.doctor.rating ? 'text-yellow-400 fill-current' : 'text-gray-300'
                                          }`}
                                        />
                                      ))}
                                    </div>
                                    <span className="text-xs text-gray-500">
                                      {slot.doctor.rating}/5 ({slot.doctor.experience} years exp.)
                                    </span>
                                  </div>
                                </div>
                              </div>
                              <div className="text-right">
                                <p className="font-medium text-gray-900">
                                  {format(new Date(slot.date), 'MMM dd, yyyy')}
                                </p>
                                <p className="text-sm text-gray-600">{slot.time}</p>
                                {selectedSlot?.id === slot.id && (
                                  <CheckCircle className="w-5 h-5 text-emerald-500 mt-1" />
                                )}
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Book Button */}
                    {selectedSlot && (
                      <Button
                        onClick={() => bookAppointment(selectedSlot)}
                        disabled={loading}
                        className="w-full bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700"
                        size="lg"
                      >
                        {loading ? (
                          <>
                            <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                            Booking Appointment...
                          </>
                        ) : (
                          <>
                            <CheckCircle className="w-4 h-4 mr-2" />
                            Book This Appointment
                          </>
                        )}
                      </Button>
                    )}
                  </CardContent>
                </Card>
              </motion.div>
            )}
          </div>

          {/* Right Column - Info & Stats */}
          <div className="space-y-6">
            {/* Quick Stats */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.1 }}
            >
              <Card className="bg-white/80 backdrop-blur-sm border-0">
                <CardHeader>
                  <CardTitle className="text-lg">Booking Statistics</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Clock className="w-4 h-4 text-blue-500" />
                      <span className="text-sm text-gray-600">Average Wait Time</span>
                    </div>
                    <span className="font-semibold text-gray-900">2.3 days</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <CheckCircle className="w-4 h-4 text-emerald-500" />
                      <span className="text-sm text-gray-600">Success Rate</span>
                    </div>
                    <span className="font-semibold text-gray-900">98.5%</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Heart className="w-4 h-4 text-red-500" />
                      <span className="text-sm text-gray-600">Patient Satisfaction</span>
                    </div>
                    <span className="font-semibold text-gray-900">4.8/5</span>
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            {/* AI Benefits */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
            >
              <Card className="bg-white/80 backdrop-blur-sm border-0">
                <CardHeader>
                  <CardTitle className="text-lg">Why AI Scheduling?</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  {[
                    { icon: Brain, title: 'Smart Matching', desc: 'AI finds the best doctor for your needs' },
                    { icon: Zap, title: 'Instant Results', desc: 'Get recommendations in seconds' },
                    { icon: TrendingUp, title: 'Optimized Schedule', desc: 'Reduces wait times by 40%' },
                    { icon: Shield, title: 'Quality Assurance', desc: 'Only top-rated doctors recommended' }
                  ].map((benefit, index) => (
                    <div key={index} className="flex items-start gap-3">
                      <div className="w-8 h-8 bg-emerald-100 rounded-full flex items-center justify-center flex-shrink-0">
                        <benefit.icon className="w-4 h-4 text-emerald-600" />
                      </div>
                      <div>
                        <p className="font-medium text-gray-900 text-sm">{benefit.title}</p>
                        <p className="text-xs text-gray-600">{benefit.desc}</p>
                      </div>
                    </div>
                  ))}
                </CardContent>
              </Card>
            </motion.div>

            {/* Need Help */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 }}
            >
              <Card className="bg-gradient-to-r from-blue-500 to-indigo-600 text-white border-0">
                <CardContent className="p-6">
                  <div className="text-center">
                    <MessageCircle className="w-8 h-8 mx-auto mb-3" />
                    <h3 className="font-semibold mb-2">Need Help?</h3>
                    <p className="text-blue-100 text-sm mb-4">
                      Our AI assistant is here to help you with any questions
                    </p>
                    <Button variant="outline" className="w-full bg-white/20 hover:bg-white/30">
                      Chat with AI Assistant
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  )
} 