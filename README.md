# TaskFlow

TaskFlow is a full-stack task management platform built with **Spring Boot 3** and **React 19**. It provides stateless JWT authentication, role-based access control for USER and ADMIN roles, a paginated task dashboard, and an admin console for managing registered users. The REST API is secured by Spring Security 6 and fully documented via Swagger. The frontend is a responsive React SPA built with a custom vanilla CSS design system.

---

## Features

- **JWT Authentication** — Stateless login and registration with BCrypt password hashing
- **Role-Based Access Control** — USER and ADMIN roles enforced on both frontend routes and backend endpoints
- **Task CRUD** — Create, read, update, and delete tasks with status and priority filters
- **Search, Filter & Pagination** — Keyword search and status/priority filtering across all list views
- **Admin User Management** — Paginated user table with deletion constraints and cascade task cleanup
- **Responsive React UI** — Mobile-first layout with collapsible navigation and skeleton loaders
- **Swagger Documentation** — Interactive OpenAPI explorer at `/swagger-ui/index.html`
- **Docker Support** — Multi-stage Dockerfile and Docker Compose included
- **Layered Spring Boot Architecture** — Controller → Service → Repository separation of concerns
- **Accessibility** — Keyboard navigation, focus trapping in modals, and `prefers-reduced-motion` support

---

## Screenshots

### Login
![Login](docs/login.png)

### Register
![Register](docs/register.png)

### Dashboard
![Dashboard](docs/dashboard.png)

### Admin Panel
![Admin Panel](docs/admin.png)

---

## Tech Stack

| Layer       | Technology                              |
|-------------|------------------------------------------|
| Frontend    | React 19, Vite 8, React Router DOM       |
| Styling     | Vanilla CSS with CSS Custom Properties   |
| HTTP Client | Axios with request/response interceptors |
| Backend     | Spring Boot 3.5, Java 17                 |
| Security    | Spring Security 6, JWT (JJWT 0.12)      |
| Database    | MySQL 8.0                                |
| ORM         | Spring Data JPA / Hibernate              |
| Build       | Maven (backend), Vite (frontend)         |
| API Docs    | Springdoc OpenAPI / Swagger UI           |
| Containers  | Docker, Docker Compose                   |

---

## Architecture

```mermaid
flowchart TD
    subgraph Client_Layer ["Client Layer (Vite React SPA)"]
        direction TB
        UI[Browser Page Views]
        RL[React Router DOM]
        ACX[AuthContext]
        AX[Axios Client & Interceptors]
        UI ==> RL
        RL ==> ACX
        ACX ==> AX
    end

    subgraph Guard_Boundary ["Routing Guard Boundary"]
        PR[ProtectedRoute]
        PUB[PublicRoute]
        RL -.-> PR & PUB
    end

    subgraph API_Services ["Frontend API Services"]
        AUS[authService.js]
        TKS[taskService.js]
        ADS[adminService.js]
        AX ==> AUS & TKS & ADS
    end

    subgraph Network_Boundary ["HTTP Network Request REST APIs"]
        LGP["POST /api/v1/auth/login"]
        RGP["POST /api/v1/auth/register"]
        TKP["GET/POST/PUT/DELETE /api/v1/tasks"]
        ADP["GET/DELETE /api/v1/admin/users"]
        AUS ==> LGP & RGP
        TKS ==> TKP
        ADS ==> ADP
    end

    subgraph Security_Boundary ["Spring Security 6 Boundary"]
        FLT[JwtAuthenticationFilter]
        SEC[Spring Security Context]
        LGP & RGP & TKP & ADP ==> FLT
        FLT ==> SEC
    end

    subgraph Backend_Controllers ["Spring Boot REST Controllers"]
        AC[AuthController]
        TC[TaskController]
        ADC[AdminController]
        SEC ==> AC & TC & ADC
    end

    subgraph Backend_Services ["Business Logic Service Layer"]
        BAS[AuthService]
        BTS[TaskService]
        BADS[AdminService]
        AC ==> BAS
        TC ==> BTS
        ADC ==> BADS
    end

    subgraph Data_Persistence ["JPA Data Access Repositories"]
        UR[UserRepository]
        TR[TaskRepository]
        BAS ==> UR
        BTS ==> TR
        BADS ==> UR
    end

    subgraph Database_Layer ["MySQL 8.0 Database"]
        UT[users Table]
        TT[tasks Table]
        UR ==> UT
        TR ==> TT
        TT -- "user_id FK (Cascade Delete)" --> UT
    end

    classDef client fill:#3b82f6,stroke:#1d4ed8,color:#fff;
    classDef boundary fill:#10b981,stroke:#047857,color:#fff;
    classDef service fill:#8b5cf6,stroke:#6d28d9,color:#fff;
    classDef backend fill:#f59e0b,stroke:#b45309,color:#fff;
    classDef db fill:#6b7280,stroke:#374151,color:#fff;

    class UI,RL,ACX,AX client;
    class PR,PUB,FLT,SEC,LGP,RGP,TKP,ADP boundary;
    class AUS,TKS,ADS,BAS,BTS,BADS service;
    class AC,TC,ADC,UR,TR backend;
    class UT,TT db;
```

### Request Lifecycle

```
Browser → React Router → AuthContext → Axios (Bearer JWT)
  → Spring Security (JwtAuthenticationFilter)
  → REST Controller → Service → JPA Repository → MySQL
  → JSON Response → React component state update
```

---

## Project Structure

```
TASKFLOW/
├── BACKEND/
│   └── src/main/java/com/taskflow/
│       ├── config/          # OpenAPI / Swagger configuration
│       ├── controller/      # AuthController, TaskController, AdminController
│       ├── dto/             # Request and Response DTOs
│       ├── entity/          # User, Task JPA entities
│       ├── enums/           # Role, TaskStatus, TaskPriority
│       ├── exception/       # GlobalExceptionHandler, custom exceptions
│       ├── repository/      # UserRepository, TaskRepository
│       ├── security/        # JWT filter, JwtService, SecurityConfig
│       ├── service/         # AuthService, TaskService, AdminService
│       └── util/            # TaskMapper
│
└── FRONTEND/
    └── src/
        ├── components/
        │   ├── common/      # Toast notifications
        │   └── ui/          # Button, FormInput, EmptyState, SkeletonCard, ConfirmModal
        ├── context/         # AuthContext (JWT + user session state)
        ├── hooks/           # useDebounce
        ├── layouts/         # MainLayout, AuthLayout
        ├── pages/           # Login, Register, Dashboard, Admin, NotFound
        ├── services/        # axiosClient, authService, taskService, adminService
        ├── styles/          # variables.css, global.css, App.css
        └── utils/           # Constants, route paths, date formatters
```

---

## Database Schema

### `users`

| Column       | Type         | Notes                          |
|--------------|--------------|--------------------------------|
| `id`         | BIGINT       | Primary key, auto-increment    |
| `name`       | VARCHAR(100) | Required                       |
| `email`      | VARCHAR      | Unique, required               |
| `password`   | VARCHAR      | BCrypt encoded                 |
| `role`       | ENUM         | `USER` or `ADMIN`              |
| `created_at` | DATETIME     | Auto-set on insert             |

### `tasks`

| Column        | Type         | Notes                                       |
|---------------|--------------|---------------------------------------------|
| `id`          | BIGINT       | Primary key, auto-increment                 |
| `title`       | VARCHAR(255) | Required                                    |
| `description` | TEXT         | Optional                                    |
| `status`      | ENUM         | `TODO`, `IN_PROGRESS`, `COMPLETED`          |
| `priority`    | ENUM         | `LOW`, `MEDIUM`, `HIGH`                     |
| `due_date`    | DATE         | Optional                                    |
| `user_id`     | BIGINT (FK)  | References `users(id)` — **CASCADE DELETE** |
| `created_at`  | DATETIME     | Auto-set on insert                          |
| `updated_at`  | DATETIME     | Auto-updated on change                      |

> Deleting a user automatically deletes all their associated tasks.

---

## API Endpoints

### Authentication (Public)

| Method | Endpoint                  | Description                      |
|--------|---------------------------|----------------------------------|
| POST   | `/api/v1/auth/register`   | Register a new user account      |
| POST   | `/api/v1/auth/login`      | Authenticate and receive a JWT   |
| GET    | `/api/v1/health`          | Application health check         |

### Tasks (Requires JWT)

| Method | Endpoint              | Description                                         |
|--------|-----------------------|-----------------------------------------------------|
| GET    | `/api/v1/tasks`       | Paginated list with status, priority, search filters |
| GET    | `/api/v1/tasks/{id}`  | Get a task by ID (owner only)                       |
| POST   | `/api/v1/tasks`       | Create a new task                                   |
| PUT    | `/api/v1/tasks/{id}`  | Update a task (owner only)                          |
| DELETE | `/api/v1/tasks/{id}`  | Delete a task (owner only)                          |

### Admin (Requires ADMIN role)

| Method | Endpoint                    | Description                                      |
|--------|-----------------------------|--------------------------------------------------|
| GET    | `/api/v1/admin/users`       | Paginated user list with search                  |
| GET    | `/api/v1/admin/users/{id}`  | Get a single user by ID                          |
| DELETE | `/api/v1/admin/users/{id}`  | Delete user and all their tasks (cascade)         |

### API Documentation

Every REST endpoint is documented using OpenAPI 3 via Springdoc. The interactive Swagger UI is available after starting the backend:

```
http://localhost:8080/swagger-ui/index.html
```

---

## Security

- **BCrypt Password Hashing** — Passwords are never stored in plain text
- **Stateless JWT** — Tokens are validated on every request via `JwtAuthenticationFilter`
- **Role-Based Access Control** — `@PreAuthorize("hasRole('ADMIN')")` on all admin endpoints
- **Input Validation** — Bean Validation on all request DTOs with structured error responses
- **Protected Routes** — Frontend redirects unauthenticated users to `/login`
- **Self-Deletion Protection** — Admins cannot delete their own account
- **Last-Admin Protection** — The last remaining admin account cannot be deleted

---

## Core Modules

### Authentication
- JWT-based stateless registration and login
- BCrypt password encoding
- Role assignment on registration (default: `USER`)
- Axios interceptors automatically attach Bearer tokens and handle 401 expiry

### Task Dashboard
- Full CRUD with paginated grid layout
- Status and priority filters with debounced keyword search
- Animated statistic counters and shimmer skeleton loaders
- Empty state and error state views for all async requests

### Admin Console
- Paginated user management with search
- Responsive table on desktop, stacked cards on mobile
- Cascade deletion: removing a user also removes all their tasks
- Self-deletion and last-admin deletion blocked with toast feedback

---

## Local Setup

### Prerequisites

- Java 17+
- Node.js v18+
- MySQL 8.0 (or Docker)

### Backend Setup

1. Start MySQL and create the database:
   ```sql
   CREATE DATABASE IF NOT EXISTS taskflow;
   ```

2. Configure connection in `BACKEND/src/main/resources/application-dev.properties`:
   ```properties
   spring.datasource.url=jdbc:mysql://localhost:3306/taskflow
   spring.datasource.username=YOUR_USERNAME
   spring.datasource.password=YOUR_PASSWORD
   ```

3. Start the Spring Boot server:
   ```bash
   cd BACKEND
   ./mvnw.cmd spring-boot:run
   ```
   API available at: `http://localhost:8080`

### Frontend Setup

1. Install dependencies and start the dev server:
   ```bash
   cd FRONTEND
   npm install
   npm run dev
   ```
   App available at: `http://localhost:5173`

2. To verify a production build:
   ```bash
   npm run build
   ```

### Docker (Optional)

Start both MySQL and the Spring Boot backend using Docker Compose:

```bash
cd BACKEND
docker-compose up --build -d
```

---

## Environment Variables

| Variable            | Description                                | Default              |
|---------------------|--------------------------------------------|----------------------|
| `DB_URL`            | JDBC connection string                     | `localhost:3306/taskflow` |
| `DB_USERNAME`       | Database username                          | —                    |
| `DB_PASSWORD`       | Database password                          | —                    |
| `JWT_SECRET`        | Secret key for signing JWT tokens          | —                    |
| `JWT_EXPIRATION_MS` | Token expiry in milliseconds               | `86400000` (24h)     |

---

## Default User Role

Every newly registered account is assigned the **USER** role automatically. To promote an account to ADMIN, run the following SQL against your database:

```sql
UPDATE users
SET role = 'ADMIN'
WHERE email = 'YOUR_EMAIL@example.com';
```

---

## Role Access Matrix

| Route / Endpoint          | Guest | USER | ADMIN |
|---------------------------|:-----:|:----:|:-----:|
| `/login`, `/register`     | ✓     | ✓    | ✓     |
| `/dashboard`              | ✗     | ✓    | ✓     |
| `/admin`                  | ✗     | ✗    | ✓     |
| `GET /api/v1/tasks`       | ✗     | ✓    | ✓     |
| `DELETE /api/v1/tasks`    | ✗     | ✓    | ✓     |
| `GET /api/v1/admin/**`    | ✗     | ✗    | ✓     |
| `DELETE /api/v1/admin/**` | ✗     | ✗    | ✓     |

---

## Future Improvements

- Redis caching for frequently accessed data
- WebSocket support for real-time task updates
- Email notifications and verification
- CI/CD pipeline integration
- Kubernetes deployment manifests

---

## License

This project was developed for educational and internship evaluation purposes.
