"use client"

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { motion } from 'framer-motion'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { 
  UserCog, 
  Stethoscope, 
  User, 
  Building2, 
  Shield, 
  Activity,
  Calendar,
  BarChart3,
  Users,
  Settings,
  Heart,
  Clock,
  Bot,
  Sparkles
} from 'lucide-react'
import { toast } from 'react-hot-toast'

export default function RoleSelectionPage() {
  const router = useRouter()
  const [selectedRole, setSelectedRole] = useState<string | null>(null)

  const roles = [
    {
      id: 'staff',
      title: 'Staff Portal',
      subtitle: 'Doctors & Administrators',
      description: 'Access to patient management, scheduling oversight, and system analytics',
      icon: UserCog,
      color: 'bg-blue-500',
      features: [
        'Patient Records Management',
        'Appointment Scheduling',
        'System Analytics & Reports',
        'Doctor Performance Tracking',
        'Administrative Controls'
      ],
      loginPath: '/auth/staff-login'
    },
    {
      id: 'patient',
      title: 'Patient Portal',
      subtitle: 'Book Appointments & Health Management',
      description: 'AI-powered appointment booking, health tracking, and personalized care',
      icon: User,
      color: 'bg-emerald-500',
      features: [
        'AI-Powered Appointment Booking',
        'Health Records & Metrics',
        '24/7 Chatbot Assistant',
        'Emergency Booking',
        'Personalized Health Tips'
      ],
      loginPath: '/auth/patient-login'
    }
  ]

  const handleRoleSelection = (roleId: string) => {
    setSelectedRole(roleId)
    const role = roles.find(r => r.id === roleId)
    if (role) {
      toast.success(`Selected ${role.title}`)
      setTimeout(() => {
        router.push(role.loginPath)
      }, 1000)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-emerald-50">
      {/* Header */}
      <div className="container mx-auto px-6 py-8">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <div className="flex items-center justify-center gap-3 mb-4">
            <Building2 className="w-8 h-8 text-blue-600" />
            <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-emerald-600 bg-clip-text text-transparent">
              NaviMed
            </h1>
          </div>
          <p className="text-xl text-gray-600 mb-2">Smart Healthcare Scheduling System</p>
          <p className="text-gray-500">Choose your portal to get started</p>
        </motion.div>

        {/* Role Selection Cards */}
        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {roles.map((role, index) => (
            <motion.div
              key={role.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.2 }}
            >
              <Card 
                className={`cursor-pointer transition-all duration-300 hover:shadow-xl hover:scale-105 border-2 ${
                  selectedRole === role.id ? 'border-blue-500 shadow-lg' : 'border-gray-200'
                }`}
                onClick={() => handleRoleSelection(role.id)}
              >
                <CardHeader className="text-center pb-4">
                  <div className={`w-16 h-16 rounded-full ${role.color} flex items-center justify-center mx-auto mb-4`}>
                    <role.icon className="w-8 h-8 text-white" />
                  </div>
                  <CardTitle className="text-2xl font-bold">{role.title}</CardTitle>
                  <CardDescription className="text-lg font-medium text-gray-600">
                    {role.subtitle}
                  </CardDescription>
                </CardHeader>
                
                <CardContent className="space-y-6">
                  <p className="text-gray-600 text-center leading-relaxed">
                    {role.description}
                  </p>
                  
                  <div className="space-y-3">
                    <h4 className="font-semibold text-gray-800 mb-3">Key Features:</h4>
                    {role.features.map((feature, featureIndex) => (
                      <motion.div
                        key={featureIndex}
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.2 + featureIndex * 0.1 }}
                        className="flex items-center gap-3 text-sm text-gray-600"
                      >
                        <div className={`w-2 h-2 rounded-full ${role.color.replace('bg-', 'bg-')}`} />
                        {feature}
                      </motion.div>
                    ))}
                  </div>

                  <Button 
                    className={`w-full ${role.color} hover:opacity-90 transition-opacity`}
                    size="lg"
                  >
                    Access {role.title}
                  </Button>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* System Highlights */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="mt-16 text-center"
        >
          <h3 className="text-2xl font-bold text-gray-800 mb-8">Why Choose NaviMed?</h3>
          <div className="grid md:grid-cols-4 gap-6 max-w-4xl mx-auto">
            {[
              { icon: Bot, title: 'AI-Powered', desc: 'Smart scheduling with RL algorithms' },
              { icon: Clock, title: 'Real-time', desc: 'Live updates and instant booking' },
              { icon: Shield, title: 'Secure', desc: 'HIPAA-compliant data protection' },
              { icon: Sparkles, title: 'Modern', desc: 'Cutting-edge healthcare technology' }
            ].map((feature, index) => (
              <div key={index} className="text-center">
                <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-emerald-500 rounded-lg flex items-center justify-center mx-auto mb-3">
                  <feature.icon className="w-6 h-6 text-white" />
                </div>
                <h4 className="font-semibold text-gray-800 mb-1">{feature.title}</h4>
                <p className="text-sm text-gray-600">{feature.desc}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  )
} 