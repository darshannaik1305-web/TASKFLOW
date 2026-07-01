# TaskFlow — Full Platform Architecture

```
┌─────────────────────────────────────────────────────────────────────────────────────────────┐
│                              CLIENT LAYER  (Browser)                                        │
│                           http://localhost:5173                                             │
│                                                                                             │
│  ┌──────────────────────────────────────────────────────────────────────────────────────┐   │
│  │                        React 19 SPA  (Vite v8)                                      │   │
│  │                                                                                      │   │
│  │   ┌──────────────┐  ┌──────────────────┐  ┌──────────────────┐  ┌────────────────┐  │   │
│  │   │  Login Page  │  │  Register Page   │  │  Dashboard Page  │  │   Admin Page   │  │   │
│  │   │  /login      │  │  /register       │  │  /dashboard      │  │   /admin       │  │   │
│  │   └──────┬───────┘  └────────┬─────────┘  └────────┬─────────┘  └───────┬────────┘  │   │
│  │          │                   │                      │                    │           │   │
│  │          └───────────────────┴──────────────────────┴────────────────────┘           │   │
│  │                                          │                                           │   │
│  │                               ┌──────────▼──────────┐                               │   │
│  │                               │   React Router DOM  │                               │   │
│  │                               │  ProtectedRoute     │                               │   │
│  │                               │  PublicRoute        │                               │   │
│  │                               └──────────┬──────────┘                               │   │
│  │                                          │                                           │   │
│  │                               ┌──────────▼──────────┐                               │   │
│  │                               │     AuthContext     │                               │   │
│  │                               │  JWT Token          │                               │   │
│  │                               │  User Name / Role   │                               │   │
│  │                               │  Login / Logout     │                               │   │
│  │                               └──────────┬──────────┘                               │   │
│  │                                          │                                           │   │
│  │         ┌────────────────────────────────┼────────────────────────────┐             │   │
│  │         │                                │                            │             │   │
│  │  ┌──────▼───────┐              ┌─────────▼────────┐        ┌─────────▼─────────┐   │   │
│  │  │ authService  │              │  taskService     │        │   adminService    │   │   │
│  │  │ .login()     │              │  .getTasks()     │        │   .getUsers()     │   │   │
│  │  │ .register()  │              │  .createTask()   │        │   .deleteUser()   │   │   │
│  │  │ .logout()    │              │  .updateTask()   │        │   .getUser()      │   │   │
│  │  │              │              │  .deleteTask()   │        │                   │   │   │
│  │  └──────┬───────┘              └─────────┬────────┘        └─────────┬─────────┘   │   │
│  │         │                                │                            │             │   │
│  │         └────────────────────────────────┼────────────────────────────┘             │   │
│  │                                          │                                           │   │
│  │                               ┌──────────▼──────────┐                               │   │
│  │                               │    axiosClient.js   │                               │   │
│  │                               │  baseURL :8080      │                               │   │
│  │                               │  Bearer JWT header  │                               │   │
│  │                               │  401 → auto logout  │                               │   │
│  │                               └──────────┬──────────┘                               │   │
│  └─────────────────────────────────────────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────┬───────────────────────────────────┘
                                                          │ HTTP REST Requests
                                                          │ (JSON / Bearer Token)
┌─────────────────────────────────────────────────────────▼───────────────────────────────────┐
│                           BACKEND LAYER  (Spring Boot 3)                                    │
│                           http://localhost:8080                                             │
│                                                                                             │
│  ┌──────────────────────────────────────────────────────────────────────────────────────┐   │
│  │                      Spring Security 6 Filter Chain                                  │   │
│  │                                                                                      │   │
│  │   Incoming Request                                                                   │   │
│  │        │                                                                             │   │
│  │        ▼                                                                             │   │
│  │   ┌────────────────────────────────────────┐                                        │   │
│  │   │      JwtAuthenticationFilter           │                                        │   │
│  │   │  • Extract Bearer token from header    │                                        │   │
│  │   │  • Validate JWT signature & expiry     │                                        │   │
│  │   │  • Load UserDetails from database      │                                        │   │
│  │   │  • Set SecurityContext authentication  │                                        │   │
│  │   └──────────────────┬─────────────────────┘                                        │   │
│  │                      │                                                               │   │
│  │          ┌───────────┴───────────┐                                                   │   │
│  │     ✓ Valid JWT               ✗ Invalid JWT                                          │   │
│  │          │                       │                                                   │   │
│  │          ▼                       ▼                                                   │   │
│  │   Security Context       JwtAuthenticationEntryPoint                                 │   │
│  │   Authenticated          → 401 Unauthorized JSON                                     │   │
│  └──────────────────────────────────────────────────────────────────────────────────────┘   │
│                                        │                                                    │
│  ┌─────────────────────────────────────▼────────────────────────────────────────────────┐   │
│  │                           REST Controller Layer                                      │   │
│  │                                                                                      │   │
│  │  ┌─────────────────────┐  ┌──────────────────────┐  ┌──────────────────────────┐    │   │
│  │  │   AuthController    │  │   TaskController     │  │     AdminController      │    │   │
│  │  │  /api/v1/auth/**    │  │   /api/v1/tasks/**   │  │   /api/v1/admin/**       │    │   │
│  │  │                     │  │                      │  │  @PreAuthorize(ADMIN)     │    │   │
│  │  │  POST /register     │  │  GET    /tasks       │  │                          │    │   │
│  │  │  POST /login        │  │  POST   /tasks       │  │  GET  /users             │    │   │
│  │  │                     │  │  GET    /tasks/{id}  │  │  GET  /users/{id}        │    │   │
│  │  │                     │  │  PUT    /tasks/{id}  │  │  DELETE /users/{id}      │    │   │
│  │  │                     │  │  DELETE /tasks/{id}  │  │                          │    │   │
│  │  └──────────┬──────────┘  └──────────┬───────────┘  └────────────┬─────────────┘   │   │
│  └────────────────────────────────────────────────────────────────────────────────────┘    │
│                │                         │                            │                     │
│  ┌─────────────▼─────────────────────────▼────────────────────────────▼─────────────────┐  │
│  │                           Service Layer (Business Logic)                              │  │
│  │                                                                                       │  │
│  │  ┌─────────────────────┐  ┌──────────────────────┐  ┌──────────────────────────┐     │  │
│  │  │     AuthService     │  │     TaskService      │  │      AdminService        │     │  │
│  │  │                     │  │                      │  │                          │     │  │
│  │  │  register()         │  │  getAllTasks()        │  │  getAllUsers()            │     │  │
│  │  │  • Check duplicate  │  │  createTask()        │  │  getUserById()           │     │  │
│  │  │  • BCrypt encode    │  │  updateTask()        │  │  deleteUser()            │     │  │
│  │  │  • Save USER role   │  │  deleteTask()        │  │  • Block self-delete     │     │  │
│  │  │                     │  │  • Owner-restricted  │  │  • Block last admin      │     │  │
│  │  │  login()            │  │                      │  │    delete                │     │  │
│  │  │  • Authenticate     │  │  (Uses               │  │                          │     │  │
│  │  │  • Generate JWT     │  │   CurrentUserService)│  │  (Uses                   │     │  │
│  │  │                     │  │                      │  │   CurrentUserService)    │     │  │
│  │  └──────────┬──────────┘  └──────────┬───────────┘  └────────────┬─────────────┘   │  │
│  └────────────────────────────────────────────────────────────────────────────────────┘   │
│               │                          │                            │                    │
│  ┌────────────▼──────────────────────────▼────────────────────────────▼────────────────┐  │
│  │                           JPA Repository Layer                                       │  │
│  │                                                                                      │  │
│  │             ┌─────────────────────────┐   ┌─────────────────────────┐               │  │
│  │             │    UserRepository       │   │    TaskRepository       │               │  │
│  │             │  findByEmail()          │   │  findByUserId()         │               │  │
│  │             │  existsByEmail()        │   │  findByStatus()         │               │  │
│  │             │  countByRole()          │   │  findByPriority()       │               │  │
│  │             └────────────┬────────────┘   └────────────┬────────────┘               │  │
│  └─────────────────────────────────────────────────────────────────────────────────────┘  │
└──────────────────────────────────────────────────┬──────────────────────────────────────────┘
                                                   │ JDBC / Hibernate ORM
┌──────────────────────────────────────────────────▼──────────────────────────────────────────┐
│                              DATABASE LAYER  (MySQL 8.0)                                    │
│                              taskflow schema                                                │
│                                                                                             │
│   ┌──────────────────────────────────┐     ┌───────────────────────────────────────────┐   │
│   │         users table              │     │              tasks table                  │   │
│   │                                  │     │                                           │   │
│   │  id          BIGINT  PK AUTO     │     │  id          BIGINT  PK AUTO             │   │
│   │  name        VARCHAR(100)        │     │  title       VARCHAR(255)                │   │
│   │  email       VARCHAR UNIQUE      │     │  description TEXT                        │   │
│   │  password    VARCHAR (BCrypt)    │◄────│  status      ENUM(TODO/IN_PROGRESS/DONE) │   │
│   │  role        ENUM(USER/ADMIN)    │  FK │  priority    ENUM(LOW/MEDIUM/HIGH)       │   │
│   │  created_at  DATETIME            │     │  due_date    DATE                        │   │
│   │                                  │     │  user_id     BIGINT  FK  [CASCADE DEL]   │   │
│   └──────────────────────────────────┘     │  created_at  DATETIME                   │   │
│                                            │  updated_at  DATETIME                   │   │
│                                            └───────────────────────────────────────────┘   │
│                                                                                             │
│   ⚠  CASCADE DELETE: Deleting a user automatically deletes all their tasks.               │
└─────────────────────────────────────────────────────────────────────────────────────────────┘


═══════════════════════════════════════════════════════════════════════════════
                    REQUEST FLOW SUMMARY
═══════════════════════════════════════════════════════════════════════════════

  1. Browser         → Renders React views via React Router DOM
  2. Route Guard     → ProtectedRoute checks AuthContext for JWT + role
  3. API Service     → Calls authService / taskService / adminService
  4. Axios Client    → Attaches Authorization: Bearer <JWT> to every request
  5. Spring Security → JwtAuthenticationFilter validates token
  6. Controllers     → Routes request to AuthController / TaskController / AdminController
  7. Services        → Applies business rules (owner checks, admin constraints)
  8. Repositories    → Executes JPA queries against MySQL
  9. MySQL           → Returns data through JPA → Service → Controller → JSON response
  10. Axios Client   → Returns response to React component / updates state

═══════════════════════════════════════════════════════════════════════════════
                    PORT REFERENCE
═══════════════════════════════════════════════════════════════════════════════

  Frontend (Vite Dev Server)       → http://localhost:5173
  Backend  (Spring Boot)           → http://localhost:8080
  Swagger UI (API Docs)            → http://localhost:8080/swagger-ui/index.html
  MySQL Database                   → localhost:3306 / database: taskflow

═══════════════════════════════════════════════════════════════════════════════
                    ROLE ACCESS MATRIX
═══════════════════════════════════════════════════════════════════════════════

  Route              │ Guest │ USER  │ ADMIN
  ───────────────────┼───────┼───────┼───────
  /login             │  ✓    │  ✓    │  ✓
  /register          │  ✓    │  ✓    │  ✓
  /dashboard         │  ✗    │  ✓    │  ✓
  /admin             │  ✗    │  ✗    │  ✓
  /api/v1/tasks/**   │  ✗    │  ✓    │  ✓
  /api/v1/admin/**   │  ✗    │  ✗    │  ✓

═══════════════════════════════════════════════════════════════════════════════
```
