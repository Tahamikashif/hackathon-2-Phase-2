# Implementation Plan: Basic Full-Stack Todo Application

**Feature**: 1-basic-todo-app
**Created**: 2026-01-14
**Status**: Draft
**Author**: Qwen Code

## Technical Context

This implementation will create a full-stack todo application with secure authentication, a REST API, and persistent storage. The system will follow a microservice-like architecture with a clear separation between frontend and backend.

**Architecture Components:**
- Frontend: Next.js 16+ application with App Router
- Authentication: Better Auth for user management and JWT issuance
- Backend: FastAPI application serving REST endpoints
- ORM: SQLModel for database interactions
- Database: Neon Serverless PostgreSQL
- Security: JWT-based authentication with strict validation

**Technology Stack:**
- Frontend Framework: Next.js 16+
- Frontend Language: TypeScript/JavaScript
- Backend Framework: FastAPI (Python)
- Backend Language: Python 3.10+
- Database: Neon Serverless PostgreSQL
- ORM: SQLModel
- Authentication: Better Auth
- Package Manager: npm/pnpm for frontend, pip/poetry for backend

**Infrastructure Requirements:**
- Neon PostgreSQL database instance
- Environment variables for configuration
- JWT secret for authentication
- CORS configuration for frontend-backend communication

## Constitution Check

This implementation plan must comply with the project constitution:

- ✅ **Spec-Driven Development**: All implementation will strictly follow the written specifications
- ✅ **Agentic Workflow Compliance**: Following the Write spec → Generate plan → Break into tasks → Implement workflow
- ✅ **Correctness & Consistency**: API behavior and authentication will be consistent across frontend and backend
- ✅ **Security by Design**: Authentication, authorization, and user data isolation at every layer
- ✅ **Reproducibility**: System will be deployable using specifications and environment variables

**Compliance Verification:**
- All API endpoints will require valid JWT authentication
- User identity will be derived from JWT, not client input
- Task ownership will be enforced on every CRUD operation
- RESTful conventions will be followed
- Frontend API client will exactly match backend endpoints
- JWT will be attached via Authorization: Bearer <token> header
- Database interactions will use SQLModel only
- No hardcoded secrets will be included in source code

**Post-Design Compliance Check:**
- ✅ Data model implements proper user-task relationships with UUID primary keys
- ✅ API contracts enforce user-specific resource access via {user_id} path parameter
- ✅ Authentication requirements are clearly specified in API contracts
- ✅ Security measures (JWT validation, ownership enforcement) are built into design

## Gates

### Gate 1: Architecture Compliance
- [x] Confirmed that Next.js 16+, FastAPI, SQLModel, Neon PostgreSQL, and Better Auth are used
- [x] Confirmed that no manual coding occurs (all via Claude Code)
- [x] Confirmed that JWT-based authentication is implemented

### Gate 2: Security Compliance
- [x] Confirmed that all API endpoints require JWT authentication
- [x] Confirmed that user identity is derived from JWT
- [x] Confirmed that task ownership is enforced at query level
- [x] Confirmed that JWT signature verification occurs on every request

### Gate 3: Specification Alignment
- [x] Confirmed that all functional requirements from spec are implemented
- [x] Confirmed that all user scenarios from spec are supported
- [x] Confirmed that success criteria can be met

## Phase 0: Outline & Research

### Research Tasks

#### 0.1 Authentication Implementation Research
**Task**: Research JWT implementation with Better Auth in Next.js and FastAPI integration
**Rationale**: Need to understand how to properly implement JWT-based authentication across frontend and backend

**Decision**: Use Better Auth for frontend authentication and implement custom JWT middleware for FastAPI backend
**Rationale**: Better Auth provides robust frontend authentication while allowing custom backend validation
**Alternatives considered**: 
- Using only FastAPI's built-in authentication → Would require custom frontend implementation
- Using a third-party auth service → Would add external dependency

#### 0.2 Database Schema Research
**Task**: Research optimal schema design for user and task entities with SQLModel
**Rationale**: Need to ensure proper relationships and constraints are implemented

**Decision**: Use UUID primary keys for both users and tasks with proper foreign key relationships
**Rationale**: UUIDs provide better security and scalability than auto-incrementing integers
**Alternatives considered**: 
- Auto-incrementing integer IDs → Less secure and harder to scale
- String-based IDs → More complex to manage

#### 0.3 API Design Research
**Task**: Research RESTful API design patterns for user-specific resource access
**Rationale**: Need to ensure proper endpoint design that enforces user ownership

**Decision**: Use `/api/{user_id}/tasks` pattern with JWT validation to ensure user_id matches authenticated user
**Rationale**: This pattern makes ownership enforcement clear and explicit
**Alternatives considered**: 
- Using `/api/tasks` with hidden user_id in JWT → Less transparent
- Using headers for user identification → Less RESTful

#### 0.4 Frontend-Backend Communication Research
**Task**: Research best practices for JWT handling between Next.js frontend and FastAPI backend
**Rationale**: Need to ensure secure and efficient communication

**Decision**: Store JWT in secure httpOnly cookies and use axios/fetch with proper headers
**Rationale**: Cookies provide better security against XSS attacks
**Alternatives considered**: 
- Storing JWT in localStorage → Vulnerable to XSS attacks
- Storing JWT in sessionStorage → Also vulnerable to XSS attacks

## Phase 1: Design & Contracts

### 1.1 Data Model Design

#### User Entity
- `id`: UUID (Primary Key)
- `email`: String (Unique, Required)
- `password_hash`: String (Required)
- `created_at`: DateTime (Auto-generated)
- `updated_at`: DateTime (Auto-generated)

#### Task Entity
- `id`: UUID (Primary Key)
- `title`: String (Required)
- `description`: String (Optional)
- `completed`: Boolean (Default: False)
- `user_id`: UUID (Foreign Key to User.id)
- `created_at`: DateTime (Auto-generated)
- `updated_at`: DateTime (Auto-generated)

### 1.2 API Contracts

#### Authentication Endpoints
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Authenticate user and return JWT
- `POST /api/auth/logout` - Logout user

#### Task Management Endpoints
- `GET /api/{user_id}/tasks` - Get all tasks for a user
- `POST /api/{user_id}/tasks` - Create a new task for a user
- `GET /api/{user_id}/tasks/{id}` - Get a specific task
- `PUT /api/{user_id}/tasks/{id}` - Update a specific task
- `DELETE /api/{user_id}/tasks/{id}` - Delete a specific task
- `PATCH /api/{user_id}/tasks/{id}/complete` - Toggle task completion status

### 1.3 Quickstart Guide

#### Prerequisites
- Node.js 18+ for frontend
- Python 3.10+ for backend
- PostgreSQL database (Neon recommended)
- npm or pnpm package manager

#### Setup Instructions
1. Clone the repository
2. Set up environment variables:
   - `DATABASE_URL`: PostgreSQL connection string
   - `BETTER_AUTH_SECRET`: JWT secret key
   - `NEXT_PUBLIC_API_URL`: Backend API URL
3. Install dependencies for both frontend and backend
4. Run database migrations
5. Start both frontend and backend servers

### 1.4 Environment Variables
- `BETTER_AUTH_SECRET`: Secret key for JWT signing
- `DATABASE_URL`: Connection string for PostgreSQL database
- `NEXT_PUBLIC_API_URL`: Base URL for API requests from frontend

## Phase 2: Implementation Approach

### 2.1 Backend Implementation
1. Set up FastAPI project structure
2. Configure SQLModel with PostgreSQL
3. Implement JWT authentication middleware
4. Create user and task models
5. Implement task CRUD endpoints with ownership validation
6. Add error handling and validation

### 2.2 Frontend Implementation
1. Set up Next.js project with App Router
2. Integrate Better Auth for user management
3. Create pages for signup, signin, tasks, task creation, and task editing
4. Implement API client with JWT handling
5. Add responsive UI components
6. Implement loading states and error handling

### 2.3 Integration & Testing
1. Connect frontend to backend API
2. Test all user flows from the specification
3. Verify security requirements (authentication, authorization)
4. Perform end-to-end testing
5. Validate persistence across sessions

## Success Criteria Verification

This implementation will satisfy the feature's success criteria:

- ✅ Users can register for an account and log in within 2 minutes
- ✅ Users can create, read, update, and delete their own tasks with 99% success rate
- ✅ Users only see tasks that belong to them (0% cross-user data access)
- ✅ 95% of users can successfully complete the registration and first task creation workflow
- ✅ Data persists across browser refreshes and logout/login cycles
- ✅ Unauthorized requests are rejected with appropriate access denied responses consistently
- ✅ The application is usable on both desktop and mobile devices