#!/usr/bin/env python3
"""
Database reset script to fix schema mismatch
"""
import os
import sys
sys.path.append('backend')

from backend.database import engine
from backend.models import SQLModel, User
from sqlmodel import Session

def reset_database():
    """Drop and recreate database with correct schema"""
    print("🔄 Resetting database to fix schema mismatch...")
    
    # Delete the existing database file
    db_file = "backend/patient_scheduling.db"
    if os.path.exists(db_file):
        os.remove(db_file)
        print(f"✅ Removed old database: {db_file}")
    
    # Also check for database in root directory
    root_db_file = "patient_scheduling.db"
    if os.path.exists(root_db_file):
        os.remove(root_db_file)
        print(f"✅ Removed old database: {root_db_file}")
    
    # Create new database with current schema
    SQLModel.metadata.create_all(engine)
    print("✅ Created new database with updated schema")
    
    # Create admin user
    with Session(engine) as session:
        # Check if admin exists
        from sqlmodel import select
        existing_admin = session.exec(
            select(User).where(User.email == "admin@navimed.com")
        ).first()
        
        if not existing_admin:
            admin_user = User(
                email="admin@navimed.com",
                password="admin123",  # In production, this should be hashed
                name="System Administrator",
                role="admin",
                is_active=True
            )
            session.add(admin_user)
            session.commit()
            print("✅ Created admin user (admin@navimed.com / admin123)")
        else:
            print("✅ Admin user already exists")
    
    print("\n🎉 Database reset complete! Schema now matches models.")
    print("   - All tables recreated with current field definitions")
    print("   - Admin user ready for login")
    print("   - date_of_birth column now exists in patient table")

if __name__ == "__main__":
    reset_database()
