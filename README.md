# To-Do Task Application

This is a simple To-Do task web application that allows users to create, view, and complete tasks. The application is built using a full-stack architecture with a backend API, a frontend SPA, and a relational database.

## Project Structure

```
todo-app
├── backend                # Backend application
│   ├── src                # Source code for the backend
│   ├── tests              # Tests for the backend
│   ├── Dockerfile         # Dockerfile for backend
│   ├── package.json       # Backend dependencies and scripts
│   └── tsconfig.json      # TypeScript configuration for backend
├── frontend               # Frontend application
│   ├── src                # Source code for the frontend
│   ├── tests              # Tests for the frontend
│   ├── Dockerfile         # Dockerfile for frontend
│   ├── package.json       # Frontend dependencies and scripts
│   └── tsconfig.json      # TypeScript configuration for frontend
├── database               # Database initialization scripts
│   └── init.sql          # SQL commands to initialize the database
├── docker-compose.yml      # Docker Compose configuration
└── README.md              # Project documentation
```

## Technologies Used

- **Backend**: Node.js with Express, TypeScript, Sequelize ORM
- **Frontend**: React, TypeScript, Axios
- **Database**: MySQL 8.0
- **Testing**: Jest for unit and integration tests
- **Containerization**: Docker & Docker Compose

## Getting Started

### Prerequisites

- Docker
- Docker Compose

### Running the Application

1. Clone the repository:
   ```bash
   git clone <repository-url>
   cd todo-app
   ```

2. Build and run the application using Docker Compose:
   ```bash
   docker compose up --build
   ```

3. Access the application:
   - Frontend: Open your browser and navigate to `http://localhost:3000`
   - Backend API: Access the API at `http://localhost:5000/api/tasks`
   - Database: MySQL on `localhost:3306`

### Database Initialization

The database will be initialized automatically using the `init.sql` script when the containers are started.

### API Endpoints

- `POST /api/tasks` - Create a new task
- `GET /api/tasks` - Retrieve the most recent 5 incomplete tasks
- `DELETE /api/tasks/:id` - Mark a task as completed (removes from active list)

### Running Tests

To run the tests for the backend and frontend:

- For backend tests:
  ```bash
  cd backend
  npm test
  ```

- For frontend tests:
  ```bash
  cd frontend  
  npm test
  ```

### Local Development

If you want to run without Docker:

1. Install dependencies:
   ```bash
   cd backend && npm install
   cd ../frontend && npm install
   ```

2. Start MySQL locally or use Docker for database only:
   ```bash
   docker run -d --name todo-db -e MYSQL_ROOT_PASSWORD=rootpassword -e MYSQL_DATABASE=todo_db -e MYSQL_USER=user -e MYSQL_PASSWORD=password -p 3306:3306 mysql:8.0
   ```

3. Run backend and frontend:
   ```bash
   # Terminal 1 - Backend
   cd backend && npm start
   
   # Terminal 2 - Frontend  
   cd frontend && npm start
   ```

## Features

- ✅ Create tasks with title and description
- ✅ View 5 most recent active tasks
- ✅ Mark tasks as completed
- ✅ Responsive UI design
- ✅ Real-time task updates
- ✅ Error handling and loading states

## Contributing

Feel free to submit issues or pull requests for improvements or bug fixes.

