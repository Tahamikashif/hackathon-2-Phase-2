from fastapi import FastAPI, Depends, HTTPException, status
from typing import Optional
import uuid
from datetime import datetime
from pydantic import BaseModel

app = FastAPI(title="Todo API", version="1.0.0")

# Simple models without SQLModel
class UserBase(BaseModel):
    email: str

class User(UserBase):
    id: Optional[str] = None
    password_hash: str

class UserCreate(UserBase):
    password: str

class UserLogin(BaseModel):
    email: str
    password: str

class TaskBase(BaseModel):
    title: str
    description: Optional[str] = None
    completed: bool = False
    user_id: str

class Task(TaskBase):
    id: Optional[str] = None

class TaskCreate(TaskBase):
    pass

class TaskUpdate(BaseModel):
    title: Optional[str] = None
    description: Optional[str] = None
    completed: Optional[bool] = None

# Mock JWT handling
class TokenData(BaseModel):
    user_id: str

def get_current_user():  # Simplified for demo purposes
    # In a real app, this would validate the JWT token
    return TokenData(user_id="mock-user-id")

def create_access_token(data: dict):
    # In a real app, this would create a proper JWT token
    return "mock-access-token"

# Mock database
users_db = {}
tasks_db = {}

@app.post("/api/auth/register", response_model=dict)
def register_user(user: UserCreate):
    # Check if user already exists
    for existing_email, existing_user in users_db.items():
        if existing_email == user.email:
            raise HTTPException(
                status_code=status.HTTP_409_CONFLICT,
                detail="User with this email already exists"
            )

    # Create new user
    user_id = str(uuid.uuid4())
    db_user = User(
        id=user_id,
        email=user.email,
        password_hash=f"hashed_{user.password}"  # Simplified
    )
    users_db[user.email] = db_user

    # Create access token
    access_token = create_access_token(data={"sub": user_id})

    return {
        "access_token": access_token,
        "token_type": "bearer",
        "message": "User created successfully"
    }

@app.post("/api/auth/login", response_model=dict)
def login_user(user_credentials: UserLogin):
    # Find user by email
    user = users_db.get(user_credentials.email)
    if not user or user.password_hash != f"hashed_{user_credentials.password}":
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Incorrect email or password"
        )

    # Create access token
    access_token = create_access_token(data={"sub": user.id})

    return {
        "access_token": access_token,
        "token_type": "bearer"
    }

# Example of a protected route using JWT validation
@app.get("/api/users/me")
def read_users_me(current_user: TokenData = Depends(get_current_user)):
    return {"user_id": current_user.user_id}

# Task management endpoints
@app.get("/api/{user_id}/tasks")
def get_tasks(user_id: str, current_user: TokenData = Depends(get_current_user)):
    # Verify that the user_id in the path matches the authenticated user
    if current_user.user_id != user_id:
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Access forbidden"
        )

    # Retrieve tasks for the authenticated user
    user_tasks = []
    for task_id, task in tasks_db.items():
        if task.user_id == user_id:
            user_tasks.append(task)
    
    return user_tasks

@app.post("/api/{user_id}/tasks")
def create_task(user_id: str, task_data: TaskCreate, current_user: TokenData = Depends(get_current_user)):
    # Verify that the user_id in the path matches the authenticated user
    if current_user.user_id != user_id:
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Access forbidden"
        )

    # Create a new task for the authenticated user
    task_id = str(uuid.uuid4())
    db_task = Task(
        id=task_id,
        title=task_data.title,
        description=task_data.description,
        completed=task_data.completed,
        user_id=user_id
    )
    tasks_db[task_id] = db_task
    return db_task

@app.get("/api/{user_id}/tasks/{task_id}")
def get_task(user_id: str, task_id: str, current_user: TokenData = Depends(get_current_user)):
    # Verify that the user_id in the path matches the authenticated user
    if current_user.user_id != user_id:
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Access forbidden"
        )

    # Retrieve the specific task for the authenticated user
    task = tasks_db.get(task_id)
    if not task or task.user_id != user_id:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Task not found"
        )

    return task

@app.put("/api/{user_id}/tasks/{task_id}")
def update_task(user_id: str, task_id: str, task_update: TaskUpdate, current_user: TokenData = Depends(get_current_user)):
    # Verify that the user_id in the path matches the authenticated user
    if current_user.user_id != user_id:
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Access forbidden"
        )

    # Retrieve the specific task for the authenticated user
    task = tasks_db.get(task_id)
    if not task or task.user_id != user_id:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Task not found"
        )

    # Update the task with provided fields
    if task_update.title is not None:
        task.title = task_update.title
    if task_update.description is not None:
        task.description = task_update.description
    if task_update.completed is not None:
        task.completed = task_update.completed

    return task

@app.delete("/api/{user_id}/tasks/{task_id}")
def delete_task(user_id: str, task_id: str, current_user: TokenData = Depends(get_current_user)):
    # Verify that the user_id in the path matches the authenticated user
    if current_user.user_id != user_id:
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Access forbidden"
        )

    # Retrieve the specific task for the authenticated user
    task = tasks_db.get(task_id)
    if not task or task.user_id != user_id:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Task not found"
        )

    # Delete the task
    del tasks_db[task_id]
    return {"message": "Task deleted successfully"}

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)