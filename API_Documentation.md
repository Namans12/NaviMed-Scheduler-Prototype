# Smart Patient Appointment Scheduling System - API Documentation

## Base URL
```
http://localhost:8000
```

## Authentication
The API uses mock token-based authentication. Include the token in the Authorization header:
```
Authorization: Bearer {token}
```

---

## Health & System Endpoints

### Health Check
- **GET** `/`
- **GET** `/health`
- **Description**: Check if the API is running and RL model status
- **Authentication**: None required

**Response:**
```json
{
  "message": "Smart Patient Appointment Scheduling System",
  "version": "1.0.0",
  "status": "running"
}
```

---

## Authentication Endpoints

### Login
- **POST** `/auth/login`
- **Description**: Authenticate user and get access token

**Request Body:**
```json
{
  "email": "admin@clinic.com",
  "password": "admin123"
}
```

**Response:**
```json
{
  "access_token": "mock_token_1_admin",
  "token_type": "bearer",
  "user": {
    "id": 1,
    "email": "admin@clinic.com",
    "name": "Admin User",
    "role": "admin"
  }
}
```

**Test Accounts:**
```
Admin: admin@clinic.com / admin123
Doctor: dr.smith@clinic.com / doctor123
Doctor: dr.johnson@clinic.com / doctor123
Patient: jane.doe@email.com / patient123
Patient: bob.wilson@email.com / patient123
```

### Get Current User
- **GET** `/auth/me`
- **Description**: Get current authenticated user info
- **Authentication**: Required

**Response:**
```json
{
  "id": 1,
  "email": "admin@clinic.com",
  "name": "Admin User",
  "role": "admin"
}
```

---

## Patient Management

### Create Patient
- **POST** `/patients/`
- **Description**: Create a new patient record
- **Authentication**: Required

**Request Body:**
```json
{
  "name": "John Doe",
  "age": 35,
  "gender": "Male",
  "phone": "+1234567890",
  "email": "john.doe@email.com",
  "address": "123 Main St, City, State",
  "medical_history": "Hypertension, Diabetes"
}
```

**Response:**
```json
{
  "id": 1,
  "name": "John Doe",
  "age": 35,
  "gender": "Male",
  "phone": "+1234567890",
  "email": "john.doe@email.com",
  "no_show_probability": 0.15,
  "created_at": "2024-01-15T10:30:00Z"
}
```

### Get All Patients
- **GET** `/patients/`
- **Description**: Get list of all patients with pagination
- **Authentication**: Required
- **Query Parameters**: 
  - `skip` (optional): Number of records to skip (default: 0)
  - `limit` (optional): Maximum number of records (default: 100)

**Response:**
```json
[
  {
    "id": 1,
    "name": "John Doe",
    "age": 35,
    "gender": "Male",
    "phone": "+1234567890",
    "email": "john.doe@email.com",
    "no_show_probability": 0.15,
    "created_at": "2024-01-15T10:30:00Z"
  }
]
```

### Get Patient by ID
- **GET** `/patients/{patient_id}`
- **Description**: Get specific patient by ID
- **Authentication**: Required

**Response:**
```json
{
  "id": 1,
  "name": "John Doe",
  "age": 35,
  "gender": "Male",
  "phone": "+1234567890",
  "email": "john.doe@email.com",
  "no_show_probability": 0.15,
  "created_at": "2024-01-15T10:30:00Z"
}
```

---

## Doctor Management

### Create Doctor
- **POST** `/doctors/`
- **Description**: Create a new doctor record
- **Authentication**: Required (Admin only)

**Request Body:**
```json
{
  "name": "Dr. Sarah Wilson",
  "specialty": "cardiology",
  "emergency_capable": true,
  "max_patients_per_day": 25,
  "working_hours_start": "09:00:00",
  "working_hours_end": "17:00:00"
}
```

**Specialty Options:**
- `"general"`
- `"cardiology"`
- `"oncology"`
- `"pediatrics"`
- `"emergency"`

**Response:**
```json
{
  "id": 1,
  "name": "Dr. Sarah Wilson",
  "specialty": "cardiology",
  "emergency_capable": true,
  "max_patients_per_day": 25,
  "working_hours_start": "09:00:00",
  "working_hours_end": "17:00:00",
  "is_active": true
}
```

### Get All Doctors
- **GET** `/doctors/`
- **Description**: Get list of all doctors with pagination
- **Authentication**: Required
- **Query Parameters**: 
  - `skip` (optional): Number of records to skip (default: 0)
  - `limit` (optional): Maximum number of records (default: 100)

### Get Doctors by Specialty
- **GET** `/doctors/specialty/{specialty}`
- **Description**: Get doctors filtered by specialty
- **Authentication**: Required

**Example:** `/doctors/specialty/cardiology`

---

## Appointment Management

### Create Appointment
- **POST** `/appointments/`
- **Description**: Create a new appointment
- **Authentication**: Required

**Request Body:**
```json
{
  "patient_id": 1,
  "preferred_date": "2024-01-20T14:30:00Z",
  "appointment_type": "consultation",
  "priority": "medium",
  "notes": "Regular checkup",
  "emergency": false
}
```

**Appointment Types:**
- `"consultation"`
- `"follow_up"`
- `"emergency"`
- `"specialist"`

**Priority Levels:**
- `"low"`
- `"medium"`
- `"high"`
- `"emergency"`

**Response:**
```json
{
  "id": 1,
  "patient_id": 1,
  "doctor_id": 2,
  "appointment_date": "2024-01-20T14:30:00Z",
  "appointment_type": "consultation",
  "priority": "medium",
  "status": "scheduled",
  "notes": "Regular checkup",
  "created_at": "2024-01-15T10:30:00Z"
}
```

### Get All Appointments
- **GET** `/appointments/`
- **Description**: Get list of all appointments with pagination
- **Authentication**: Required
- **Query Parameters**: 
  - `skip` (optional): Number of records to skip (default: 0)
  - `limit` (optional): Maximum number of records (default: 100)

### Get Appointments by Date
- **GET** `/appointments/date/{appointment_date}`
- **Description**: Get appointments for a specific date
- **Authentication**: Required
- **Date Format**: YYYY-MM-DD

**Example:** `/appointments/date/2024-01-20`

### Update Appointment Status
- **PATCH** `/appointments/{appointment_id}/status`
- **Description**: Update appointment status
- **Authentication**: Required

**Request Body:**
```json
{
  "status": "completed"
}
```

**Status Options:**
- `"scheduled"`
- `"completed"`
- `"cancelled"`
- `"no_show"`

---

## AI-Powered Scheduling

### Get Scheduling Recommendation
- **POST** `/scheduling/recommend`
- **Description**: Get AI-powered scheduling recommendation using RL model
- **Authentication**: Required

**Request Body:**
```json
{
  "patient_id": 1,
  "appointment_type": "consultation",
  "priority": "medium",
  "preferred_date": "2024-01-20T14:30:00Z",
  "emergency": false,
  "notes": "Regular checkup"
}
```

**Response:**
```json
{
  "appointment_id": 15,
  "doctor_id": 2,
  "appointment_date": "2024-01-20T14:30:00Z",
  "confidence_score": 0.87,
  "reasoning": "RL model recommends assigning patient to doctor 2 at slot 5 based on current clinic state and optimization goals.",
  "alternative_slots": []
}
```

### Emergency Scheduling
- **POST** `/scheduling/emergency`
- **Description**: Handle emergency scheduling with highest priority
- **Authentication**: Required

**Request Body:**
```json
{
  "patient_id": 1,
  "appointment_type": "emergency",
  "preferred_date": "2024-01-20T14:30:00Z",
  "notes": "Chest pain"
}
```

**Response:**
```json
{
  "emergency_scheduled": true,
  "recommendation": {
    "appointment_id": 16,
    "doctor_id": 3,
    "appointment_date": "2024-01-20T14:45:00Z",
    "confidence_score": 0.95,
    "reasoning": "Emergency appointment processed with high priority"
  },
  "message": "Emergency appointment processed with high priority"
}
```

---

## Analytics & Reporting

### System Analytics
- **GET** `/analytics/system`
- **Description**: Get system-wide analytics and statistics
- **Authentication**: Required (Admin only)

**Response:**
```json
{
  "total_appointments": 1250,
  "completed_appointments": 1180,
  "cancelled_appointments": 45,
  "no_show_rate": 2.0,
  "average_wait_time": 15.5,
  "doctor_workload": [
    {
      "doctor_id": 1,
      "doctor_name": "Dr. Smith",
      "appointments_count": 45,
      "completed_count": 42,
      "no_show_count": 2
    }
  ],
  "appointment_trends": [
    {
      "date": "2024-01-01",
      "appointments": 45,
      "completed": 42,
      "cancelled": 2
    }
  ],
  "appointment_types": [
    {
      "type": "General Checkup",
      "count": 450
    }
  ]
}
```

### Doctor Analytics
- **GET** `/analytics/doctor/{doctor_id}`
- **Description**: Get doctor-specific analytics
- **Authentication**: Required

**Response:**
```json
{
  "doctor_id": 1,
  "total_appointments": 45,
  "completed_appointments": 42,
  "cancelled_appointments": 2,
  "no_show_rate": 2.2,
  "average_wait_time": 12.5,
  "monthly_trends": [
    {
      "month": "Jan",
      "appointments": 45,
      "completed": 42
    }
  ],
  "appointment_types": [
    {
      "type": "General Checkup",
      "count": 20
    }
  ]
}
```

### Patient Analytics
- **GET** `/analytics/patient/{patient_id}`
- **Description**: Get patient-specific analytics
- **Authentication**: Required

**Response:**
```json
{
  "patient_id": 1,
  "total_appointments": 12,
  "completed_appointments": 10,
  "cancelled_appointments": 1,
  "upcoming_appointments": 1,
  "average_wait_time": 18.5,
  "appointment_history": [
    {
      "id": 1,
      "date": "2024-01-15",
      "time": "10:00 AM",
      "doctor_name": "Dr. Smith",
      "type": "General Checkup",
      "status": "completed"
    }
  ]
}
```

---

## User Management

### Get All Users
- **GET** `/users/`
- **Description**: Get list of all users (Admin only)
- **Authentication**: Required (Admin only)

**Response:**
```json
[
  {
    "id": 1,
    "username": "admin",
    "email": "admin@clinic.com",
    "role": "admin",
    "first_name": "Admin",
    "last_name": "User",
    "is_active": true,
    "created_at": "2024-01-01T00:00:00Z",
    "last_login": "2024-01-15T10:30:00Z"
  }
]
```

### Create User
- **POST** `/users/`
- **Description**: Create new user (Admin only)
- **Authentication**: Required (Admin only)

### Update User
- **PUT** `/users/{user_id}`
- **Description**: Update user information (Admin only)
- **Authentication**: Required (Admin only)

### Delete User
- **DELETE** `/users/{user_id}`
- **Description**: Delete user (Admin only)
- **Authentication**: Required (Admin only)

### Deactivate User
- **PATCH** `/users/{user_id}/deactivate`
- **Description**: Deactivate user account (Admin only)
- **Authentication**: Required (Admin only)

### Activate User
- **PATCH** `/users/{user_id}/activate`
- **Description**: Activate user account (Admin only)
- **Authentication**: Required (Admin only)

---

## Error Responses

All endpoints may return the following error responses:

### 400 Bad Request
```json
{
  "detail": "Invalid request data"
}
```

### 401 Unauthorized
```json
{
  "detail": "Invalid email or password"
}
```

### 404 Not Found
```json
{
  "detail": "Patient not found"
}
```

### 422 Validation Error
```json
{
  "detail": [
    {
      "loc": ["body", "email"],
      "msg": "field required",
      "type": "value_error.missing"
    }
  ]
}
```

---

## Data Models

### Patient
```typescript
interface Patient {
  id: number;
  name: string;
  age: number;
  gender: string;
  phone: string;
  email?: string;
  no_show_probability: number;
  created_at: string; // ISO datetime
}
```

### Doctor
```typescript
interface Doctor {
  id: number;
  name: string;
  specialty: "general" | "cardiology" | "oncology" | "pediatrics" | "emergency";
  emergency_capable: boolean;
  max_patients_per_day: number;
  working_hours_start: string; // HH:MM:SS
  working_hours_end: string; // HH:MM:SS
  is_active: boolean;
}
```

### Appointment
```typescript
interface Appointment {
  id: number;
  patient_id: number;
  doctor_id: number;
  appointment_date: string; // ISO datetime
  appointment_type: "consultation" | "follow_up" | "emergency" | "specialist";
  priority: "low" | "medium" | "high" | "emergency";
  status: "scheduled" | "completed" | "cancelled" | "no_show";
  notes?: string;
  created_at: string; // ISO datetime
}
```

---

## CORS Configuration
The backend is configured to accept requests from:
- `http://localhost:3000` (Frontend development server)

---

## Notes for Frontend Development

1. **Authentication**: Store the access token in localStorage or secure storage and include it in all API requests.

2. **Error Handling**: Always handle 401 errors by redirecting to login page.

3. **Date Formats**: All dates should be in ISO format (YYYY-MM-DDTHH:MM:SSZ).

4. **Role-Based Access**: 
   - Admin: Full access to all endpoints
   - Doctor: Access to appointments, patients, and their own analytics
   - Patient: Access to their own data and appointment booking

5. **Real-time Updates**: Consider implementing WebSocket or polling for real-time appointment updates.

6. **Loading States**: The RL scheduling may take 1-3 seconds, so implement proper loading indicators.

7. **Validation**: Client-side validation should match the backend validation rules.

8. **Pagination**: Most list endpoints support skip/limit pagination. 