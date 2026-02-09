# from fastapi import FastAPI, Depends, HTTPException, status
# from fastapi.middleware.cors import CORSMiddleware
# from models.database import get_session
# from models.user_task_models import User, UserCreate, UserLogin, Task, TaskCreate, TaskUpdate
# from utils.password_utils import get_password_hash, verify_password
# from auth.jwt_handler import create_access_token, get_current_user, TokenData
# import uuid
# from sqlmodel import Session, select
# from sqlmodel import create_engine, Session
# app = FastAPI(title="Todo API", version="1.0.0")

# # Add CORS middleware
# app.add_middleware(
#     CORSMiddleware,
#     allow_origins=["*"],  # In production, replace with specific origins
#     allow_credentials=True,
#     allow_methods=["*"],
#     allow_headers=["*"],
# )

# @app.post("/api/auth/register", response_model=dict)
# def register_user(user: UserCreate, session: Session = Depends(get_session)):
#     # Check if user already exists
#     existing_user = session.exec(select(User).where(User.email == user.email)).first()
#     if existing_user:
#         raise HTTPException(
#             status_code=status.HTTP_409_CONFLICT,
#             detail="User with this email already exists"
#         )

#     # Create new user
#     hashed_password = get_password_hash(user.password)
#     db_user = User(
#         email=user.email,
#         password_hash=hashed_password
#     )
#     session.add(db_user)
#     session.commit()
#     session.refresh(db_user)

#     # Create access token
#     token_data = {"sub": str(db_user.id)}
#     access_token = create_access_token(data=token_data)

#     return {
#         "access_token": access_token,
#         "token_type": "bearer",
#         "message": "User created successfully"
#     }

# @app.post("/api/auth/login", response_model=dict)
# def login_user(user_credentials: UserLogin, session: Session = Depends(get_session)):
#     # Find user by email
#     user = session.exec(select(User).where(User.email == user_credentials.email)).first()
#     if not user:
#         raise HTTPException(
#             status_code=status.HTTP_401_UNAUTHORIZED,
#             detail="Incorrect email or password"
#         )

#     # Verify password
#     if not verify_password(user_credentials.password, user.password_hash):
#         raise HTTPException(
#             status_code=status.HTTP_401_UNAUTHORIZED,
#             detail="Incorrect email or password"
#         )

#     # Create access token
#     token_data = {"sub": str(user.id)}
#     access_token = create_access_token(data=token_data)

#     return {
#         "access_token": access_token,
#         "token_type": "bearer"
#     }

# # Example of a protected route using JWT validation
# @app.get("/api/users/me")
# def read_users_me(current_user: TokenData = Depends(get_current_user)):
#     return {"user_id": current_user.user_id}

# # Task management endpoints
# @app.get("/api/{user_id}/tasks")
# def get_tasks(user_id: str, current_user: TokenData = Depends(get_current_user), session: Session = Depends(get_session)):
#     # Verify that the user_id in the path matches the authenticated user
#     if current_user.user_id != user_id:
#         raise HTTPException(
#             status_code=status.HTTP_403_FORBIDDEN,
#             detail="Access forbidden"
#         )

#     # Retrieve tasks for the authenticated user
#     user_uuid = uuid.UUID(user_id)
#     tasks = session.exec(select(Task).where(Task.user_id == user_uuid)).all()
#     return tasks

# @app.post("/api/{user_id}/tasks")
# def create_task(user_id: str, task_data: TaskCreate, current_user: TokenData = Depends(get_current_user), session: Session = Depends(get_session)):
#     # Verify that the user_id in the path matches the authenticated user
#     if current_user.user_id != user_id:
#         raise HTTPException(
#             status_code=status.HTTP_403_FORBIDDEN,
#             detail="Access forbidden"
#         )

#     # Create a new task for the authenticated user
#     user_uuid = uuid.UUID(user_id)
#     db_task = Task(
#         title=task_data.title,
#         description=task_data.description,
#         completed=task_data.completed,
#         user_id=user_uuid
#     )
#     session.add(db_task)
#     session.commit()
#     session.refresh(db_task)
#     return db_task

# @app.get("/api/{user_id}/tasks/{task_id}")
# def get_task(user_id: str, task_id: str, current_user: TokenData = Depends(get_current_user), session: Session = Depends(get_session)):
#     # Verify that the user_id in the path matches the authenticated user
#     if current_user.user_id != user_id:
#         raise HTTPException(
#             status_code=status.HTTP_403_FORBIDDEN,
#             detail="Access forbidden"
#         )

#     # Retrieve the specific task for the authenticated user
#     user_uuid = uuid.UUID(user_id)
#     task_uuid = uuid.UUID(task_id)
#     task = session.exec(select(Task).where(Task.user_id == user_uuid).where(Task.id == task_uuid)).first()

#     if not task:
#         raise HTTPException(
#             status_code=status.HTTP_404_NOT_FOUND,
#             detail="Task not found"
#         )

#     return task

# @app.put("/api/{user_id}/tasks/{task_id}")
# def update_task(user_id: str, task_id: str, task_update: TaskUpdate, current_user: TokenData = Depends(get_current_user), session: Session = Depends(get_session)):
#     # Verify that the user_id in the path matches the authenticated user
#     if current_user.user_id != user_id:
#         raise HTTPException(
#             status_code=status.HTTP_403_FORBIDDEN,
#             detail="Access forbidden"
#         )

#     # Retrieve the specific task for the authenticated user
#     user_uuid = uuid.UUID(user_id)
#     task_uuid = uuid.UUID(task_id)
#     task = session.exec(select(Task).where(Task.user_id == user_uuid).where(Task.id == task_uuid)).first()

#     if not task:
#         raise HTTPException(
#             status_code=status.HTTP_404_NOT_FOUND,
#             detail="Task not found"
#         )

#     # Update the task with provided fields
#     if task_update.title is not None:
#         task.title = task_update.title
#     if task_update.description is not None:
#         task.description = task_update.description
#     if task_update.completed is not None:
#         task.completed = task_update.completed

#     session.add(task)
#     session.commit()
#     session.refresh(task)
#     return task

# @app.delete("/api/{user_id}/tasks/{task_id}")
# def delete_task(user_id: str, task_id: str, current_user: TokenData = Depends(get_current_user), session: Session = Depends(get_session)):
#     # Verify that the user_id in the path matches the authenticated user
#     if current_user.user_id != user_id:
#         raise HTTPException(
#             status_code=status.HTTP_403_FORBIDDEN,
#             detail="Access forbidden"
#         )

#     # Retrieve the specific task for the authenticated user
#     user_uuid = uuid.UUID(user_id)
#     task_uuid = uuid.UUID(task_id)
#     task = session.exec(select(Task).where(Task.user_id == user_uuid).where(Task.id == task_uuid)).first()

#     if not task:
#         raise HTTPException(
#             status_code=status.HTTP_404_NOT_FOUND,
#             detail="Task not found"
#         )

#     # Delete the task
#     session.delete(task)
#     session.commit()
#     return {"message": "Task deleted successfully"}

# @app.patch("/api/{user_id}/tasks/{task_id}/complete")
# def toggle_task_completion(user_id: str, task_id: str, current_user: TokenData = Depends(get_current_user), session: Session = Depends(get_session)):
#     # Verify that the user_id in the path matches the authenticated user
#     if current_user.user_id != user_id:
#         raise HTTPException(
#             status_code=status.HTTP_403_FORBIDDEN,
#             detail="Access forbidden"
#         )

#     # Retrieve the specific task for the authenticated user
#     user_uuid = uuid.UUID(user_id)
#     task_uuid = uuid.UUID(task_id)
#     task = session.exec(select(Task).where(Task.user_id == user_uuid).where(Task.id == task_uuid)).first()

#     if not task:
#         raise HTTPException(
#             status_code=status.HTTP_404_NOT_FOUND,
#             detail="Task not found"
#         )

#     # Toggle the completion status
#     task.completed = not task.completed

#     session.add(task)
#     session.commit()
#     session.refresh(task)
#     return task

# # Additional endpoints will be added in subsequent tasks

from fastapi import FastAPI, Depends, HTTPException, status
from fastapi.middleware.cors import CORSMiddleware
from sqlmodel import SQLModel, select, Session
import uuid

from models.database import get_session, engine
from models.user_task_models import (
    User, UserCreate, UserLogin,
    Task, TaskCreate, TaskUpdate
)
from utils.password_utils import get_password_hash, verify_password
from auth.jwt_handler import create_access_token, get_current_user, TokenData

app = FastAPI(title="Todo API")

# ---- CORS ----
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# ---- CREATE TABLES ----
@app.on_event("startup")
def on_startup():
    SQLModel.metadata.create_all(engine)

# -------- AUTH --------
@app.post("/api/auth/register")
def register(user: UserCreate, session: Session = Depends(get_session)):
    if session.exec(select(User).where(User.email == user.email)).first():
        raise HTTPException(409, "User already exists")

    db_user = User(
        email=user.email,
        password_hash=get_password_hash(user.password)
    )
    session.add(db_user)
    session.commit()
    session.refresh(db_user)

    token = create_access_token({"sub": str(db_user.id)})
    return {"access_token": token, "token_type": "bearer"}

@app.post("/api/auth/login")
def login(user: UserLogin, session: Session = Depends(get_session)):
    db_user = session.exec(select(User).where(User.email == user.email)).first()
    if not db_user or not verify_password(user.password, db_user.password_hash):
        raise HTTPException(401, "Incorrect email or password")

    token = create_access_token({"sub": str(db_user.id)})
    return {"access_token": token, "token_type": "bearer"}

@app.get("/api/users/me")
def me(current_user: TokenData = Depends(get_current_user)):
    return {"user_id": current_user.user_id}

# -------- TASKS --------
@app.post("/api/{user_id}/tasks")
def create_task(
    user_id: str,
    task: TaskCreate,
    current_user: TokenData = Depends(get_current_user),
    session: Session = Depends(get_session)
):
    if current_user.user_id != user_id:
        raise HTTPException(403, "Forbidden")

    db_task = Task(
        title=task.title,
        description=task.description,
        completed=task.completed,
        user_id=uuid.UUID(user_id)
    )
    session.add(db_task)
    session.commit()
    session.refresh(db_task)
    return db_task
