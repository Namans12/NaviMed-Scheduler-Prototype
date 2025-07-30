@echo off
echo Starting NaviMed Healthcare Backend...
echo.

cd /d "C:\Users\naman\Desktop\Capstone"

echo Checking Python installation...
python --version
if %errorlevel% neq 0 (
    echo Python is not installed or not in PATH
    pause
    exit /b 1
)

echo.
echo Installing/updating dependencies...
pip install -r requirements.txt

echo.
echo Starting FastAPI backend server...
echo Backend will be available at: http://localhost:8000
echo API documentation at: http://localhost:8000/docs
echo.

cd backend
python -m uvicorn main:app --reload --host 0.0.0.0 --port 8000

pause
