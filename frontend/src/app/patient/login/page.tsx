'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { motion } from 'framer-motion'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { 
  Heart, 
  Shield, 
  Lock, 
  Mail, 
  Eye, 
  EyeOff, 
  CheckCircle, 
  XCircle,
  User,
  Stethoscope,
  Calendar,
  Sparkles,
  Activity,
  Zap,
  Star
} from 'lucide-react'
import { toast } from 'react-hot-toast'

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
  const [showPassword, setShowPassword] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [passwordValidation, setPasswordValidation] = useState<PasswordValidation>({
    hasUppercase: false,
    hasLowercase: false,
    hasSpecialChar: false,
    hasMinLength: false
  })

  const validatePassword = (password: string): PasswordValidation => {
    return {
      hasUppercase: /[A-Z]/.test(password),
      hasLowercase: /[a-z]/.test(password),
      hasSpecialChar: /[!@#$%^&*(),.?":{}|<>]/.test(password),
      hasMinLength: password.length >= 8
    }
  }

  const handlePasswordChange = (password: string) => {
    setFormData(prev => ({ ...prev, password }))
    setPasswordValidation(validatePassword(password))
  }

  const isPasswordValid = (validation: PasswordValidation): boolean => {
    return validation.hasUppercase && 
           validation.hasLowercase && 
           validation.hasSpecialChar && 
           validation.hasMinLength
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!isPasswordValid(passwordValidation)) {
      toast.error('Please ensure password meets all requirements')
      return
    }

    setIsLoading(true)

    try {
      const response = await fetch('http://localhost:8000/auth/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded',
        },
        body: new URLSearchParams({
          email: formData.email,
          password: formData.password,
        }),
      })

      if (!response.ok) {
        throw new Error('Invalid credentials')
      }

      const data = await response.json()
      
      // Ensure only patients can login here
      if (data.user.role !== 'patient') {
        toast.error('This login page is for patients only')
        return
      }

      localStorage.setItem('token', data.access_token)
      localStorage.setItem('user', JSON.stringify(data.user))

      toast.success('Welcome to NaviMed!')
      router.push('/patient/dashboard')
    } catch (error) {
      toast.error('Invalid email or password')
    } finally {
      setIsLoading(false)
    }
  }

  const ValidationIndicator = ({ isValid, text }: { isValid: boolean; text: string }) => (
    <div className={`flex items-center gap-2 text-sm transition-all duration-200 ${isValid ? 'text-emerald-600' : 'text-gray-400'}`}>
      {isValid ? <CheckCircle className="h-4 w-4" /> : <XCircle className="h-4 w-4" />}
      {text}
    </div>
  )

  return (
    <div className="min-h-screen relative overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-emerald-50 via-teal-50 to-cyan-50">
        {/* Floating Elements */}
        <div className="absolute top-20 left-20 w-32 h-32 bg-gradient-to-r from-emerald-200 to-teal-200 rounded-full opacity-20 animate-pulse"></div>
        <div className="absolute top-40 right-32 w-24 h-24 bg-gradient-to-r from-cyan-200 to-blue-200 rounded-full opacity-30 animate-bounce"></div>
        <div className="absolute bottom-32 left-32 w-40 h-40 bg-gradient-to-r from-teal-200 to-emerald-200 rounded-full opacity-15 animate-pulse"></div>
        <div className="absolute bottom-20 right-20 w-28 h-28 bg-gradient-to-r from-blue-200 to-cyan-200 rounded-full opacity-25 animate-bounce"></div>
        
        {/* Subtle Pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0 bg-gradient-to-r from-emerald-100/20 to-teal-100/20"></div>
          <div className="absolute inset-0 bg-gradient-to-b from-cyan-100/20 to-blue-100/20"></div>
        </div>
      </div>

      {/* Main Content */}
      <div className="relative z-10 min-h-screen flex items-center justify-center p-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="w-full max-w-md"
        >
          {/* Header Section */}
          <motion.div
            initial={{ opacity: 0, y: -30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-center mb-8"
          >
            <div className="flex items-center justify-center gap-3 mb-6">
              <div className="relative">
                <Heart className="h-12 w-12 text-emerald-500 drop-shadow-lg" />
                <Sparkles className="h-4 w-4 text-amber-400 absolute -top-1 -right-1 animate-pulse" />
              </div>
              <h1 className="text-4xl font-bold bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent drop-shadow-sm">
                NaviMed
              </h1>
              <div className="relative">
                <Stethoscope className="h-12 w-12 text-emerald-500 drop-shadow-lg" />
                <Activity className="h-4 w-4 text-emerald-400 absolute -top-1 -right-1 animate-pulse" />
              </div>
            </div>
            <h2 className="text-2xl font-semibold text-gray-800 mb-2">Patient Portal</h2>
            <p className="text-gray-600 text-lg">Your health journey starts here</p>
            <div className="flex items-center justify-center gap-2 mt-3">
              <Zap className="h-4 w-4 text-amber-500" />
              <span className="text-sm text-gray-500">AI-Powered Healthcare</span>
            </div>
          </motion.div>

          {/* Login Card */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            <Card className="border-0 shadow-2xl bg-white/95 backdrop-blur-xl rounded-2xl overflow-hidden">
              {/* Card Header with Gradient */}
              <div className="bg-gradient-to-r from-emerald-500 to-teal-500 p-6 text-white">
                <div className="flex items-center gap-3 mb-2">
                  <User className="h-6 w-6" />
                  <h3 className="text-xl font-semibold">Welcome Back</h3>
                </div>
                <p className="text-emerald-100 text-sm">Sign in to access your health dashboard</p>
              </div>
              
              <CardContent className="p-8">
                <form onSubmit={handleSubmit} className="space-y-6">
                  {/* Email Field */}
                  <div className="space-y-2">
                    <Label htmlFor="email" className="text-gray-700 font-medium text-sm">
                      Email Address
                    </Label>
                    <div className="relative group">
                      <Mail className="absolute left-4 top-3.5 h-5 w-5 text-gray-400 group-focus-within:text-emerald-500 transition-colors" />
                      <Input
                        id="email"
                        type="email"
                        value={formData.email}
                        onChange={(e) => setFormData(prev => ({ ...prev, email: e.target.value }))}
                        className="pl-12 pr-4 h-12 border-2 border-gray-200 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200 rounded-xl transition-all duration-200 bg-white/80 backdrop-blur-sm"
                        placeholder="your.email@example.com"
                        required
                      />
                    </div>
                  </div>

                  {/* Password Field */}
                  <div className="space-y-2">
                    <Label htmlFor="password" className="text-gray-700 font-medium text-sm">
                      Password
                    </Label>
                    <div className="relative group">
                      <Lock className="absolute left-4 top-3.5 h-5 w-5 text-gray-400 group-focus-within:text-emerald-500 transition-colors" />
                      <Input
                        id="password"
                        type={showPassword ? 'text' : 'password'}
                        value={formData.password}
                        onChange={(e) => handlePasswordChange(e.target.value)}
                        className="pl-12 pr-12 h-12 border-2 border-gray-200 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200 rounded-xl transition-all duration-200 bg-white/80 backdrop-blur-sm"
                        placeholder="Enter your secure password"
                        required
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute right-4 top-3.5 text-gray-400 hover:text-emerald-500 transition-colors"
                      >
                        {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                      </button>
                    </div>
                    
                    {/* Password Validation */}
                    {formData.password && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        className="mt-4 p-4 bg-gradient-to-r from-amber-50 to-orange-50 border border-amber-200 rounded-xl space-y-2"
                      >
                        <p className="text-sm font-medium text-amber-800 mb-3 flex items-center gap-2">
                          <Shield className="h-4 w-4" />
                          Password Requirements:
                        </p>
                        <div className="grid grid-cols-1 gap-2">
                          <ValidationIndicator 
                            isValid={passwordValidation.hasMinLength} 
                            text="At least 8 characters" 
                          />
                          <ValidationIndicator 
                            isValid={passwordValidation.hasUppercase} 
                            text="One uppercase letter" 
                          />
                          <ValidationIndicator 
                            isValid={passwordValidation.hasLowercase} 
                            text="One lowercase letter" 
                          />
                          <ValidationIndicator 
                            isValid={passwordValidation.hasSpecialChar} 
                            text="One special character (!@#$%^&*)" 
                          />
                        </div>
                      </motion.div>
                    )}
                  </div>

                  {/* Submit Button */}
                  <Button
                    type="submit"
                    disabled={isLoading || !isPasswordValid(passwordValidation) || !formData.email}
                    className="w-full h-12 bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-600 hover:to-teal-600 text-white font-semibold rounded-xl transition-all duration-200 transform hover:scale-[1.02] disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none shadow-lg hover:shadow-xl"
                  >
                    {isLoading ? (
                      <div className="flex items-center gap-3">
                        <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                        <span>Signing in...</span>
                      </div>
                    ) : (
                      <div className="flex items-center gap-3">
                        <Shield className="h-5 w-5" />
                        <span>Access My Health Portal</span>
                      </div>
                    )}
                  </Button>

                  {/* Demo Account Info */}
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.5 }}
                    className="mt-6 p-4 bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-200 rounded-xl"
                  >
                    <p className="text-sm font-medium text-blue-800 mb-3 flex items-center gap-2">
                      <Calendar className="h-4 w-4" />
                      Demo Patient Account:
                    </p>
                    <div className="text-sm space-y-1 text-blue-700">
                      <p><strong>Email:</strong> jane.doe@email.com</p>
                      <p><strong>Password:</strong> Patient123!</p>
                    </div>
                  </motion.div>
                </form>
              </CardContent>
            </Card>
          </motion.div>

          {/* Footer */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
            className="text-center mt-8 space-y-2"
          >
            <p className="text-gray-600 text-sm">Protected by enterprise-grade security</p>
            <div className="flex items-center justify-center gap-2 text-xs text-gray-500">
              <Shield className="h-3 w-3" />
              <span>HIPAA Compliant • SOC 2 Certified • End-to-End Encrypted</span>
            </div>
          </motion.div>
        </motion.div>
      </div>

      {/* Decorative Elements */}
      <div className="absolute top-10 right-10 w-20 h-20 bg-gradient-to-r from-emerald-200 to-teal-200 rounded-full opacity-20 animate-pulse"></div>
      <div className="absolute bottom-10 left-10 w-16 h-16 bg-gradient-to-r from-cyan-200 to-blue-200 rounded-full opacity-25 animate-bounce"></div>
    </div>
  )
} 