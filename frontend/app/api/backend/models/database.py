from sqlmodel import create_engine, Session
from typing import Generator
import os
from dotenv import load_dotenv

# Load environment variables
load_dotenv()

# Get database URL from environment
# Using SQLite for testing purposes since psycopg2 is causing issues
DATABASE_URL = os.getenv("DATABASE_URL", "sqlite:///./todo_test.db")

# Create the engine
engine = create_engine(DATABASE_URL, echo=True)

def get_session() -> Generator[Session, None, None]:
    with Session(engine) as session:
        yield session