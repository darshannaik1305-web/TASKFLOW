# TaskFlow API Backend

TaskFlow API is a production-ready, secure task management backend application built with **Spring Boot 3**, **Spring Security 6**, and **MySQL**. It features complete JWT authentication, role-based access control, paginated filtering and search, and is fully dockerized.

---

## Architecture Diagram

```mermaid
flowchart TD
    subgraph Client Layer
        C[Client / Postman / Frontend]
    end

    subgraph Controller Layer (API Gateways)
        direction TB
        AC[AuthController]
        TC[TaskController]
        ADC[AdminController]
        HC[HealthController]
    end

    subgraph Security Boundary
        F[JwtAuthenticationFilter]
        S[Spring Security Context]
    end

    subgraph Service Layer (Business Domain)
        AS[AuthService]
        TS[TaskService]
        ADS[AdminService]
        CUS[CurrentUserService]
    end

    subgraph Data Layer (Persistence)
        UR[UserRepository]
        TR[TaskRepository]
    end

    subgraph Database
        DB[(MySQL Database / H2)]
    end

    C ==> F
    F ==> S
    S ==> AC & TC & ADC & HC
    AC ==> AS
    TC ==> TS
    ADC ==> ADS
    
    AS & TS & ADS ==> CUS
    AS ==> UR
    ADS ==> UR
    TS ==> TR
    UR & TR ==> DB
```

---

## Features

- **JWT Authentication**: Secure stateless session authentication using JSON Web Tokens.
- **Role-Based Access Control**: Standard users manage their own tasks, while administrators have query/delete permissions on user pools.
- **Task CRUD Operations**: Complete creation, retrieval, modification, and deletion lifecycle.
- **Pagination, Sorting & Search**: Optimized page requests with customizable page counts, sorting directions, and keyword queries on task properties.
- **Global Exception Handling**: Returns a unified `ErrorResponse` payload structure consistently for all HTTP errors.
- **Swagger Documentation**: Interactive API documentation generated using Springdoc OpenAPI Swagger UI.
- **Docker Support**: Containerized build and run stages using multi-stage Dockerfiles and Docker Compose orchestration.
- **Health Check API**: Custom status endpoints combined with Spring Boot Actuator metrics.
- **Production Profiles**: Separated configurations (`application-dev.properties` and `application-prod.properties`) for clean environments.
- **Environment Variable Support**: Sensible development fallbacks combined with environment variables for database URLs, credentials, and JWT keys.

---

## Tech Stack

- **Core Framework**: Spring Boot 3.5 (Java 17)
- **Database**: MySQL 8.0 / H2 In-Memory (Test profile)
- **Security**: Spring Security 6 (JWT via JJWT 0.12.6, BCrypt)
- **APIs**: REST with Spring Web
- **Documentation**: Springdoc OpenAPI Swagger 2.8
- **Orchestration**: Docker & Docker Compose
- **Build Tool**: Maven

---

## Folder Structure

```
com.taskflow
├── config          # Global configurations (Swagger OpenAPI definitions)
├── controller      # REST API Controllers (Auth, Task, Admin, Health)
├── dto             # Data Transfer Objects (Requests, Responses)
├── entity          # JPA Entities (User, Task)
├── enums           # Shared Enums (Role, TaskPriority, TaskStatus)
├── exception       # Exception classes and Global Exception Handler
├── repository      # JPA Database Repositories (UserRepository, TaskRepository)
├── security        # JWT filter, Service, EntryPoint, and Security filter chains
├── service         # Business Domain Services (Auth, Task, Admin, CurrentUser)
└── util            # Utility classes (TaskMapper DTO mapper)
```

---

## Setup Instructions

### 1. Local Configuration (Without Docker)

#### Pre-requisites:
- JDK 17
- Maven 3.x
- Running MySQL instance

#### Steps:
1. Initialize a database named `taskflow` in MySQL.
2. Verify / configure development properties in `src/main/resources/application-dev.properties`.
3. Build and package the application:
   ```bash
   ./mvnw.cmd clean package
   ```
4. Start the application with the `dev` profile active:
   ```bash
   java -jar -Dspring.profiles.active=dev target/BACKEND-0.0.1-SNAPSHOT.jar
   ```

---

### 2. Run Containerized (With Docker & Docker Compose)

#### Pre-requisites:
- Docker Engine
- Docker Compose v2+

#### Steps:
1. Ensure ports `8080` (App) and `3306` (MySQL) are free.
2. Build and run the services in the background:
   ```bash
   docker-compose up --build -d
   ```
3. Docker Compose will start:
   - MySQL database
   - Spring Boot app (waiting until database healthcheck responds UP)

---

## Environment Variables

Configure these settings inside your environment or a `.env` file before executing Docker containers:

| Variable | Description | Default (Local) |
| :--- | :--- | :--- |
| `DB_URL` | JDBC database connection string | `jdbc:mysql://localhost:3306/taskflow` |
| `DB_USERNAME` | Database connection username | `root` |
| `DB_PASSWORD` | Database connection password | `Correct@1` |
| `JWT_SECRET` | Secret key for signing JSON Web Tokens | `your_jwt_secret_key_placeholder...` |
| `JWT_EXPIRATION_MS` | JWT expiration time in milliseconds | `86400000` (24 hours) |

---

## API Endpoints Summary

### Public/Auth Endpoints
- `POST /api/v1/auth/register` - Create user account
- `POST /api/v1/auth/login` - Authenticate and get JWT token
- `GET /api/v1/health` - Check application context status

### Task Management (Requires JWT Bearer Token)
- `POST /api/v1/tasks` - Create a new task (automatically assigned to the logged-in user)
- `GET /api/v1/tasks` - Get paginated/sorted tasks. Supports `?status=...`, `?priority=...`, or `?search=...` parameters.
- `GET /api/v1/tasks/{id}` - Retrieve task details (restricted to owner)
- `PUT /api/v1/tasks/{id}` - Update a task (restricted to owner)
- `DELETE /api/v1/tasks/{id}` - Delete a task (restricted to owner)

### Administrator Operations (Requires JWT Token with ADMIN Role)
- `GET /api/v1/admin/users` - View registered user summary records (paginated, supports `?search=...` filtering)
- `GET /api/v1/admin/users/{id}` - View individual user summaries
- `DELETE /api/v1/admin/users/{id}` - Delete user account (restricted from deleting self or last admin). Automatically cascades to delete all tasks belonging to the user.

---

## Interactive Documentation & Testing

### Swagger UI
After starting the application, the interactive OpenAPI Swagger UI is available at:
`http://localhost:8080/swagger-ui/index.html`

#### Swagger Screen Preview
*A look at our interactive Swagger endpoint playground:*
![Swagger API Documentation Interface](file:///e:/TASKFLOW/BACKEND/docs/swagger_preview.jpg)

### Postman Testing
Import endpoints into Postman and verify operations.
#### Postman Execution Preview
*Testing authorization headers and REST responses inside Postman:*
![Postman API Validation Preview](file:///e:/TASKFLOW/BACKEND/docs/postman_preview.jpg)

---

## Future Enhancements

- **Soft Delete**: Support soft deletions of tasks/users via custom status fields.
- **Task Sharing**: Enable collaboration by allowing users to share tasks.
- **Email Notifications**: Alert users when task due dates are approaching.
- **User Activity Audit Log**: Log details of administrative modifications and security accesses.
