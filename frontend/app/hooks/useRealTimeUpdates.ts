import { useState, useEffect, useCallback, useRef } from 'react'
import { toast } from 'react-hot-toast'
import { isEqual } from 'lodash'
import { useRouter } from 'next/navigation'

interface UseRealTimeUpdatesProps {
  endpoint: string
  interval?: number
  enabled?: boolean
}

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000'
const MAX_RETRIES = 3
const RETRY_DELAY = 2000 // 2 seconds

export function useRealTimeUpdates<T>({
  endpoint,
  interval = 30000, // 30 seconds default
  enabled = true
}: UseRealTimeUpdatesProps) {
  const [data, setData] = useState<T | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const lastFetchTime = useRef<number>(0)
  const previousData = useRef<T | null>(null)
  const retryCount = useRef<number>(0)
  const router = useRouter()

  const fetchData = useCallback(async () => {
    if (!enabled) return

    // Debounce requests - ensure at least 1 second between requests
    const now = Date.now()
    if (now - lastFetchTime.current < 1000) {
      return
    }
    lastFetchTime.current = now

    try {
      setLoading(true)
      setError(null)
      
      const token = localStorage.getItem('token')
      const user = localStorage.getItem('user')
      if (!token || !user) {
        router.push('/auth/login')
        return
      }

      const response = await fetch(`${API_URL}${endpoint}`, {
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        }
      })
      
      if (response.status === 401) {
        // Token expired or invalid
        localStorage.removeItem('token')
        localStorage.removeItem('user')
        router.push('/auth/login')
        return
      }

      if (response.status === 403) {
        // Not authorized - disable polling
        setError('You do not have permission to access this resource')
        enabled = false
        return
      }

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`)
      }
      
      const newData = await response.json()
      
      // Deep comparison of data using lodash isEqual
      if (!isEqual(newData, previousData.current)) {
        setData(newData)
        previousData.current = newData
        
        // Show toast notification for updates (except first load)
        if (data !== null) {
          toast.success('Data updated!', {
            duration: 2000,
            position: 'bottom-right'
          })
        }
      }

      // Reset retry count on successful fetch
      retryCount.current = 0
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred')
      
      // Implement retry logic
      if (retryCount.current < MAX_RETRIES) {
        retryCount.current++
        toast.error(`Failed to fetch updates. Retrying... (${retryCount.current}/${MAX_RETRIES})`, {
          duration: 2000,
          position: 'bottom-right'
        })
        setTimeout(fetchData, RETRY_DELAY)
      } else {
        toast.error('Failed to fetch updates after multiple retries', {
          duration: 3000,
          position: 'bottom-right'
        })
      }
    } finally {
      setLoading(false)
    }
  }, [endpoint, enabled, router])

  useEffect(() => {
    if (!enabled) return

    // Reset retry count when endpoint changes
    retryCount.current = 0

    // Initial fetch
    fetchData()

    // Set up polling with a minimum interval of 5 seconds
    const intervalId = setInterval(fetchData, Math.max(5000, interval))

    return () => clearInterval(intervalId)
  }, [fetchData, interval, enabled])

  return { data, loading, error, refetch: fetchData }
}

// Hook for real-time appointment updates
export function useRealTimeAppointments(userId?: number, userType?: string) {
  const [user, setUser] = useState<any>(null)

  useEffect(() => {
    const storedUser = localStorage.getItem('user')
    if (storedUser) {
      setUser(JSON.parse(storedUser))
    }
  }, [])

  const endpoint = user?.role === 'doctor' 
    ? `/appointments/doctor/${user.id}`
    : user?.role === 'patient'
    ? `/appointments/patient/${user.id}`
    : user?.role === 'admin'
    ? '/appointments'
    : null

  return useRealTimeUpdates<any[]>({
    endpoint: endpoint || '',
    interval: 15000, // 15 seconds for appointments
    enabled: !!endpoint
  })
}

// Hook for real-time system stats
export function useRealTimeStats() {
  return useRealTimeUpdates<any>({
    endpoint: '/analytics/system-stats',
    interval: 60000, // 1 minute for stats
    enabled: true
  })
} 