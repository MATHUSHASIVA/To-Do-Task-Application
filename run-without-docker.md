# Running Without Docker (Backup Method)

If Docker installation fails, you can run components separately:

## Prerequisites
- Node.js (v16+)
- MySQL (local installation)

## Steps

### 1. Setup Database
```sql
-- Install MySQL locally or use online service
CREATE DATABASE todo_db;
USE todo_db;

CREATE TABLE task (
  id INT AUTO_INCREMENT PRIMARY KEY,
  title VARCHAR(255) NOT NULL,
  description TEXT,
  completed BOOLEAN DEFAULT FALSE,
  createdAt DATETIME DEFAULT CURRENT_TIMESTAMP,
  updatedAt DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);
```

### 2. Update Backend Config
In `backend/src/config/database.ts`, update connection details:
```typescript
const sequelize = new Sequelize('todo_db', 'your_username', 'your_password', {
  host: 'localhost',
  port: 3306,
  dialect: 'mysql',
});
```

### 3. Start Backend
```powershell
cd backend
npm install
npm start
# Should run on http://localhost:5000
```

### 4. Start Frontend
```powershell
cd frontend
npm install
npm start
# Should run on http://localhost:3000
```

## Testing
- Frontend: http://localhost:3000
- Backend API: http://localhost:5000/api/tasks