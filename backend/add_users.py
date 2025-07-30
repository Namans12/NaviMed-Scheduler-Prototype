"""
Script to add demo users to the database.
Run this once to create test accounts for the application.
"""

from sqlmodel import Session, select
from database import get_session, init_db
from models import User
from datetime import datetime

def add_demo_users():
    """Add demo users for testing"""
    
    # Initialize database first
    init_db()
    
    # Get database session
    db = next(get_session())
    
    demo_users = [
        {
            "email": "admin@navimed.com",
            "password": "password123",  # In production, this should be hashed
            "name": "Admin User",
            "role": "admin"
        },
        {
            "email": "doctor@navimed.com", 
            "password": "password123",
            "name": "Dr. Smith",
            "role": "doctor"
        },
        {
            "email": "patient@navimed.com",
            "password": "password123", 
            "name": "John Patient",
            "role": "patient"
        }
    ]
    
    try:
        for user_data in demo_users:
            # Check if user already exists
            existing_user = db.exec(select(User).where(User.email == user_data["email"])).first()
            
            if existing_user:
                print(f"User {user_data['email']} already exists, skipping...")
                continue
                
            # Create new user
            user = User(
                email=user_data["email"],
                password=user_data["password"],
                name=user_data["name"],
                role=user_data["role"],
                is_active=True,
                created_at=datetime.now()
            )
            
            db.add(user)
            print(f"Created user: {user_data['email']} ({user_data['role']})")
            
        db.commit()
        print("\n✅ Demo users added successfully!")
        print("\nYou can now login with:")
        print("👤 Admin: admin@navimed.com / password123")
        print("🩺 Doctor: doctor@navimed.com / password123") 
        print("🏥 Patient: patient@navimed.com / password123")
        
    except Exception as e:
        print(f"❌ Error adding users: {e}")
        db.rollback()
    finally:
        db.close()

if __name__ == "__main__":
    add_demo_users() 