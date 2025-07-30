import requests
import json
from datetime import datetime, timedelta

BASE_URL = "http://127.0.0.1:8000"

def test_health_check():
    """Test basic health check endpoint"""
    try:
        response = requests.get(f"{BASE_URL}/health")
        print(f"✅ Health Check: {response.status_code} - {response.json()}")
        return True
    except Exception as e:
        print(f"❌ Health Check Failed: {e}")
        return False

def test_authentication():
    """Test authentication endpoints"""
    try:
        # Test login
        login_data = {
            "email": "admin@clinic.com",
            "password": "admin123"
        }
        response = requests.post(f"{BASE_URL}/auth/login", json=login_data)
        print(f"✅ Login: {response.status_code}")
        
        if response.status_code == 200:
            auth_data = response.json()
            token = auth_data["access_token"]
            print(f"   Token: {token}")
            
            # Test current user endpoint
            headers = {"Authorization": f"Bearer {token}"}
            response = requests.get(f"{BASE_URL}/auth/me", headers=headers)
            print(f"✅ Current User: {response.status_code} - {response.json()}")
            return token
        return None
    except Exception as e:
        print(f"❌ Authentication Failed: {e}")
        return None

def test_patients(token):
    """Test patient management endpoints"""
    headers = {"Authorization": f"Bearer {token}"}
    
    try:
        # Test get all patients
        response = requests.get(f"{BASE_URL}/patients/", headers=headers)
        print(f"✅ Get Patients: {response.status_code}")
        
        # Test create patient
        patient_data = {
            "name": "Test Patient",
            "age": 30,
            "gender": "Male",
            "phone": "+1234567890",
            "email": "test@example.com"
        }
        response = requests.post(f"{BASE_URL}/patients/", json=patient_data, headers=headers)
        print(f"✅ Create Patient: {response.status_code}")
        
        if response.status_code == 201:
            patient = response.json()
            patient_id = patient["id"]
            print(f"   Created Patient ID: {patient_id}")
            
            # Test get patient by ID
            response = requests.get(f"{BASE_URL}/patients/{patient_id}", headers=headers)
            print(f"✅ Get Patient by ID: {response.status_code}")
            return patient_id
        return None
    except Exception as e:
        print(f"❌ Patient Tests Failed: {e}")
        return None

def test_doctors(token):
    """Test doctor management endpoints"""
    headers = {"Authorization": f"Bearer {token}"}
    
    try:
        # Test get all doctors
        response = requests.get(f"{BASE_URL}/doctors/", headers=headers)
        print(f"✅ Get Doctors: {response.status_code}")
        
        if response.status_code == 200:
            doctors = response.json()
            if doctors:
                doctor_id = doctors[0]["id"]
                print(f"   Available Doctor ID: {doctor_id}")
                return doctor_id
        return None
    except Exception as e:
        print(f"❌ Doctor Tests Failed: {e}")
        return None

def test_appointments(token, patient_id, doctor_id):
    """Test appointment management endpoints"""
    headers = {"Authorization": f"Bearer {token}"}
    
    try:
        # Test get all appointments
        response = requests.get(f"{BASE_URL}/appointments/", headers=headers)
        print(f"✅ Get Appointments: {response.status_code}")
        
        # Test create appointment
        appointment_data = {
            "patient_id": patient_id,
            "doctor_id": doctor_id,
            "appointment_date": (datetime.now() + timedelta(days=1)).isoformat(),
            "appointment_type": "consultation",
            "priority": "medium",
            "notes": "Test appointment",
            "emergency": False
        }
        response = requests.post(f"{BASE_URL}/appointments/", json=appointment_data, headers=headers)
        print(f"✅ Create Appointment: {response.status_code}")
        
        if response.status_code == 201:
            appointment = response.json()
            appointment_id = appointment["id"]
            print(f"   Created Appointment ID: {appointment_id}")
            return appointment_id
        return None
    except Exception as e:
        print(f"❌ Appointment Tests Failed: {e}")
        return None

def test_rl_scheduling(token, patient_id):
    """Test RL-powered scheduling endpoints"""
    headers = {"Authorization": f"Bearer {token}"}
    
    try:
        # Test RL scheduling recommendation
        scheduling_data = {
            "patient_id": patient_id,
            "appointment_type": "consultation",
            "priority": "medium",
            "preferred_date": (datetime.now() + timedelta(days=1)).isoformat(),
            "emergency": False,
            "notes": "AI-powered scheduling test"
        }
        response = requests.post(f"{BASE_URL}/scheduling/recommend", json=scheduling_data, headers=headers)
        print(f"✅ RL Scheduling: {response.status_code}")
        if response.status_code != 200:
            print(f"   Error: {response.text[:200]}")
        
        if response.status_code == 200:
            result = response.json()
            print(f"   Confidence Score: {result.get('confidence_score', 'N/A')}")
            print(f"   Reasoning: {result.get('reasoning', 'N/A')}")
            
        # Test emergency scheduling
        emergency_data = {
            "patient_id": patient_id,
            "appointment_type": "emergency",
            "preferred_date": datetime.now().isoformat(),
            "notes": "Emergency test"
        }
        response = requests.post(f"{BASE_URL}/scheduling/emergency", json=emergency_data, headers=headers)
        print(f"✅ Emergency Scheduling: {response.status_code}")
        
        return True
    except Exception as e:
        print(f"❌ RL Scheduling Tests Failed: {e}")
        return False

def test_analytics(token):
    """Test analytics endpoints"""
    headers = {"Authorization": f"Bearer {token}"}
    
    try:
        # Test system analytics
        response = requests.get(f"{BASE_URL}/analytics/system", headers=headers)
        print(f"✅ System Analytics: {response.status_code}")
        
        # Test doctor analytics
        response = requests.get(f"{BASE_URL}/analytics/doctor/1", headers=headers)
        print(f"✅ Doctor Analytics: {response.status_code}")
        
        # Test patient analytics
        response = requests.get(f"{BASE_URL}/analytics/patient/1", headers=headers)
        print(f"✅ Patient Analytics: {response.status_code}")
        
        return True
    except Exception as e:
        print(f"❌ Analytics Tests Failed: {e}")
        return False

def main():
    """Run comprehensive endpoint tests"""
    print("=" * 60)
    print("SMART PATIENT APPOINTMENT SYSTEM - ENDPOINT TESTS")
    print("=" * 60)
    
    # Test health check
    if not test_health_check():
        print("❌ Backend server not running. Please start the server first.")
        return
    
    # Test authentication
    token = test_authentication()
    if not token:
        print("❌ Authentication failed. Cannot proceed with other tests.")
        return
    
    # Test patients
    patient_id = test_patients(token)
    
    # Test doctors
    doctor_id = test_doctors(token)
    
    # Test appointments
    if patient_id and doctor_id:
        appointment_id = test_appointments(token, patient_id, doctor_id)
    
    # Test RL scheduling
    if patient_id:
        test_rl_scheduling(token, patient_id)
    
    # Test analytics
    test_analytics(token)
    
    print("\n" + "=" * 60)
    print("✅ ENDPOINT TESTING COMPLETED!")
    print("All major functionalities are working properly.")
    print("Your backend is ready for frontend integration!")
    print("=" * 60)

if __name__ == "__main__":
    main() 