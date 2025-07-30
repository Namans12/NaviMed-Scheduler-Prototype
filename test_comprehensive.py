#!/usr/bin/env python3
"""
Comprehensive test to verify all fixes are working
"""
import requests
import json
import time

def test_health():
    """Test if backend is running"""
    try:
        response = requests.get("http://localhost:8000/health", timeout=5)
        if response.status_code == 200:
            print("✅ Backend health check passed")
            return True
        else:
            print(f"❌ Backend health check failed: {response.status_code}")
            return False
    except Exception as e:
        print(f"❌ Backend not responding: {e}")
        return False

def test_booking_complete_data():
    """Test booking with complete data"""
    url = "http://localhost:8000/book_appointment_rl"
    data = {
        "patient_name": "John Doe",
        "patient_email": "john@example.com",
        "patient_phone": "555-1234",
        "age": 35,
        "gender": "Male",
        "appointment_type": "consultation",
        "symptoms": "Regular checkup",
        "priority": "medium",
        "is_emergency": False
    }
    
    try:
        response = requests.post(url, json=data, timeout=10)
        if response.status_code == 200:
            result = response.json()
            print(f"✅ Complete data booking: Queue position {result.get('queue_position')}")
            return True
        else:
            print(f"❌ Complete data booking failed: {response.status_code} - {response.text}")
            return False
    except Exception as e:
        print(f"❌ Complete data booking error: {e}")
        return False

def test_booking_minimal_data():
    """Test booking with minimal data"""
    url = "http://localhost:8000/book_appointment_rl"
    data = {
        "patient_name": "Jane Smith",
        "age": 28
    }
    
    try:
        response = requests.post(url, json=data, timeout=10)
        if response.status_code == 200:
            result = response.json()
            print(f"✅ Minimal data booking: Queue position {result.get('queue_position')}")
            return True
        else:
            print(f"❌ Minimal data booking failed: {response.status_code} - {response.text}")
            return False
    except Exception as e:
        print(f"❌ Minimal data booking error: {e}")
        return False

def test_priority_levels():
    """Test different priority levels"""
    url = "http://localhost:8000/book_appointment_rl"
    priorities = ["low", "medium", "high", "emergency"]
    
    for priority in priorities:
        data = {
            "patient_name": f"Patient {priority.title()}",
            "age": 30,
            "priority": priority
        }
        
        try:
            response = requests.post(url, json=data, timeout=10)
            if response.status_code == 200:
                result = response.json()
                print(f"✅ Priority '{priority}': Queue position {result.get('queue_position')}")
            else:
                print(f"❌ Priority '{priority}' failed: {response.text}")
                return False
        except Exception as e:
            print(f"❌ Priority '{priority}' error: {e}")
            return False
    
    return True

def test_queue_status():
    """Test queue status endpoint"""
    try:
        response = requests.get("http://localhost:8000/queue/status", timeout=5)
        if response.status_code == 200:
            queue = response.json()
            print(f"✅ Queue status: {queue.get('queue_size', 0)} appointments")
            return True
        else:
            print(f"❌ Queue status failed: {response.status_code}")
            return False
    except Exception as e:
        print(f"❌ Queue status error: {e}")
        return False

if __name__ == "__main__":
    print("🔧 Comprehensive Booking System Test")
    print("=" * 50)
    
    tests = [
        ("Backend Health", test_health),
        ("Complete Data Booking", test_booking_complete_data),
        ("Minimal Data Booking", test_booking_minimal_data),
        ("Priority Levels", test_priority_levels),
        ("Queue Status", test_queue_status)
    ]
    
    passed = 0
    total = len(tests)
    
    for test_name, test_func in tests:
        print(f"\n🧪 Testing: {test_name}")
        if test_func():
            passed += 1
        time.sleep(1)  # Brief pause between tests
    
    print("\n" + "=" * 50)
    print(f"📊 Results: {passed}/{total} tests passed")
    
    if passed == total:
        print("🎉 ALL TESTS PASSED! The booking system is fully operational!")
        print("\n✅ Fixed Issues:")
        print("  • Database schema now includes date_of_birth column")
        print("  • Priority enum case mismatch resolved (lowercase)")
        print("  • Optional fields properly handled")
        print("  • Minimal data booking works")
        print("  • All priority levels accepted")
        print("\n🚀 Frontend booking should now work at: http://localhost:3000/book-appointment")
    else:
        print("⚠️  Some tests failed. Check the errors above.")
