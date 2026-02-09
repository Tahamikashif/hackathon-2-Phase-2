# Quickstart Guide: Basic Full-Stack Todo Application

**Feature**: 1-basic-todo-app
**Created**: 2026-01-14

## Prerequisites

Before getting started, ensure you have the following installed:

- **Node.js** (version 18 or higher)
- **npm** or **pnpm** package manager
- **Python** (version 3.10 or higher)
- **pip** package manager
- **PostgreSQL** database (Neon Serverless recommended)

## Setup Instructions

### 1. Clone the Repository

```bash
git clone <repository-url>
cd <repository-directory>
```

### 2. Set Up Environment Variables

Create a `.env` file in the project root with the following variables:

```env
# Backend Configuration
DATABASE_URL="postgresql://username:password@host:port/database_name"
BETTER_AUTH_SECRET="your-super-secret-jwt-key-here-make-it-long-and-random"
ACCESS_TOKEN_EXPIRES_IN="7d"

# Frontend Configuration
NEXT_PUBLIC_API_URL="http://localhost:8000/api"
NEXT_PUBLIC_BETTER_AUTH_URL="http://localhost:8080"
```

**Important Security Note**: The `BETTER_AUTH_SECRET` should be a long, random string. Never commit this to version control.

### 3. Backend Setup

Navigate to the backend directory and install dependencies:

```bash
cd backend
pip install poetry
poetry install
```

Set up the database:

```bash
# Run database migrations
poetry run python -m database.init
```

Start the backend server:

```bash
# Development mode
poetry run uvicorn main:app --reload --port 8000
```

### 4. Frontend Setup

Navigate to the frontend directory and install dependencies:

```bash
cd frontend  # or wherever your frontend code resides
npm install
# or if using pnpm
pnpm install
```

Start the frontend development server:

```bash
npm run dev
# or if using pnpm
pnpm dev
```

The frontend will typically run on `http://localhost:3000`.

### 5. Running the Application

With both servers running:

- **Frontend**: Available at `http://localhost:3000`
- **Backend API**: Available at `http://localhost:8000/api`
- **API Documentation**: Available at `http://localhost:8000/docs`

## Development Workflow

### Backend Development

1. Make changes to your Python files
2. The server will automatically reload due to `--reload` flag
3. Test endpoints using the interactive API docs at `/docs`

### Frontend Development

1. Make changes to your React/Next.js components
2. The development server will hot-reload changes
3. Access the application at `http://localhost:3000`

## Testing the Application

### Manual Testing

1. Visit the frontend at `http://localhost:3000`
2. Register a new account using the signup form
3. Log in with your credentials
4. Create, read, update, and delete tasks
5. Verify that you can only see your own tasks
6. Test the logout functionality

### API Testing

The backend provides interactive API documentation at `http://localhost:8000/docs` where you can test all endpoints directly.

## Troubleshooting

### Common Issues

**Issue**: Database connection fails
**Solution**: Verify your `DATABASE_URL` is correct and the database server is running

**Issue**: Authentication fails
**Solution**: Ensure `BETTER_AUTH_SECRET` is the same in both frontend and backend configurations

**Issue**: Frontend can't connect to backend API
**Solution**: Verify `NEXT_PUBLIC_API_URL` points to the correct backend address

**Issue**: JWT token validation fails
**Solution**: Check that the JWT secret is properly configured and the same across services

## Deployment

For production deployment:

1. Set up environment variables in your hosting environment
2. Build the frontend: `npm run build` or `pnpm build`
3. Deploy the backend with your preferred Python hosting solution
4. Configure your domain and SSL certificates
5. Set up a reverse proxy if needed to serve both frontend and backend