#!/usr/bin/env python3
"""
Test script to verify the RL booking endpoint fix
"""
import requests
import json

def test_rl_booking():
    url = "http://localhost:8000/book_appointment_rl"
    
    # Test data that matches what the frontend sends
    test_data = {
        "patient_name": "Test Patient",
        "patient_email": "test@example.com",
        "patient_phone": "555-1234",
        "age": 30,
        "gender": "Male",
        "date_of_birth": "1994-01-01",
        "appointment_type": "consultation",
        "symptoms": "Headache",
        "priority": "medium",
        "is_emergency": False,
        "preferred_doctor_id": None,
        "notes": "Test booking"
    }
    
    print("Testing RL booking endpoint...")
    print(f"Sending data: {json.dumps(test_data, indent=2)}")
    
    try:
        response = requests.post(url, json=test_data)
        print(f"\nResponse Status: {response.status_code}")
        print(f"Response Content: {response.text}")
        
        if response.status_code == 200:
            print("✅ SUCCESS: RL booking endpoint is working!")
            return True
        else:
            print("❌ FAILED: Backend returned error")
            return False
            
    except requests.exceptions.ConnectionError:
        print("❌ FAILED: Cannot connect to backend. Make sure it's running on localhost:8000")
        return False
    except Exception as e:
        print(f"❌ FAILED: Unexpected error: {e}")
        return False

def test_minimal_data():
    """Test with minimal required data (only name and age)"""
    url = "http://localhost:8000/book_appointment_rl"
    
    minimal_data = {
        "patient_name": "Minimal Test",
        "age": 25
    }
    
    print("\n" + "="*50)
    print("Testing with minimal data (name + age only)...")
    print(f"Sending data: {json.dumps(minimal_data, indent=2)}")
    
    try:
        response = requests.post(url, json=minimal_data)
        print(f"\nResponse Status: {response.status_code}")
        print(f"Response Content: {response.text}")
        
        if response.status_code == 200:
            print("✅ SUCCESS: Minimal data booking works!")
            return True
        else:
            print("❌ FAILED: Backend returned error for minimal data")
            return False
            
    except Exception as e:
        print(f"❌ FAILED: Error with minimal data: {e}")
        return False

if __name__ == "__main__":
    print("🔧 Testing RL Booking Endpoint Fixes\n")
    
    success1 = test_rl_booking()
    success2 = test_minimal_data()
    
    print("\n" + "="*50)
    if success1 and success2:
        print("🎉 ALL TESTS PASSED! The booking endpoint is fixed!")
    else:
        print("⚠️  Some tests failed. Check the errors above.")
    
    print("\nNow try booking from the frontend at: http://localhost:3000/book-appointment")
