"use client"

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { motion } from 'framer-motion'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { 
  ArrowLeft,
  HelpCircle,
  MessageCircle,
  Phone,
  Mail,
  Clock,
  Search,
  ChevronDown,
  ChevronRight,
  FileText,
  Video,
  BookOpen,
  Users,
  Shield,
  Zap,
  Star,
  Send,
  CheckCircle,
  AlertCircle,
  Info,
  ExternalLink,
  Download,
  Calendar,
  MapPin,
  Globe,
  Smartphone,
  Monitor,
  Headphones,
  LifeBuoy,
  MessageSquare,
  X,
  Phone as PhoneIcon,
  Mail as MailIcon,
  Clock as ClockIcon,
  Search as SearchIcon,
  ChevronDown as ChevronDownIcon,
  ChevronRight as ChevronRightIcon,
  FileText as FileTextIcon,
  Video as VideoIcon,
  BookOpen as BookOpenIcon,
  Users as UsersIcon,
  Shield as ShieldIcon,
  Zap as ZapIcon,
  Star as StarIcon,
  Send as SendIcon,
  CheckCircle as CheckCircleIcon,
  AlertCircle as AlertCircleIcon,
  Info as InfoIcon,
  ExternalLink as ExternalLinkIcon,
  Download as DownloadIcon,
  Calendar as CalendarIcon,
  MapPin as MapPinIcon,
  Globe as GlobeIcon,
  Smartphone as SmartphoneIcon,
  Monitor as MonitorIcon,
  Headphones as HeadphonesIcon,
  LifeBuoy as LifeBuoyIcon,
  MessageSquare as MessageSquareIcon
} from 'lucide-react'
import { toast } from 'react-hot-toast'

interface FAQItem {
  id: string
  question: string
  answer: string
  category: string
  tags: string[]
}

interface SupportTicket {
  id: string
  subject: string
  description: string
  category: string
  priority: 'low' | 'medium' | 'high' | 'urgent'
  status: 'open' | 'in_progress' | 'resolved' | 'closed'
  created_at: Date
  updated_at: Date
  assigned_to?: string
}

interface ContactMethod {
  type: string
  title: string
  description: string
  value: string
  icon: React.ReactNode
  available_hours?: string
  response_time?: string
}

export default function PatientSupportPage() {
  const router = useRouter()
  const [user, setUser] = useState<any>(null)
  const [loading, setLoading] = useState(true)
  const [activeTab, setActiveTab] = useState('help')
  const [searchTerm, setSearchTerm] = useState('')
  const [expandedFAQ, setExpandedFAQ] = useState<string | null>(null)
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [tickets, setTickets] = useState<SupportTicket[]>([])
  const [showTicketForm, setShowTicketForm] = useState(false)
  const [newTicket, setNewTicket] = useState({
    subject: '',
    description: '',
    category: '',
    priority: 'medium' as const
  })

  // Mock FAQ data
  const faqData: FAQItem[] = [
    {
      id: '1',
      question: 'How do I book an appointment?',
      answer: 'You can book an appointment through the "Book Appointment" page. Select your preferred date, specialty, and appointment type. Our AI system will suggest the best available slots based on your needs and doctor availability.',
      category: 'appointments',
      tags: ['booking', 'scheduling', 'ai']
    },
    {
      id: '2',
      question: 'Can I reschedule or cancel my appointment?',
      answer: 'Yes, you can reschedule or cancel appointments up to 24 hours before the scheduled time. Go to your appointments page and click on the appointment you want to modify. For urgent cancellations, please call our support line.',
      category: 'appointments',
      tags: ['reschedule', 'cancel', 'modify']
    },
    {
      id: '3',
      question: 'How do I access my health records?',
      answer: 'Your health records are available in the "Health Records" section. This includes your medical history, lab results, medications, and vital signs. You can download or share these records with other healthcare providers.',
      category: 'records',
      tags: ['health records', 'medical history', 'lab results']
    },
    {
      id: '4',
      question: 'What should I do if I miss my medication?',
      answer: 'If you miss a dose, take it as soon as you remember unless it\'s close to your next scheduled dose. Never double up on medications. Contact your doctor if you\'re unsure about what to do.',
      category: 'medications',
      tags: ['medication', 'missed dose', 'safety']
    },
    {
      id: '5',
      question: 'How secure is my health information?',
      answer: 'Your health information is protected by HIPAA regulations and encrypted using industry-standard security measures. We never share your data without your explicit consent, and all access is logged and monitored.',
      category: 'privacy',
      tags: ['security', 'privacy', 'HIPAA', 'data protection']
    },
    {
      id: '6',
      question: 'What if I have an emergency?',
      answer: 'For medical emergencies, call 911 immediately. For urgent but non-emergency issues, use our emergency booking feature or call our 24/7 support line. Our AI system can help triage your situation.',
      category: 'emergency',
      tags: ['emergency', 'urgent care', '911', 'triage']
    },
    {
      id: '7',
      question: 'How do I update my personal information?',
      answer: 'You can update your personal information in the "Profile" section. This includes contact details, emergency contacts, insurance information, and preferences. Changes are reflected immediately.',
      category: 'profile',
      tags: ['profile', 'personal information', 'update']
    },
    {
      id: '8',
      question: 'What payment methods do you accept?',
      answer: 'We accept all major credit cards, debit cards, and insurance plans. You can also set up payment plans for larger bills. All payments are processed securely through our encrypted payment system.',
      category: 'billing',
      tags: ['payment', 'billing', 'insurance', 'credit card']
    }
  ]

  // Mock contact methods
  const contactMethods: ContactMethod[] = [
    {
      type: 'phone',
      title: '24/7 Support Line',
      description: 'Call us anytime for immediate assistance',
      value: '1-800-NAVIMED',
      icon: <PhoneIcon className="w-6 h-6 text-blue-500" />,
      available_hours: '24/7',
      response_time: 'Immediate'
    },
    {
      type: 'email',
      title: 'Email Support',
      description: 'Send us a detailed message',
      value: 'support@navimed.com',
      icon: <MailIcon className="w-6 h-6 text-green-500" />,
      available_hours: '24/7',
      response_time: 'Within 4 hours'
    },
    {
      type: 'chat',
      title: 'Live Chat',
      description: 'Chat with our support team',
      value: 'Available on website',
      icon: <MessageSquareIcon className="w-6 h-6 text-purple-500" />,
      available_hours: '8 AM - 8 PM EST',
      response_time: 'Within 2 minutes'
    },
    {
      type: 'emergency',
      title: 'Emergency Hotline',
      description: 'For urgent medical situations',
      value: '1-800-EMERGENCY',
      icon: <AlertCircleIcon className="w-6 h-6 text-red-500" />,
      available_hours: '24/7',
      response_time: 'Immediate'
    }
  ]

  // Mock support tickets
  const mockTickets: SupportTicket[] = [
    {
      id: '1',
      subject: 'Cannot access health records',
      description: 'I\'m trying to view my lab results but getting an error message.',
      category: 'technical',
      priority: 'medium',
      status: 'in_progress',
      created_at: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000),
      updated_at: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000),
      assigned_to: 'Support Team'
    },
    {
      id: '2',
      subject: 'Appointment booking issue',
      description: 'The AI scheduling system is not showing available slots for next week.',
      category: 'appointments',
      priority: 'high',
      status: 'open',
      created_at: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000),
      updated_at: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000)
    }
  ]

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
      setTickets(mockTickets)
      setLoading(false)
    }, 1000)
  }, [router])

  const filteredFAQ = faqData.filter(faq => {
    const matchesSearch = faq.question.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         faq.answer.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         faq.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()))
    
    const matchesCategory = selectedCategory === 'all' || faq.category === selectedCategory
    
    return matchesSearch && matchesCategory
  })

  const toggleFAQ = (id: string) => {
    setExpandedFAQ(expandedFAQ === id ? null : id)
  }

  const handleSubmitTicket = () => {
    if (!newTicket.subject || !newTicket.description || !newTicket.category) {
      toast.error('Please fill in all required fields')
      return
    }

    const ticket: SupportTicket = {
      id: Date.now().toString(),
      subject: newTicket.subject,
      description: newTicket.description,
      category: newTicket.category,
      priority: newTicket.priority,
      status: 'open',
      created_at: new Date(),
      updated_at: new Date()
    }

    setTickets(prev => [ticket, ...prev])
    setNewTicket({ subject: '', description: '', category: '', priority: 'medium' })
    setShowTicketForm(false)
    toast.success('Support ticket created successfully')
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'open':
        return 'bg-blue-100 text-blue-800'
      case 'in_progress':
        return 'bg-yellow-100 text-yellow-800'
      case 'resolved':
        return 'bg-green-100 text-green-800'
      case 'closed':
        return 'bg-gray-100 text-gray-800'
      default:
        return 'bg-gray-100 text-gray-800'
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

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 flex items-center justify-center">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-blue-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-blue-700 text-lg font-medium">Loading support center...</p>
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
                <h1 className="text-2xl font-bold text-gray-900">Support Center</h1>
                <p className="text-gray-600">Get help and find answers to your questions</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Button variant="outline" onClick={() => setShowTicketForm(true)}>
                <MessageSquareIcon className="w-4 h-4 mr-2" />
                New Ticket
              </Button>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-6 py-8">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="help">Help & FAQ</TabsTrigger>
            <TabsTrigger value="contact">Contact Us</TabsTrigger>
            <TabsTrigger value="tickets">My Tickets</TabsTrigger>
            <TabsTrigger value="resources">Resources</TabsTrigger>
          </TabsList>

          {/* Help & FAQ Tab */}
          <TabsContent value="help" className="space-y-6">
            <Card className="bg-white/80 backdrop-blur-sm border-0">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <HelpCircle className="w-5 h-5 text-blue-500" />
                  Frequently Asked Questions
                </CardTitle>
                <CardDescription>
                  Find answers to common questions about our services
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {/* Search and Filter */}
                <div className="flex gap-4">
                  <div className="flex-1 relative">
                    <SearchIcon className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                    <Input
                      placeholder="Search FAQ..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="pl-10"
                    />
                  </div>
                  <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                    <SelectTrigger className="w-48">
                      <SelectValue placeholder="All Categories" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Categories</SelectItem>
                      <SelectItem value="appointments">Appointments</SelectItem>
                      <SelectItem value="records">Health Records</SelectItem>
                      <SelectItem value="medications">Medications</SelectItem>
                      <SelectItem value="privacy">Privacy & Security</SelectItem>
                      <SelectItem value="emergency">Emergency</SelectItem>
                      <SelectItem value="profile">Profile</SelectItem>
                      <SelectItem value="billing">Billing</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                {/* FAQ List */}
                <div className="space-y-3">
                  {filteredFAQ.length === 0 ? (
                    <div className="text-center py-8">
                      <HelpCircle className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                      <h3 className="text-lg font-medium text-gray-900 mb-2">No questions found</h3>
                      <p className="text-gray-500">Try adjusting your search terms or category filter</p>
                    </div>
                  ) : (
                    filteredFAQ.map((faq) => (
                      <motion.div
                        key={faq.id}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="border border-gray-200 rounded-lg"
                      >
                        <button
                          className="w-full p-4 text-left hover:bg-gray-50 transition-colors"
                          onClick={() => toggleFAQ(faq.id)}
                        >
                          <div className="flex items-center justify-between">
                            <h3 className="font-medium text-gray-900">{faq.question}</h3>
                            {expandedFAQ === faq.id ? (
                              <ChevronDownIcon className="w-5 h-5 text-gray-500" />
                            ) : (
                              <ChevronRightIcon className="w-5 h-5 text-gray-500" />
                            )}
                          </div>
                          <div className="flex items-center gap-2 mt-2">
                            <Badge variant="outline" className="text-xs">
                              {faq.category}
                            </Badge>
                            {faq.tags.slice(0, 2).map((tag, index) => (
                              <Badge key={index} variant="secondary" className="text-xs">
                                {tag}
                              </Badge>
                            ))}
                          </div>
                        </button>
                        {expandedFAQ === faq.id && (
                          <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            exit={{ opacity: 0, height: 0 }}
                            className="px-4 pb-4"
                          >
                            <div className="pt-4 border-t border-gray-200">
                              <p className="text-gray-700 leading-relaxed">{faq.answer}</p>
                              <div className="flex items-center gap-2 mt-3">
                                <span className="text-sm text-gray-500">Was this helpful?</span>
                                <Button size="sm" variant="outline">
                                  <CheckCircleIcon className="w-4 h-4 mr-1" />
                                  Yes
                                </Button>
                                <Button size="sm" variant="outline">
                                  <AlertCircleIcon className="w-4 h-4 mr-1" />
                                  No
                                </Button>
                              </div>
                            </div>
                          </motion.div>
                        )}
                      </motion.div>
                    ))
                  )}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Contact Us Tab */}
          <TabsContent value="contact" className="space-y-6">
            <div className="grid lg:grid-cols-2 gap-6">
              {/* Contact Methods */}
              <Card className="bg-white/80 backdrop-blur-sm border-0">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <MessageCircle className="w-5 h-5 text-blue-500" />
                    Contact Methods
                  </CardTitle>
                  <CardDescription>
                    Choose the best way to reach our support team
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  {contactMethods.map((method, index) => (
                    <motion.div
                      key={method.type}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.1 }}
                      className="p-4 border border-gray-200 rounded-lg hover:shadow-md transition-shadow"
                    >
                      <div className="flex items-start gap-4">
                        <div className="flex-shrink-0">
                          {method.icon}
                        </div>
                        <div className="flex-1">
                          <h3 className="font-medium text-gray-900">{method.title}</h3>
                          <p className="text-sm text-gray-600 mt-1">{method.description}</p>
                          <div className="flex items-center gap-4 mt-2">
                            <span className="text-sm font-medium text-blue-600">{method.value}</span>
                            {method.available_hours && (
                              <span className="text-xs text-gray-500">
                                <ClockIcon className="w-3 h-3 inline mr-1" />
                                {method.available_hours}
                              </span>
                            )}
                          </div>
                          {method.response_time && (
                            <p className="text-xs text-gray-500 mt-1">
                              Response time: {method.response_time}
                            </p>
                          )}
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </CardContent>
              </Card>

              {/* Quick Contact Form */}
              <Card className="bg-white/80 backdrop-blur-sm border-0">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Send className="w-5 h-5 text-green-500" />
                    Quick Message
                  </CardTitle>
                  <CardDescription>
                    Send us a quick message and we'll get back to you
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <Label htmlFor="name">Name</Label>
                    <Input id="name" placeholder="Your full name" />
                  </div>
                  <div>
                    <Label htmlFor="email">Email</Label>
                    <Input id="email" type="email" placeholder="your.email@example.com" />
                  </div>
                  <div>
                    <Label htmlFor="subject">Subject</Label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Select a topic" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="general">General Inquiry</SelectItem>
                        <SelectItem value="technical">Technical Issue</SelectItem>
                        <SelectItem value="billing">Billing Question</SelectItem>
                        <SelectItem value="appointment">Appointment Help</SelectItem>
                        <SelectItem value="feedback">Feedback</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label htmlFor="message">Message</Label>
                    <Textarea
                      id="message"
                      placeholder="Describe your issue or question..."
                      rows={4}
                    />
                  </div>
                  <Button className="w-full">
                    <Send className="w-4 h-4 mr-2" />
                    Send Message
                  </Button>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* My Tickets Tab */}
          <TabsContent value="tickets" className="space-y-6">
            <Card className="bg-white/80 backdrop-blur-sm border-0">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle className="flex items-center gap-2">
                      <MessageSquareIcon className="w-5 h-5 text-blue-500" />
                      My Support Tickets
                    </CardTitle>
                    <CardDescription>
                      Track the status of your support requests
                    </CardDescription>
                  </div>
                  <Button onClick={() => setShowTicketForm(true)}>
                    <MessageSquareIcon className="w-4 h-4 mr-2" />
                    New Ticket
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                {tickets.length === 0 ? (
                  <div className="text-center py-8">
                    <MessageSquareIcon className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                    <h3 className="text-lg font-medium text-gray-900 mb-2">No support tickets</h3>
                    <p className="text-gray-500">Create a new ticket if you need help</p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {tickets.map((ticket) => (
                      <motion.div
                        key={ticket.id}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="p-4 border border-gray-200 rounded-lg hover:shadow-md transition-shadow"
                      >
                        <div className="flex items-start justify-between">
                          <div className="flex-1">
                            <div className="flex items-center gap-2 mb-2">
                              <h3 className="font-medium text-gray-900">{ticket.subject}</h3>
                              <Badge className={getStatusColor(ticket.status)}>
                                {ticket.status.replace('_', ' ')}
                              </Badge>
                              <Badge className={getPriorityColor(ticket.priority)}>
                                {ticket.priority}
                              </Badge>
                            </div>
                            <p className="text-sm text-gray-600 mb-2">{ticket.description}</p>
                            <div className="flex items-center gap-4 text-xs text-gray-500">
                              <span>Created: {ticket.created_at.toLocaleDateString()}</span>
                              <span>Updated: {ticket.updated_at.toLocaleDateString()}</span>
                              {ticket.assigned_to && (
                                <span>Assigned to: {ticket.assigned_to}</span>
                              )}
                            </div>
                          </div>
                          <Button variant="outline" size="sm">
                            View Details
                          </Button>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          {/* Resources Tab */}
          <TabsContent value="resources" className="space-y-6">
            <div className="grid lg:grid-cols-3 gap-6">
              {/* User Guides */}
              <Card className="bg-white/80 backdrop-blur-sm border-0">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <BookOpen className="w-5 h-5 text-blue-500" />
                    User Guides
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <Button variant="outline" className="w-full justify-start">
                    <FileText className="w-4 h-4 mr-2" />
                    Getting Started Guide
                  </Button>
                  <Button variant="outline" className="w-full justify-start">
                    <Calendar className="w-4 h-4 mr-2" />
                    Appointment Booking Guide
                  </Button>
                  <Button variant="outline" className="w-full justify-start">
                    <Shield className="w-4 h-4 mr-2" />
                    Privacy & Security Guide
                  </Button>
                  <Button variant="outline" className="w-full justify-start">
                    <Smartphone className="w-4 h-4 mr-2" />
                    Mobile App Guide
                  </Button>
                </CardContent>
              </Card>

              {/* Video Tutorials */}
              <Card className="bg-white/80 backdrop-blur-sm border-0">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Video className="w-5 h-5 text-green-500" />
                    Video Tutorials
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <Button variant="outline" className="w-full justify-start">
                    <VideoIcon className="w-4 h-4 mr-2" />
                    How to Book Appointments
                  </Button>
                  <Button variant="outline" className="w-full justify-start">
                    <VideoIcon className="w-4 h-4 mr-2" />
                    Managing Health Records
                  </Button>
                  <Button variant="outline" className="w-full justify-start">
                    <VideoIcon className="w-4 h-4 mr-2" />
                    Using the Chatbot
                  </Button>
                  <Button variant="outline" className="w-full justify-start">
                    <VideoIcon className="w-4 h-4 mr-2" />
                    Emergency Features
                  </Button>
                </CardContent>
              </Card>

              {/* Community & Support */}
              <Card className="bg-white/80 backdrop-blur-sm border-0">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Users className="w-5 h-5 text-purple-500" />
                    Community & Support
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <Button variant="outline" className="w-full justify-start">
                    <Globe className="w-4 h-4 mr-2" />
                    Community Forum
                  </Button>
                  <Button variant="outline" className="w-full justify-start">
                    <Headphones className="w-4 h-4 mr-2" />
                    Live Chat Support
                  </Button>
                  <Button variant="outline" className="w-full justify-start">
                    <LifeBuoy className="w-4 h-4 mr-2" />
                    Knowledge Base
                  </Button>
                  <Button variant="outline" className="w-full justify-start">
                    <Star className="w-4 h-4 mr-2" />
                    Feature Requests
                  </Button>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </div>

      {/* New Ticket Modal */}
      {showTicketForm && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white rounded-lg p-6 w-full max-w-md mx-4"
          >
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-semibold">Create Support Ticket</h2>
              <Button variant="ghost" size="sm" onClick={() => setShowTicketForm(false)}>
                <X className="w-4 h-4" />
              </Button>
            </div>
            
            <div className="space-y-4">
              <div>
                <Label htmlFor="ticket-subject">Subject</Label>
                <Input
                  id="ticket-subject"
                  value={newTicket.subject}
                  onChange={(e) => setNewTicket(prev => ({ ...prev, subject: e.target.value }))}
                  placeholder="Brief description of your issue"
                />
              </div>
              
              <div>
                <Label htmlFor="ticket-category">Category</Label>
                <Select value={newTicket.category} onValueChange={(value) => setNewTicket(prev => ({ ...prev, category: value }))}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select category" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="technical">Technical Issue</SelectItem>
                    <SelectItem value="appointments">Appointments</SelectItem>
                    <SelectItem value="billing">Billing</SelectItem>
                    <SelectItem value="privacy">Privacy & Security</SelectItem>
                    <SelectItem value="general">General Inquiry</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              
              <div>
                <Label htmlFor="ticket-priority">Priority</Label>
                <Select value={newTicket.priority} onValueChange={(value: any) => setNewTicket(prev => ({ ...prev, priority: value }))}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="low">Low</SelectItem>
                    <SelectItem value="medium">Medium</SelectItem>
                    <SelectItem value="high">High</SelectItem>
                    <SelectItem value="urgent">Urgent</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              
              <div>
                <Label htmlFor="ticket-description">Description</Label>
                <Textarea
                  id="ticket-description"
                  value={newTicket.description}
                  onChange={(e) => setNewTicket(prev => ({ ...prev, description: e.target.value }))}
                  placeholder="Please provide detailed information about your issue..."
                  rows={4}
                />
              </div>
              
              <div className="flex gap-2">
                <Button variant="outline" onClick={() => setShowTicketForm(false)} className="flex-1">
                  Cancel
                </Button>
                <Button onClick={handleSubmitTicket} className="flex-1">
                  <Send className="w-4 h-4 mr-2" />
                  Submit Ticket
                </Button>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </div>
  )
} 