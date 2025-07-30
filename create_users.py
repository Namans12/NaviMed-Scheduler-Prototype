#!/usr/bin/env python3
"""
Script to create test users for the Smart Patient Appointment Scheduling System
"""
import requests
import json
from datetime import datetime

# Backend API base URL
BASE_URL = "http://localhost:8000"

def create_test_users():
    """Create test users for different roles"""
    
    # Test users data
    test_users = [
        {
            "name": "Admin User",
            "age": 35,
            "gender": "Male",
            "phone": "+1234567890",
            "email": "admin@clinic.com",
            "no_show_probability": 0.05,
            "role": "admin"
        },
        {
            "name": "Dr. John Smith",
            "age": 42,
            "gender": "Male", 
            "phone": "+1234567891",
            "email": "dr.smith@clinic.com",
            "no_show_probability": 0.02,
            "role": "doctor"
        },
        {
            "name": "Dr. Sarah Johnson",
            "age": 38,
            "gender": "Female",
            "phone": "+1234567892", 
            "email": "dr.johnson@clinic.com",
            "no_show_probability": 0.03,
            "role": "doctor"
        },
        {
            "name": "Jane Doe",
            "age": 28,
            "gender": "Female",
            "phone": "+1234567893",
            "email": "jane.doe@email.com",
            "no_show_probability": 0.15,
            "role": "patient"
        },
        {
            "name": "Bob Wilson",
            "age": 45,
            "gender": "Male",
            "phone": "+1234567894",
            "email": "bob.wilson@email.com", 
            "no_show_probability": 0.12,
            "role": "patient"
        }
    ]
    
    print("Creating test users...")
    
    for user_data in test_users:
        try:
            # Create patient (all users are patients in the current system)
            patient_data = {
                "name": user_data["name"],
                "age": user_data["age"],
                "gender": user_data["gender"],
                "phone": user_data["phone"],
                "email": user_data["email"],
                "no_show_probability": user_data["no_show_probability"]
            }
            
            response = requests.post(f"{BASE_URL}/patients/", json=patient_data)
            
            if response.status_code == 201:
                patient = response.json()
                print(f"✅ Created {user_data['role']}: {user_data['name']} (ID: {patient['id']})")
                
                # If it's a doctor, also create doctor record
                if user_data["role"] == "doctor":
                    doctor_data = {
                        "name": user_data["name"],
                        "specialty": "general",
                        "emergency_capable": True,
                        "max_patients_per_day": 20,
                        "working_hours_start": "09:00:00",
                        "working_hours_end": "17:00:00",
                        "is_active": True
                    }
                    
                    doctor_response = requests.post(f"{BASE_URL}/doctors/", json=doctor_data)
                    if doctor_response.status_code == 201:
                        doctor = doctor_response.json()
                        print(f"   └─ Created doctor record (ID: {doctor['id']})")
                    else:
                        print(f"   └─ Failed to create doctor record: {doctor_response.text}")
                        
            else:
                print(f"❌ Failed to create {user_data['role']}: {user_data['name']} - {response.text}")
                
        except Exception as e:
            print(f"❌ Error creating {user_data['role']}: {user_data['name']} - {str(e)}")
    
    print("\n" + "="*50)
    print("TEST USER CREDENTIALS:")
    print("="*50)
    print("For frontend testing, use these credentials:")
    print()
    print("ADMIN:")
    print("  Email: admin@clinic.com")
    print("  Password: admin123")
    print()
    print("DOCTOR:")
    print("  Email: dr.smith@clinic.com") 
    print("  Password: doctor123")
    print()
    print("PATIENT:")
    print("  Email: jane.doe@email.com")
    print("  Password: patient123")
    print()
    print("Note: The current system uses mock authentication.")
    print("These credentials will work in the frontend login form.")

if __name__ == "__main__":
    create_test_users() 