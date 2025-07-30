"use client"

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { motion } from 'framer-motion'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Badge } from '@/components/ui/badge'
import { 
  User, 
  Heart, 
  Lock, 
  Mail, 
  Eye, 
  EyeOff, 
  ArrowLeft,
  Bot,
  Clock,
  AlertCircle,
  Sparkles,
  Activity,
  FileText,
  Pill
} from 'lucide-react'
import { toast } from 'react-hot-toast'
import Link from 'next/link'

interface PasswordValidation {
  hasUppercase: boolean
  hasLowercase: boolean
  hasSpecialChar: boolean
  hasMinLength: boolean
}

export default function PatientLoginPage() {
  const router = useRouter()
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  })
  const [isLoading, setIsLoading] = useState(false)
  const [showPassword, setShowPassword] = useState(false)
  const [error, setError] = useState('')

  const validatePassword = (password: string): PasswordValidation => ({
    hasUppercase: /[A-Z]/.test(password),
    hasLowercase: /[a-z]/.test(password),
    hasSpecialChar: /[!@#$%^&*(),.?":{}|<>]/.test(password),
    hasMinLength: password.length >= 8
  })

  const isPasswordValid = (password: string): boolean => {
    const validation = validatePassword(password)
    return Object.values(validation).every(Boolean)
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    setError('')

    try {
      const response = await fetch('http://localhost:8000/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: new URLSearchParams({ 
          email: formData.email, 
          password: formData.password 
        }),
      })

      if (!response.ok) {
        throw new Error('Invalid credentials')
      }

      const data = await response.json()
      
      // Check if user is a patient
      if (data.user.role !== 'patient') {
        throw new Error('Access denied. This portal is for patients only.')
      }

      localStorage.setItem('token', data.access_token)
      localStorage.setItem('user', JSON.stringify(data.user))
      
      toast.success(`Welcome back, ${data.user.name}!`)
      router.push('/patient/dashboard')

    } catch (err: any) {
      setError(err.message || 'Login failed. Please try again.')
      toast.error(err.message || 'Login failed')
    } finally {
      setIsLoading(false)
    }
  }

  const passwordValidation = validatePassword(formData.password)

  const ValidationIndicator = ({ isValid, text }: { isValid: boolean; text: string }) => (
    <div className={`flex items-center gap-2 text-sm transition-all duration-200 ${isValid ? 'text-emerald-600' : 'text-gray-400'}`}>
      {isValid ? <div className="w-4 h-4 rounded-full bg-emerald-500" /> : <div className="w-4 h-4 rounded-full bg-gray-300" />}
      {text}
    </div>
  )

  const demoCredentials = {
    email: 'jane.doe@email.com',
    password: 'Patient123!'
  }

  return (
    <div className="min-h-screen relative overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-emerald-50 via-teal-50 to-cyan-50">
        <div className="absolute top-20 left-20 w-72 h-72 bg-emerald-200 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob"></div>
        <div className="absolute top-40 right-20 w-72 h-72 bg-teal-200 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-2000"></div>
        <div className="absolute -bottom-8 left-40 w-72 h-72 bg-cyan-200 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-4000"></div>
      </div>

      <div className="relative z-10 min-h-screen flex items-center justify-center p-4">
        <div className="w-full max-w-md">
          {/* Back Button */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="mb-6"
          >
            <Link href="/auth/role-selection">
              <Button variant="ghost" className="gap-2 text-white bg-black/10 hover:bg-black/20">
                <ArrowLeft className="w-4 h-4" />
                Back to Portal Selection
              </Button>
            </Link>
          </motion.div>

          {/* Login Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
          >
            <Card className="shadow-2xl border-0 bg-white/90 backdrop-blur-sm">
              <CardHeader className="text-center pb-6">
                <div className="w-16 h-16 bg-gradient-to-r from-emerald-500 to-teal-600 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Heart className="w-8 h-8 text-white" />
                </div>
                <CardTitle className="text-2xl font-bold">Patient Portal</CardTitle>
                <CardDescription className="text-gray-600">
                  Access your health records and book appointments with AI assistance
                </CardDescription>
              </CardHeader>

              <CardContent className="space-y-6">
                <form onSubmit={handleSubmit} className="space-y-4">
                  {/* Email */}
                  <div className="space-y-2">
                    <Label htmlFor="email">Email Address</Label>
                    <div className="relative">
                      <Mail className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                      <Input
                        id="email"
                        type="email"
                        placeholder="Enter your email"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="pl-10"
                        required
                      />
                    </div>
                  </div>

                  {/* Password */}
                  <div className="space-y-2">
                    <Label htmlFor="password">Password</Label>
                    <div className="relative">
                      <Lock className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                      <Input
                        id="password"
                        type={showPassword ? 'text' : 'password'}
                        placeholder="Enter your password"
                        value={formData.password}
                        onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                        className="pl-10 pr-10"
                        required
                      />
                      <Button
                        type="button"
                        variant="ghost"
                        size="sm"
                        className="absolute right-0 top-0 h-full px-3 py-2 hover:bg-transparent"
                        onClick={() => setShowPassword(!showPassword)}
                      >
                        {showPassword ? (
                          <EyeOff className="h-4 w-4" />
                        ) : (
                          <Eye className="h-4 w-4" />
                        )}
                      </Button>
                    </div>
                  </div>

                  {/* Password Validation */}
                  {formData.password && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      className="space-y-2 p-3 bg-gray-50 rounded-lg"
                    >
                      <p className="text-xs font-medium text-gray-700 mb-2">Password Requirements:</p>
                      <ValidationIndicator isValid={passwordValidation.hasUppercase} text="One uppercase letter" />
                      <ValidationIndicator isValid={passwordValidation.hasLowercase} text="One lowercase letter" />
                      <ValidationIndicator isValid={passwordValidation.hasSpecialChar} text="One special character" />
                      <ValidationIndicator isValid={passwordValidation.hasMinLength} text="At least 8 characters" />
                    </motion.div>
                  )}

                  {/* Error Message */}
                  {error && (
                    <motion.div
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="text-red-600 text-sm bg-red-50 p-3 rounded-lg border border-red-200"
                    >
                      {error}
                    </motion.div>
                  )}

                  {/* Submit Button */}
                  <Button
                    type="submit"
                    className="w-full bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700"
                    disabled={isLoading || !formData.email || !formData.password || !isPasswordValid(formData.password)}
                  >
                    {isLoading ? (
                      <div className="flex items-center gap-2">
                        <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                        Signing in...
                      </div>
                    ) : (
                      'Sign In'
                    )}
                  </Button>
                </form>

                {/* Demo Credentials */}
                <div className="pt-6 border-t border-gray-200">
                  <h4 className="text-sm font-semibold text-gray-700 mb-3">Demo Patient Account:</h4>
                  <motion.div
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.2 }}
                    className="bg-emerald-50 p-3 rounded-lg border border-emerald-200"
                  >
                    <div className="flex items-center justify-between mb-1">
                      <Badge variant="outline" className="text-xs bg-emerald-100">
                        Patient
                      </Badge>
                      <Button
                        variant="ghost"
                        size="sm"
                        className="h-6 px-2 text-xs"
                        onClick={() => {
                          setFormData({
                            email: demoCredentials.email,
                            password: demoCredentials.password
                          })
                          toast.success('Loaded patient credentials')
                        }}
                      >
                        Use
                      </Button>
                    </div>
                    <p className="text-xs text-gray-600">Email: {demoCredentials.email}</p>
                    <p className="text-xs text-gray-600">Password: {demoCredentials.password}</p>
                  </motion.div>
                </div>

                {/* Features Preview */}
                <div className="pt-6 border-t border-gray-200">
                  <h4 className="text-sm font-semibold text-gray-700 mb-3">What you'll have access to:</h4>
                  <div className="grid grid-cols-2 gap-2 text-xs">
                    <div className="flex items-center gap-2 text-gray-600">
                      <Bot className="w-3 h-3" />
                      AI Booking
                    </div>
                    <div className="flex items-center gap-2 text-gray-600">
                      <Activity className="w-3 h-3" />
                      Health Metrics
                    </div>
                    <div className="flex items-center gap-2 text-gray-600">
                      <FileText className="w-3 h-3" />
                      Health Records
                    </div>
                    <div className="flex items-center gap-2 text-gray-600">
                      <Pill className="w-3 h-3" />
                      Medications
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>
    </div>
  )
} 