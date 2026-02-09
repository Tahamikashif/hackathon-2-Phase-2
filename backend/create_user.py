import sys
import os
sys.path.append(os.path.dirname(os.path.abspath(__file__)))

from sqlmodel import SQLModel, Session
from models.database import engine
from models.user_task_models import User
from utils.password_utils import get_password_hash
import uuid
from datetime import datetime, timezone

def create_user(email: str, password: str):
    # Hash the password
    hashed_password = get_password_hash(password)

    # Create a new user
    user = User(
        email=email,
        password_hash=hashed_password
    )

    # Save to database
    with Session(engine) as session:
        session.add(user)
        session.commit()
        session.refresh(user)
        print(f"User created successfully with ID: {user.id}")
        return user

if __name__ == "__main__":
    # Create the database tables first
    SQLModel.metadata.create_all(engine)

    # Create the user with your credentials
    email = "thameekashif@gmail.com"
    password = "aga Picha 03002997300"

    create_user(email, password)