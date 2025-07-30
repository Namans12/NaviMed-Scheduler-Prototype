from sqlmodel import SQLModel, create_engine, Session
from typing import Generator
import os

# Database URL - using SQLite for development
DATABASE_URL = "sqlite:///./patient_scheduling.db"

# Create engine
engine = create_engine(
    DATABASE_URL, 
    echo=True,  # Set to False in production
    connect_args={"check_same_thread": False}  # Needed for SQLite
)

def create_db_and_tables():
    """Create database and tables"""
    SQLModel.metadata.create_all(engine)

def get_session() -> Generator[Session, None, None]:
    """Dependency to get database session"""
    with Session(engine) as session:
        yield session

# Initialize database on import
def init_db():
    """Initialize database with minimal essential data"""
    create_db_and_tables()
    
    # Only create admin user if it doesn't exist
    from models import User
    from crud import get_user_by_email, create_user
    
    with Session(engine) as session:
        # Create default admin user only
        admin_user = get_user_by_email(session, "admin@navimed.com")
        if not admin_user:
            create_user(session, "admin@navimed.com", "admin123", "System Administrator", "admin")
            print("Default admin user created: admin@navimed.com / admin123")
        
        print("Database initialized with minimal data") 