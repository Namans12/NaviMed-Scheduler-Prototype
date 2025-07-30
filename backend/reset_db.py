#!/usr/bin/env python3
"""
Database reset and admin user creation script
"""

import os
import sqlite3
from sqlmodel import SQLModel, create_engine, Session

def reset_database():
    """Reset database and create admin user"""
    try:
        # Remove existing database
        if os.path.exists('patient_scheduling.db'):
            os.remove('patient_scheduling.db')
            print("✓ Existing database removed")
        
        # Create new database
        DATABASE_URL = "sqlite:///./patient_scheduling.db"
        engine = create_engine(DATABASE_URL, connect_args={"check_same_thread": False})
        
        # Import models to register them
        from models import User, Doctor, Patient, Appointment
        
        # Create tables
        SQLModel.metadata.create_all(engine)
        print("✓ Database tables created")
        
        # Create admin user
        with Session(engine) as session:
            admin_user = User(
                email="admin@navimed.com",
                password="admin123",
                name="System Administrator", 
                role="admin"
            )
            session.add(admin_user)
            session.commit()
            print("✓ Admin user created")
            
            # Create sample doctors
            doctors = [
                User(email="sarah.johnson@navimed.com", password="doctor123", name="Dr. Sarah Johnson", role="doctor"),
                User(email="michael.chen@navimed.com", password="doctor123", name="Dr. Michael Chen", role="doctor"),
                User(email="emily.rodriguez@navimed.com", password="doctor123", name="Dr. Emily Rodriguez", role="doctor"),
                User(email="james.wilson@navimed.com", password="doctor123", name="Dr. James Wilson", role="doctor")
            ]
            
            for doctor in doctors:
                session.add(doctor)
            session.commit()
            print("✓ Doctor users created")
        
        # Verify with direct SQL
        conn = sqlite3.connect('patient_scheduling.db')
        cursor = conn.cursor()
        cursor.execute('SELECT email, password, role FROM user WHERE email = ?', ('admin@navimed.com',))
        result = cursor.fetchone()
        conn.close()
        
        if result:
            print(f"✓ Verification successful: {result}")
            print("\n🎉 Database reset successful!")
            print("Admin login: admin@navimed.com / admin123")
            return True
        else:
            print("❌ Verification failed")
            return False
        
    except Exception as e:
        print(f"❌ Error: {e}")
        import traceback
        traceback.print_exc()
        return False

if __name__ == "__main__":
    reset_database()
