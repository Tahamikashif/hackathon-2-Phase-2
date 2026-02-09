from sqlmodel import SQLModel, Field
from typing import Optional
import uuid
from datetime import datetime

def generate_uuid():
    return uuid.uuid4()

# User model
class UserBase(SQLModel):
    email: str
    first_name: Optional[str] = None
    last_name: Optional[str] = None

class User(UserBase, table=True):
    id: uuid.UUID = Field(default=lambda: uuid.uuid4(), primary_key=True)
    password_hash: str = Field()

# Task model
class TaskBase(SQLModel):
    title: str = Field()
    description: Optional[str] = Field(default=None)
    completed: bool = Field(default=False)
    user_id: uuid.UUID = Field()

class Task(TaskBase, table=True):
    id: uuid.UUID = Field(default=lambda: uuid.uuid4(), primary_key=True)

# Models for API requests
class UserCreate(UserBase):
    password: str

class UserLogin(SQLModel):
    email: str
    password: str

class TaskCreate(TaskBase):
    pass

class TaskUpdate(SQLModel):
    title: Optional[str] = None
    description: Optional[str] = None
    completed: Optional[bool] = None

