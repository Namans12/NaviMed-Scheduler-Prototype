#!/usr/bin/env python3
"""
Test admin dashboard authentication fix
"""
import requests

def test_admin_auth():
    """Test admin authentication and data access"""
    
    # Step 1: Login as admin
    print("🔐 Testing admin login...")
    
    login_data = {
        'email': 'admin@navimed.com',
        'password': 'admin123'
    }
    
    try:
        login_response = requests.post('http://localhost:8000/auth/login', data=login_data)
        if login_response.status_code == 200:
            token = login_response.json()['access_token']
            print(f"✅ Admin login successful! Token: {token[:20]}...")
        else:
            print(f"❌ Admin login failed: {login_response.status_code} - {login_response.text}")
            return False
    except Exception as e:
        print(f"❌ Login error: {e}")
        return False
    
    # Step 2: Test authenticated endpoints
    headers = {'Authorization': f'Bearer {token}'}
    
    print("\n📊 Testing authenticated endpoints...")
    
    # Test patients endpoint
    try:
        patients_response = requests.get('http://localhost:8000/patients', headers=headers)
        if patients_response.status_code == 200:
            patients = patients_response.json()
            print(f"✅ Patients endpoint: {len(patients)} patients found")
        else:
            print(f"❌ Patients endpoint failed: {patients_response.status_code}")
            return False
    except Exception as e:
        print(f"❌ Patients endpoint error: {e}")
        return False
    
    # Test queue status (should work without auth too)
    try:
        queue_response = requests.get('http://localhost:8000/queue/status')
        if queue_response.status_code == 200:
            queue_data = queue_response.json()
            print(f"✅ Queue status: {queue_data.get('queue_summary', {}).get('total_patients', 0)} patients in queue")
        else:
            print(f"❌ Queue status failed: {queue_response.status_code}")
            return False
    except Exception as e:
        print(f"❌ Queue status error: {e}")
        return False
    
    return True

if __name__ == "__main__":
    print("🧪 Testing Admin Dashboard Authentication")
    print("=" * 50)
    
    if test_admin_auth():
        print("\n🎉 All authentication tests passed!")
        print("✅ Admin dashboard should now work properly")
        print("📱 Frontend should auto-login and display data")
    else:
        print("\n⚠️  Authentication tests failed")
        print("❌ Check backend logs for errors")
    
    print("\n🌐 Test admin dashboard at: http://localhost:3000/admin-dashboard")
