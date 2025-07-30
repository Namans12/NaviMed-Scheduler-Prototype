from sqlmodel import SQLModel, create_engine, Session
from sqlalchemy import create_engine as create_sqlalchemy_engine
import os
from dotenv import load_dotenv

load_dotenv()

# MySQL Configuration
MYSQL_USER = os.getenv("MYSQL_USER", "root")
MYSQL_PASSWORD = os.getenv("MYSQL_PASSWORD", "")
MYSQL_HOST = os.getenv("MYSQL_HOST", "localhost")
MYSQL_PORT = os.getenv("MYSQL_PORT", "3306")
MYSQL_DATABASE = os.getenv("MYSQL_DATABASE", "navimed")

# MySQL Connection String
DATABASE_URL = f"mysql+pymysql://{MYSQL_USER}:{MYSQL_PASSWORD}@{MYSQL_HOST}:{MYSQL_PORT}/{MYSQL_DATABASE}"

# Create engine
engine = create_engine(
    DATABASE_URL,
    echo=True,  # Set to False in production
    pool_pre_ping=True,
    pool_recycle=300,
)

def init_db():
    """Initialize database tables"""
    SQLModel.metadata.create_all(engine)
    print("MySQL database initialized")

def get_session():
    """Get database session"""
    with Session(engine) as session:
        yield session 