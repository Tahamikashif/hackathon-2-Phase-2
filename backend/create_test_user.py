import sys
import os
sys.path.append(os.path.dirname(os.path.abspath(__file__)))

from sqlmodel import SQLModel, Session
from models.database import engine
from models.user_task_models import User
from utils.password_utils import get_password_hash
import uuid

def create_test_user(email: str, password: str):
    # Hash the password
    hashed_password = get_password_hash(password)

    # Create a new user
    user = User(
        email=email,
        password_hash=hashed_password,
        first_name="Test",
        last_name="User"
    )

    # Save to database
    with Session(engine) as session:
        session.add(user)
        session.commit()
        session.refresh(user)
        print(f"Test user created successfully with ID: {user.id}")
        return user

if __name__ == "__main__":
    # Create the database tables first
    SQLModel.metadata.create_all(engine)

    # Create a test user with a simple password
    email = "testuser@example.com"
    password = "password123"  # Shorter password that fits bcrypt limits

    create_test_user(email, password)