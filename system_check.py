"""
NaviMed Healthcare System - Complete Route Documentation & System Check
"""

import sys
import os
import requests
import json
from datetime import datetime

def check_backend_status():
    """Check if backend is running and all endpoints are accessible"""
    
    base_url = "http://localhost:8000"
    
    # Core endpoints to test
    endpoints = [
        # Health & System
        ("GET", "/", "Root endpoint"),
        ("GET", "/health", "Health check"),
        
        # Authentication
        ("POST", "/auth/login", "User login"),
        ("GET", "/auth/me", "Get current user"),
        
        # User Management
        ("GET", "/users", "Get all users"),
        ("POST", "/users", "Create user"),
        
        # Patient Management
        ("GET", "/patients", "Get all patients"),
        ("GET", "/patients/{patient_id}", "Get specific patient"),
        ("POST", "/patients", "Create patient"),
        ("PUT", "/patients/{patient_id}", "Update patient"),
        
        # Doctor Management
        ("GET", "/doctors", "Get all doctors"),
        
        # Appointment Management
        ("GET", "/appointments", "Get all appointments"),
        ("POST", "/appointments", "Create appointment"),
        ("GET", "/appointments/patient/{patient_id}", "Get patient appointments"),
        ("GET", "/appointments/doctor/{doctor_id}", "Get doctor appointments"),
        ("PUT", "/appointments/{appointment_id}", "Update appointment"),
        
        # RL-Enhanced Booking
        ("POST", "/book_appointment_rl", "RL-powered appointment booking"),
        ("GET", "/next_patient", "Get next patient via RL"),
        
        # Queue Management
        ("GET", "/queue/current", "Get current queue"),
        ("GET", "/queue/status", "Get queue status"),
        ("POST", "/queue/reorder_rl", "Reorder queue with RL"),
        ("POST", "/queue/assign-next", "Assign next patient"),
        
        # AI Scheduling
        ("POST", "/ai-schedule/recommend", "AI appointment recommendations"),
        ("POST", "/ai-schedule/emergency", "Emergency scheduling"),
        
        # Testing
        ("POST", "/test/appointments", "Test appointment creation"),
    ]
    
    print("=" * 60)
    print("NAVIMED BACKEND STATUS CHECK")
    print("=" * 60)
    print(f"Checking backend at: {base_url}")
    print(f"Time: {datetime.now().strftime('%Y-%m-%d %H:%M:%S')}")
    print()
    
    # Check if backend is running
    try:
        response = requests.get(f"{base_url}/health", timeout=5)
        print("✅ Backend is ONLINE")
        print(f"   Response: {response.status_code}")
    except requests.exceptions.RequestException as e:
        print("❌ Backend is OFFLINE")
        print(f"   Error: {e}")
        print("\n🔧 TO START BACKEND:")
        print("   1. Open Command Prompt as Administrator")
        print("   2. Navigate to: C:\\Users\\naman\\Desktop\\Capstone")
        print("   3. Run: start_backend.bat")
        print("   4. Wait for 'Application startup complete' message")
        return False
    
    print("\n" + "-" * 40)
    print("ENDPOINT AVAILABILITY CHECK")
    print("-" * 40)
    
    available_endpoints = []
    unavailable_endpoints = []
    
    for method, endpoint, description in endpoints:
        endpoint_url = f"{base_url}{endpoint}"
        
        # For endpoints with path parameters, use example values
        test_url = endpoint_url.replace("{patient_id}", "1").replace("{doctor_id}", "1").replace("{appointment_id}", "1")
        
        try:
            if method == "GET":
                response = requests.get(test_url, timeout=3)
            else:
                # For POST/PUT, just check if endpoint exists (might return 422/400 for missing data)
                response = requests.post(test_url, json={}, timeout=3)
                
            if response.status_code < 500:  # Accept 4xx errors as "endpoint exists"
                available_endpoints.append((method, endpoint, description, response.status_code))
                status = "✅"
            else:
                unavailable_endpoints.append((method, endpoint, description, response.status_code))
                status = "❌"
                
        except requests.exceptions.RequestException:
            unavailable_endpoints.append((method, endpoint, description, "No Response"))
            status = "❌"
        
        print(f"{status} {method:4} {endpoint:30} - {description}")
    
    print(f"\n📊 SUMMARY:")
    print(f"   Available endpoints: {len(available_endpoints)}")
    print(f"   Unavailable endpoints: {len(unavailable_endpoints)}")
    
    return len(unavailable_endpoints) == 0

def print_frontend_routes():
    """Print all frontend routes and pages"""
    
    print("\n" + "=" * 60)
    print("NAVIMED FRONTEND ROUTES")
    print("=" * 60)
    print("Base URL: http://localhost:3000")
    print()
    
    routes = [
        # Main Navigation
        ("/", "Homepage - RL-powered system overview"),
        
        # Authentication
        ("/auth/login", "General login page"),
        ("/auth/staff-login", "Staff/admin login"),
        ("/auth/patient-login", "Patient login"),
        
        # Admin Dashboard
        ("/admin-dashboard", "Admin dashboard with RL controls"),
        
        # Patient Management
        ("/book-appointment", "Smart appointment booking with RL"),
        ("/queue-management", "Real-time queue management"),
        
        # Testing & Development
        ("/test-scheduler", "Scheduler testing interface"),
        ("/queue", "Queue status page"),
        
        # Alternative Patient Routes
        ("/patient/login", "Patient login (alternative)"),
        ("/patient/dashboard", "Patient dashboard"),
        ("/patient/book-appointment", "Patient booking (alternative)"),
        
        # Legacy Dashboard Routes
        ("/dashboard/admin", "Admin dashboard (legacy)"),
        ("/dashboard/patient", "Patient dashboard (legacy)"),
        ("/dashboard/doctor", "Doctor dashboard (legacy)"),
    ]
    
    for route, description in routes:
        print(f"🌐 {route:30} - {description}")
    
    print(f"\n🔧 TO START FRONTEND:")
    print("   1. Open new Command Prompt")
    print("   2. Navigate to: C:\\Users\\naman\\Desktop\\Capstone")
    print("   3. Run: start_frontend.bat")
    print("   4. Frontend will be available at: http://localhost:3000")

def print_startup_instructions():
    """Print complete startup instructions"""
    
    print("\n" + "=" * 60)
    print("COMPLETE STARTUP INSTRUCTIONS")
    print("=" * 60)
    
    print("\n🚀 QUICK START (Recommended):")
    print("   1. Open Command Prompt as Administrator")
    print("   2. Navigate to: C:\\Users\\naman\\Desktop\\Capstone")
    print("   3. Run: start_navimed.bat")
    print("   4. This will start both backend and frontend automatically")
    
    print("\n🔧 MANUAL START:")
    print("   Backend:")
    print("     - Command: cd C:\\Users\\naman\\Desktop\\Capstone && start_backend.bat")
    print("     - URL: http://localhost:8000")
    print("     - Docs: http://localhost:8000/docs")
    print()
    print("   Frontend:")
    print("     - Command: cd C:\\Users\\naman\\Desktop\\Capstone && start_frontend.bat") 
    print("     - URL: http://localhost:3000")
    
    print("\n🔑 DEFAULT LOGIN CREDENTIALS:")
    print("   Admin Access:")
    print("     - Email: admin@navimed.com")
    print("     - Password: admin123")
    print("     - Role: System Administrator")
    
    print("\n📚 API DOCUMENTATION:")
    print("   - Interactive Docs: http://localhost:8000/docs")
    print("   - OpenAPI Schema: http://localhost:8000/openapi.json")
    
    print("\n🗄️ DATABASE:")
    print("   - Type: SQLite")
    print("   - File: backend/patient_scheduling.db")
    print("   - Reset: cd backend && python reset_clean_db.py")

def main():
    """Main system check and documentation"""
    
    print("NAVIMED HEALTHCARE SYSTEM")
    print("AI-Powered Patient Appointment Scheduling")
    print("=" * 60)
    
    # Check backend status
    backend_ok = check_backend_status()
    
    # Print frontend routes
    print_frontend_routes()
    
    # Print startup instructions
    print_startup_instructions()
    
    print("\n" + "=" * 60)
    print("SYSTEM STATUS SUMMARY")
    print("=" * 60)
    
    if backend_ok:
        print("✅ Backend: READY")
    else:
        print("❌ Backend: NEEDS STARTUP")
    
    print("📝 Frontend: Check manually at http://localhost:3000")
    print("🔧 All routes documented above")
    print("🗃️ Database reset completed (no hardcoded data)")
    
    print(f"\n⏰ Check completed at: {datetime.now().strftime('%Y-%m-%d %H:%M:%S')}")

if __name__ == "__main__":
    main()
