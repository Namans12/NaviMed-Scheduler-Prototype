# NaviMed Healthcare System - Quick Start Guide

## Backend Server Not Running?

If you see "Backend Server: Offline" in the admin dashboard, follow these steps:

### Method 1: Using the Startup Script (Recommended)
1. Open **Command Prompt as Administrator**
2. Navigate to the project folder:
   ```cmd
   cd C:\Users\naman\Desktop\Capstone
   ```
3. Run the startup script:
   ```cmd
   start_backend.bat
   ```
4. Wait for "Application startup complete" message
5. The backend will be available at http://localhost:8000

### Method 2: Manual Start
1. Open **Command Prompt as Administrator**
2. Navigate to the project folder:
   ```cmd
   cd C:\Users\naman\Desktop\Capstone
   ```
3. Install dependencies (first time only):
   ```cmd
   pip install -r requirements.txt
   ```
4. Start the backend server:
   ```cmd
   cd backend
   python -m uvicorn main:app --reload --host 0.0.0.0 --port 8000
   ```

### Method 3: PowerShell (Alternative)
```powershell
cd "C:\Users\naman\Desktop\Capstone\backend"
python -m uvicorn main:app --reload
```

## Frontend (Next.js)
The frontend should already be running. If not:
```cmd
cd C:\Users\naman\Desktop\Capstone\frontend
npm run dev
```

## System Access
- **Frontend:** http://localhost:3000
- **Backend API:** http://localhost:8000
- **API Documentation:** http://localhost:8000/docs
- **Admin Dashboard:** http://localhost:3000/admin-dashboard

## Default Login Credentials
- **Admin Email:** admin@navimed.com
- **Password:** admin123

## Features Fixed
✅ Backend status indicator  
✅ Patient creation endpoint  
✅ Real-time queue updates  
✅ RL-based queue optimization  
✅ Emergency reordering  
✅ Error handling for network issues  

## Troubleshooting
1. **Port 8000 already in use:** 
   - Kill any existing Python processes
   - Use a different port: `uvicorn main:app --port 8001`

2. **Module not found errors:**
   - Make sure you're in the backend directory
   - Install requirements: `pip install -r requirements.txt`

3. **Database errors:**
   - Database will be created automatically on first run
   - Check if `patient_scheduling.db` exists in backend folder

4. **Frontend connection errors:**
   - Verify backend is running on port 8000
   - Check firewall/antivirus settings
   - Try refreshing the page after backend starts
