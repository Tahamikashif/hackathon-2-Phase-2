# Data Model: Basic Full-Stack Todo Application

**Feature**: 1-basic-todo-app
**Created**: 2026-01-14
**Status**: Design

## Entities

### User
Represents a registered user of the application with authentication credentials and metadata.

**Fields:**
- `id`: UUID (Primary Key)
  - Type: GUID/UUID
  - Constraints: Unique, Not Null, Auto-generated
  - Description: Unique identifier for the user
  
- `email`: String
  - Type: VARCHAR(255)
  - Constraints: Unique, Not Null
  - Description: User's email address used for authentication
  
- `password_hash`: String
  - Type: VARCHAR(255)
  - Constraints: Not Null
  - Description: Hashed password using secure hashing algorithm
  
- `created_at`: DateTime
  - Type: TIMESTAMP
  - Constraints: Not Null, Auto-generated
  - Description: Timestamp when the user account was created
  
- `updated_at`: DateTime
  - Type: TIMESTAMP
  - Constraints: Not Null, Auto-generated/Updated
  - Description: Timestamp when the user account was last updated

**Validation Rules:**
- Email must be a valid email format
- Password must meet minimum security requirements (handled by auth provider)
- Email uniqueness is enforced at database level

### Task
Represents a todo item owned by a user with title, description, and completion status.

**Fields:**
- `id`: UUID (Primary Key)
  - Type: GUID/UUID
  - Constraints: Unique, Not Null, Auto-generated
  - Description: Unique identifier for the task
  
- `title`: String
  - Type: VARCHAR(255)
  - Constraints: Not Null
  - Description: Brief title of the task
  
- `description`: String
  - Type: TEXT
  - Constraints: Nullable
  - Description: Detailed description of the task (optional)
  
- `completed`: Boolean
  - Type: BOOLEAN
  - Constraints: Not Null, Default: False
  - Description: Indicates whether the task is completed
  
- `user_id`: UUID (Foreign Key)
  - Type: GUID/UUID
  - Constraints: Not Null, Foreign Key to User.id
  - Description: Reference to the user who owns this task
  
- `created_at`: DateTime
  - Type: TIMESTAMP
  - Constraints: Not Null, Auto-generated
  - Description: Timestamp when the task was created
  
- `updated_at`: DateTime
  - Type: TIMESTAMP
  - Constraints: Not Null, Auto-generated/Updated
  - Description: Timestamp when the task was last updated

**Validation Rules:**
- Title must not be empty
- User_id must reference an existing user
- Only the task owner can modify the task
- Completed status can only be changed by the task owner

**Relationships:**
- Task belongs to User (Many-to-One)
  - A User can have many Tasks
  - A Task belongs to one User
  - Referential integrity enforced by foreign key constraint

### Session (Implicit)
Represents an authenticated user session, containing user identity and permissions.

**Note:** Sessions are handled by Better Auth and the JWT implementation, not stored as database records.

**Attributes:**
- `user_id`: UUID
  - References the authenticated user
- `jwt_token`: String
  - Encrypted token containing user identity and permissions
- `expires_at`: DateTime
  - Expiration timestamp for the session

## State Transitions

### Task State Transitions
- **Pending → Completed**: When user marks task as complete
- **Completed → Pending**: When user unmarks task as complete

**Rules:**
- Only the task owner can change the completion status
- State changes are logged with updated_at timestamp

## Indexes

### Required Indexes
1. **User.email**: Unique index for fast authentication lookups
2. **Task.user_id**: Index for efficient retrieval of user-specific tasks
3. **Task.created_at**: Index for chronological sorting of tasks
4. **Task.completed**: Index for filtering completed vs pending tasks

## Constraints

### Database-Level Constraints
1. **Referential Integrity**: Foreign key constraint ensures user_id references valid user
2. **Email Uniqueness**: Unique constraint on User.email prevents duplicate accounts
3. **Not Null Constraints**: Ensures required fields are always populated
4. **Default Values**: Sets default values for fields like completed=False

### Application-Level Constraints
1. **Ownership Validation**: All task operations must be performed by the task owner
2. **Authentication Required**: All API endpoints require valid JWT
3. **Data Validation**: Input validation before database insertion