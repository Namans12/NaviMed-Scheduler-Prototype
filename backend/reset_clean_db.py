"""
Clean Database Reset Script
Removes all hardcoded/sample data and starts with a fresh database
"""

from database import get_session, create_db_and_tables, engine
from models import User, Patient, Doctor, Appointment
from crud import create_user
from sqlmodel import SQLModel
import os

def reset_database():
    """Reset database completely, removing all data"""
    
    # Remove existing database file
    db_file = "patient_scheduling.db"
    if os.path.exists(db_file):
        os.remove(db_file)
        print(f"Removed existing database: {db_file}")
    
    # Recreate tables
    create_db_and_tables()
    print("Created clean database tables")
    
    # Only create essential admin user
    with next(get_session()) as session:
        # Create single admin user for system access
        create_user(session, "admin@navimed.com", "admin123", "System Administrator", "admin")
        print("Created admin user: admin@navimed.com / admin123")
        print("Database reset complete - ready for clean start!")

if __name__ == "__main__":
    reset_database()
