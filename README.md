# Todo Full-Stack Web Application

This is a full-stack todo application with secure authentication, a REST API, and persistent storage. The system follows a microservice-like architecture with a clear separation between frontend and backend.

## Features

- User registration and authentication
- Secure JWT-based authentication
- Create, read, update, and delete personal todo tasks
- Mark tasks as completed/incompleted
- Filter tasks by completion status
- Responsive UI for desktop and mobile

## Tech Stack

- **Frontend**: Next.js 16+ with App Router
- **Backend**: FastAPI (Python)
- **Database**: PostgreSQL (Neon Serverless)
- **ORM**: SQLModel
- **Authentication**: Custom JWT implementation with Better Auth patterns

## Setup Instructions

### Prerequisites

- Node.js 18+ for frontend
- Python 3.10+ for backend
- PostgreSQL database (Neon recommended)
- npm or pnpm package manager

### Backend Setup

1. Navigate to the backend directory:
   ```bash
   cd backend
   ```

2. Install dependencies using Poetry:
   ```bash
   pip install poetry
   poetry install
   ```

3. Set up environment variables:
   ```bash
   cp .env.example .env
   # Edit .env with your configuration
   ```

4. Run database migrations:
   ```bash
   poetry run python database_init.py
   ```

5. Start the backend server:
   ```bash
   poetry run uvicorn main:app --reload --port 8000
   ```

### Frontend Setup

1. Navigate to the frontend directory:
   ```bash
   cd frontend
   ```

2. Install dependencies:
   ```bash
   npm install
   # or if using pnpm
   pnpm install
   ```

3. Set up environment variables:
   ```bash
   cp .env.example .env
   # Edit .env with your configuration
   ```

4. Start the frontend development server:
   ```bash
   npm run dev
   # or if using pnpm
   pnpm dev
   ```

## API Documentation

The backend provides interactive API documentation at `http://localhost:8000/docs` where you can test all endpoints directly.

## Environment Variables

### Backend Configuration
- `DATABASE_URL`: PostgreSQL connection string
- `BETTER_AUTH_SECRET`: JWT secret key
- `ACCESS_TOKEN_EXPIRES_IN`: Token expiration time (in minutes)

### Frontend Configuration
- `NEXT_PUBLIC_API_URL`: Backend API URL

## Architecture

The application follows the principles outlined in the project constitution:
- Spec-Driven Development
- Agentic Workflow Compliance
- Correctness & Consistency
- Security by Design
- Reproducibility

All API endpoints require valid JWT authentication, and users can only access their own tasks.