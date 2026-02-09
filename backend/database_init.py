from sqlmodel import SQLModel
from models.database import engine
from models.user_task_models import User, Task

def create_db_and_tables():
    SQLModel.metadata.create_all(engine)

if __name__ == "__main__":
    create_db_and_tables()
    print("Database and tables created successfully!")