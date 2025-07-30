"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Users, Calendar, Clock, UserCheck, AlertCircle, Activity } from "lucide-react"
import { toast } from "react-hot-toast"

interface QueueData {
  queue_summary: {
    total_patients: number
    scheduled_patients: number
    waiting_patients: number
    total_doctors: number
    total_appointments: number
    emergency_cases: number
  }
  patient_queue: Array<{
    id: number
    name: string
    age: number
    conditions: string
    risk_level: string
    no_show_probability: number
    status: string
    appointments: Array<{
      id: number
      date: string
      time: string
      type: string
      priority: string
      doctor_name: string
      doctor_specialty: string
    }>
  }>
  doctor_availability: Array<{
    id: number
    name: string
    specialty: string
    department: string
    current_load: number
    max_capacity: number
    availability_status: string
    working_hours: string
    emergency_capable: boolean
    rating: number
  }>
  scheduling_metrics: {
    average_wait_time: string
    appointment_completion_rate: string
    no_show_rate: string
    emergency_response_time: string
  }
}

export default function QueuePage() {
  const [queueData, setQueueData] = useState<QueueData | null>(null)
  const [loading, setLoading] = useState(true)
  const [assigning, setAssigning] = useState(false)

  const fetchQueueData = async () => {
    try {
      const token = localStorage.getItem("token")
      if (!token) return

      const response = await fetch("http://localhost:8000/queue/status", {
        headers: {
          "Authorization": `Bearer ${token}`,
          "Content-Type": "application/json"
        }
      })

      if (response.ok) {
        const data = await response.json()
        setQueueData(data)
      } else {
        toast.error("Failed to fetch queue data")
      }
    } catch (error) {
      console.error("Error fetching queue data:", error)
      toast.error("Error fetching queue data")
    } finally {
      setLoading(false)
    }
  }

  const assignNextPatient = async () => {
    setAssigning(true)
    try {
      const token = localStorage.getItem("token")
      if (!token) return

      const response = await fetch("http://localhost:8000/queue/assign-next", {
        method: "POST",
        headers: {
          "Authorization": `Bearer ${token}`,
          "Content-Type": "application/json"
        }
      })

      const result = await response.json()
      
      if (response.ok) {
        if (result.status === "success") {
          toast.success(`✅ ${result.message}`)
          fetchQueueData() // Refresh the queue data
        } else if (result.status === "no_waiting_patients") {
          toast.success("🎉 No patients waiting in queue!")
        } else {
          toast.error(result.message)
        }
      } else {
        toast.error("Failed to assign patient")
      }
    } catch (error) {
      console.error("Error assigning patient:", error)
      toast.error("Error assigning patient")
    } finally {
      setAssigning(false)
    }
  }

  useEffect(() => {
    fetchQueueData()
    // Refresh every 30 seconds
    const interval = setInterval(fetchQueueData, 30000)
    return () => clearInterval(interval)
  }, [])

  const getRiskColor = (risk_level: string) => {
    switch (risk_level) {
      case "high": return "bg-red-100 text-red-800"
      case "medium": return "bg-yellow-100 text-yellow-800"
      default: return "bg-green-100 text-green-800"
    }
  }

  const getAvailabilityColor = (status: string) => {
    switch (status) {
      case "busy": return "bg-red-100 text-red-800"
      case "moderate": return "bg-yellow-100 text-yellow-800"
      default: return "bg-green-100 text-green-800"
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
      </div>
    )
  }

  if (!queueData) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900">Queue Management</h1>
          <p className="text-gray-600">Unable to load queue data</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">🏥 Patient Queue Management</h1>
          <p className="text-gray-600">AI-powered patient scheduling and queue optimization</p>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Patients</CardTitle>
              <Users className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{queueData.queue_summary.total_patients}</div>
              <p className="text-xs text-muted-foreground">
                {queueData.queue_summary.waiting_patients} waiting
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Scheduled Today</CardTitle>
              <Calendar className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{queueData.queue_summary.scheduled_patients}</div>
              <p className="text-xs text-muted-foreground">
                {queueData.queue_summary.total_appointments} appointments
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Available Doctors</CardTitle>
              <UserCheck className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{queueData.queue_summary.total_doctors}</div>
              <p className="text-xs text-muted-foreground">
                On duty today
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Emergency Cases</CardTitle>
              <AlertCircle className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-red-600">{queueData.queue_summary.emergency_cases}</div>
              <p className="text-xs text-muted-foreground">
                Urgent priority
              </p>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Patient Queue */}
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <div>
                <CardTitle>Patient Queue</CardTitle>
                <CardDescription>Current patient scheduling status</CardDescription>
              </div>
              <Button 
                onClick={assignNextPatient} 
                disabled={assigning || queueData.queue_summary.waiting_patients === 0}
                className="bg-primary hover:bg-primary/90"
              >
                {assigning ? (
                  <>
                    <Clock className="mr-2 h-4 w-4 animate-spin" />
                    Assigning...
                  </>
                ) : (
                  <>
                    <Activity className="mr-2 h-4 w-4" />
                    Assign Next Patient
                  </>
                )}
              </Button>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {queueData.patient_queue.map((patient) => (
                  <div key={patient.id} className="flex items-center justify-between p-4 border rounded-lg">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <h3 className="font-medium">{patient.name}</h3>
                        <Badge className={getRiskColor(patient.risk_level)}>
                          {patient.risk_level} risk
                        </Badge>
                        <Badge variant={patient.status === "scheduled" ? "default" : "secondary"}>
                          {patient.status}
                        </Badge>
                      </div>
                      <p className="text-sm text-gray-600">
                        Age: {patient.age} | Conditions: {patient.conditions || "None"}
                      </p>
                      <p className="text-xs text-gray-500">
                        No-show probability: {(patient.no_show_probability * 100).toFixed(1)}%
                      </p>
                      {patient.appointments.length > 0 && (
                        <div className="mt-2">
                          {patient.appointments.map((apt) => (
                            <div key={apt.id} className="text-sm text-blue-600">
                              📅 {apt.date} at {apt.time} with {apt.doctor_name}
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Doctor Availability */}
          <Card>
            <CardHeader>
              <CardTitle>Doctor Availability</CardTitle>
              <CardDescription>Current workload and capacity</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {queueData.doctor_availability.map((doctor) => (
                  <div key={doctor.id} className="p-4 border rounded-lg">
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="font-medium">{doctor.name}</h3>
                      <Badge className={getAvailabilityColor(doctor.availability_status)}>
                        {doctor.availability_status}
                      </Badge>
                    </div>
                    <p className="text-sm text-gray-600 mb-2">
                      {doctor.specialty} • {doctor.department}
                    </p>
                    <div className="flex items-center gap-4 text-xs text-gray-500 mb-2">
                      <span>⭐ {doctor.rating}</span>
                      <span>🕒 {doctor.working_hours}</span>
                      {doctor.emergency_capable && <span>🚨 Emergency</span>}
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-sm">Load:</span>
                      <Progress 
                        value={(doctor.current_load / doctor.max_capacity) * 100} 
                        className="flex-1"
                      />
                      <span className="text-sm">
                        {doctor.current_load}/{doctor.max_capacity}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Metrics */}
        <Card className="mt-8">
          <CardHeader>
            <CardTitle>📊 Scheduling Metrics</CardTitle>
            <CardDescription>Real-time performance indicators</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              <div className="text-center">
                <div className="text-2xl font-bold text-blue-600">
                  {queueData.scheduling_metrics.average_wait_time}
                </div>
                <p className="text-sm text-gray-600">Average Wait Time</p>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-green-600">
                  {queueData.scheduling_metrics.appointment_completion_rate}
                </div>
                <p className="text-sm text-gray-600">Completion Rate</p>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-orange-600">
                  {queueData.scheduling_metrics.no_show_rate}
                </div>
                <p className="text-sm text-gray-600">No-Show Rate</p>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-red-600">
                  {queueData.scheduling_metrics.emergency_response_time}
                </div>
                <p className="text-sm text-gray-600">Emergency Response</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
} 