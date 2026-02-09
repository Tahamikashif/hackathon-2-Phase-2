<!-- SYNC IMPACT REPORT
Version change: N/A -> 1.0.0
Modified principles: N/A (new constitution)
Added sections: All sections (new constitution)
Removed sections: N/A
Templates requiring updates: ⚠ pending - .specify/templates/plan-template.md, .specify/templates/spec-template.md, .specify/templates/tasks-template.md
Follow-up TODOs: None
-->
# Todo Full-Stack Web Application Constitution

## Core Principles

### Spec-Driven Development
All implementation must strictly follow written specifications before any code generation. This ensures predictability, testability, and maintainability of the system.

### Agentic Workflow Compliance
Follow the Agentic Dev Stack: Write spec → Generate plan → Break into tasks → Implement via Claude Code. No manual coding is allowed. This ensures reproducible and consistent development outcomes.

### Correctness & Consistency
API behavior, authentication, and data handling must be consistent across frontend and backend. This ensures reliable system behavior and predictable user experiences.

### Security by Design
Authentication, authorization, and user data isolation are mandatory at every layer. Security considerations must be integrated from the initial design phase through implementation.

### Reproducibility
Any developer should be able to reproduce the system using the specifications, environment variables, and setup steps. This ensures the system can be reliably deployed and maintained by different team members.

## Key Standards

### Authentication Enforcement
- All API endpoints must require a valid JWT.
- User identity must be derived from the JWT, not client input.

### Authorization Integrity
- Task ownership must be enforced on every CRUD operation.
- Users can only access, modify, or delete their own tasks.

### API Design
- RESTful conventions must be followed.
- Clear request/response schemas defined in specifications.

### Frontend–Backend Contract
- Frontend API client must exactly match backend endpoints.
- JWT must be attached via Authorization: Bearer <token> header.

### Database Integrity
- Persistent storage using Neon Serverless PostgreSQL.
- ORM interactions must use SQLModel only.

## Constraints

### Technology Stack (Non-Negotiable)
- Frontend: Next.js 16+ (App Router)
- Backend: Python FastAPI
- ORM: SQLModel
- Database: Neon Serverless PostgreSQL
- Auth: Better Auth (JWT-based)

### No Manual Coding
- All code must be generated via Claude Code using specifications and plans.
- No exceptions to this constraint.

### Environment Configuration
- Shared JWT secret via BETTER_AUTH_SECRET environment variable.

### Scope Control
- Only Basic Level features (5 features) are included in this phase.
- No advanced features unless explicitly specified in later specifications.

## Security Requirements
- JWT signature verification on every request.
- Token expiration handling (e.g., 7 days).
- Requests without valid JWT → 401 Unauthorized.
- User ID in JWT must match {user_id} in API routes.
- No database access without authenticated context.

## Quality Standards
- Clear separation of concerns (frontend, backend, auth, database).
- Predictable error handling with proper HTTP status codes.
- Responsive UI for desktop and mobile.
- No hardcoded secrets in source code.

## Success Criteria
- All API endpoints are protected by JWT authentication.
- Each user can only see and manage their own tasks.
- Frontend and backend communicate securely and correctly.
- Application runs end-to-end with persistent storage.
- Entire system can be regenerated from specifications without manual edits.

## Governance
This constitution governs all development activities for the Todo Full-Stack Web Application. All implementation must comply with these principles and constraints. Any deviation must be documented with proper justification and approval. Amendments to this constitution require explicit approval and must include a migration plan for existing code.

**Version**: 1.0.0 | **Ratified**: 2026-01-14 | **Last Amended**: 2026-01-14