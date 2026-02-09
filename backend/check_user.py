import sys
import os
sys.path.append(os.path.dirname(os.path.abspath(__file__)))

from sqlmodel import Session, select
from models.database import engine
from models.user_task_models import User

def check_user_exists(email: str):
    with Session(engine) as session:
        user = session.exec(select(User).where(User.email == email)).first()
        if user:
            print(f"User with email '{email}' exists in the database.")
            print(f"User ID: {user.id}")
            return True
        else:
            print(f"No user found with email '{email}'.")
            return False

if __name__ == "__main__":
    email_to_check = "thameekashif@gmail.com"
    check_user_exists(email_to_check)