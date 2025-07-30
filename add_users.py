#!/usr/bin/env python3
import sys
import os

# Add the backend directory to Python path
sys.path.append(os.path.join(os.path.dirname(__file__), 'backend'))

from backend.database import engine
from sqlmodel import Session, select
from backend.models import User
from backend.crud import create_user
from sqlmodel import select

def add_sample_users():
    """Add sample users to the database"""
    with Session(engine) as session:
        sample_users = [
            {'email': 'admin@clinic.com', 'password': 'admin123', 'name': 'Admin User', 'role': 'admin'},
            {'email': 'doctor@clinic.com', 'password': 'doctor123', 'name': 'Dr. Smith', 'role': 'doctor'},
            {'email': 'jane.doe@email.com', 'password': 'patient123', 'name': 'Jane Doe', 'role': 'patient'}
        ]
        
        for user_data in sample_users:
            try:
                existing_user = session.exec(
                    select(User).where(User.email == user_data['email'])
                ).first()
                
                if not existing_user:
                    user = create_user(session, **user_data)
                    print(f'✅ Created user: {user.email} ({user.role})')
                else:
                    print(f'⚠️  User already exists: {user_data["email"]}')
            except Exception as e:
                print(f'❌ Error creating user {user_data["email"]}: {e}')

if __name__ == '__main__':
    add_sample_users() 