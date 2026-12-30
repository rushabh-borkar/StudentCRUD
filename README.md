# StudentCRUD

A full-stack Student Management System with JWT authentication and role-based access control.

## Features

- Admin and User login
- Add and view student records
- Edit and delete records (Admin only)
- JWT-based authentication
- Password hashing using bcrypt
- MongoDB database integration
- Responsive React frontend

## Tech Stack

| Layer | Technology |
|---|---|
| Frontend | React, Vite, CSS, Axios |
| Backend | Node.js, Express.js |
| Database | MongoDB, Mongoose |
| Authentication | JWT, bcryptjs |

## Project Structure

```text
StudentCRUD/
├── backend/
│   ├── config/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── .env.example
│   └── server.js
├── frontend/
│   ├── src/
│   ├── public/
│   └── package.json
├── vercel.json
└── README.md
```

## Role Permissions

| Operation | Admin | User |
|---|---|---|
| Login | ✅ | ✅ |
| View students | ✅ | ✅ |
| Add students | ✅ | ✅ |
| Edit students | ✅ | ❌ |
| Delete students | ✅ | ❌ |

## Installation

### Prerequisites

- Node.js
- npm
- MongoDB or MongoDB Atlas

### 1. Clone the Repository

```bash
git clone https://github.com/rushabh-borkar/StudentCRUD.git
cd StudentCRUD
```

### 2. Configure Backend

Copy `backend/.env.example` to `backend/.env`.

Configure the following environment variables:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secure_random_secret

ADMIN_USERNAME=Administrator
ADMIN_EMAIL=admin@example.com
ADMIN_PASSWORD=your_strong_admin_password

USER_USERNAME=Student User
USER_EMAIL=user@example.com
USER_PASSWORD=your_strong_user_password
```

### 3. Start Backend

```bash
cd backend
npm install
npm start
```

### 4. Start Frontend

Open another terminal from the project root.

```bash
cd frontend
npm install
npm run dev
```

Open the URL displayed by Vite.

## API Endpoints

| Method | Endpoint | Access |
|---|---|---|
| POST | `/api/auth/login` | Public |
| GET | `/api/students` | Admin, User |
| POST | `/api/students` | Admin, User |
| PUT | `/api/students/:id` | Admin |
| DELETE | `/api/students/:id` | Admin |

## Security

- Passwords are hashed using bcrypt.
- Protected endpoints require JWT authentication.
- Admin permissions are enforced on the backend.
- Environment variables must remain private.
- Never commit `.env` or database credentials.

## Deployment

The repository includes a `vercel.json` configuration.

Configure the backend environment variables in your deployment platform before deploying.

## Author

**Rushabh Borkar**

[GitHub](https://github.com/rushabh-borkar)
