#!/usr/bin/env python3
"""
Script to run the FastAPI backend server for the Smart Patient Appointment Scheduling System
"""

import uvicorn
import sys
import os

# Add current directory to Python path
sys.path.append(os.path.dirname(os.path.abspath(__file__)))

def main():
    """Run the FastAPI server"""
    try:
        print("Starting Smart Patient Appointment Scheduling System Backend...")
        print("RL Model: Loading...")
        
        # Run the server
        uvicorn.run(
            "backend.main:app",
            host="0.0.0.0",
            port=8000,
            reload=True,  # Enable auto-reload for development
            log_level="info"
        )
        
    except KeyboardInterrupt:
        print("\nServer stopped by user")
    except Exception as e:
        print(f"Error starting server: {e}")
        sys.exit(1)

if __name__ == "__main__":
    main() 