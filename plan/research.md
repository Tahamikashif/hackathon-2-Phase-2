# Research Findings: Basic Full-Stack Todo Application

**Feature**: 1-basic-todo-app
**Created**: 2026-01-14
**Status**: Completed

## 1. Authentication Implementation with Better Auth and FastAPI

### Decision: Hybrid Authentication Approach
Use Better Auth for frontend authentication and implement custom JWT validation middleware for FastAPI backend.

### Rationale:
Better Auth provides a robust, well-maintained solution for frontend authentication with social login capabilities if needed in the future. For the backend, implementing custom JWT validation gives us full control over the validation process and ensures tight integration with our specific requirements for user ID extraction and ownership validation.

### Alternatives Considered:
- Pure FastAPI authentication: Would require implementing custom frontend components
- Third-party auth service (Auth0, Firebase): Would add external dependencies and potential costs
- Custom JWT implementation on both sides: Higher complexity and security considerations

### Implementation Details:
- Frontend: Use Better Auth hooks and providers for login/logout
- Backend: Create FastAPI middleware to validate JWT and extract user ID
- Communication: Pass JWT in Authorization header from frontend to backend

## 2. Database Schema Design with SQLModel

### Decision: UUID Primary Keys with Proper Relationships
Use UUID primary keys for both users and tasks with foreign key relationships to enforce referential integrity.

### Rationale:
UUIDs provide better security (harder to guess IDs), prevent enumeration attacks, and offer better scalability for distributed systems. SQLModel's integration with SQLAlchemy and Pydantic makes it ideal for this project.

### Alternatives Considered:
- Auto-incrementing integers: Easier to work with but less secure and harder to scale
- String-based IDs: More complex to manage and validate

### Implementation Details:
- Use `sqlmodel.GUID` for UUID fields
- Implement proper indexing on foreign keys
- Use SQLModel's Field for constraints and validation

## 3. API Design for User-Specific Resource Access

### Decision: Path-Based User Identification with JWT Validation
Use `/api/{user_id}/tasks` pattern with JWT validation to ensure the user_id in the path matches the authenticated user.

### Rationale:
This approach makes ownership enforcement explicit and clear in the API design. The backend will validate that the user_id in the request path matches the user_id in the JWT payload.

### Alternatives Considered:
- Hidden user identification in JWT only: Less transparent and harder to debug
- Using headers for user identification: Less RESTful and conventional

### Implementation Details:
- Extract user_id from JWT in middleware
- Compare with user_id in request path
- Return 403 Forbidden if they don't match

## 4. Frontend-Backend Communication Security

### Decision: Secure Cookie Storage with HTTP Headers
Store JWT in secure, httpOnly cookies where possible and use Authorization headers for API requests.

### Rationale:
While httpOnly cookies provide protection against XSS attacks, for API communication between frontend and backend, using Authorization headers is the standard approach. The JWT will be stored in a secure way on the frontend (using Better Auth's mechanisms) and sent with each request.

### Alternatives Considered:
- localStorage: Vulnerable to XSS attacks
- sessionStorage: Also vulnerable to XSS attacks
- Custom header: Less standard than Authorization header

### Implementation Details:
- Use Better Auth's built-in token management
- Configure axios/fetch to include Authorization header automatically
- Implement proper error handling for 401 responses

## 5. Task Completion Endpoint Design

### Decision: Dedicated PATCH Endpoint for Completion Status
Use a dedicated PATCH endpoint specifically for toggling task completion status.

### Rationale:
This follows REST conventions by having a specific endpoint for a specific action. It's more semantic than using a general update endpoint just for completion status.

### Alternatives Considered:
- Using PUT /api/{user_id}/tasks/{id} for all updates: Less semantic for simple status changes
- Separate boolean endpoint: Less RESTful

### Implementation Details:
- PATCH /api/{user_id}/tasks/{id}/complete
- Request body: { "completed": true/false } (optional, can toggle if not provided)
- Response: Updated task object