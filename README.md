# ResearchHub Web Application

## 📌 Overview

ResearchHub is a full-stack web application that allows users to register, log in, and manage research projects and artifacts. The application demonstrates secure authentication, session management, and authorization using modern web technologies.

---

## 🚀 Features

### 🔐 Authentication & Security

* User registration with unique username and email
* Password hashing using bcrypt
* Login authentication
* Session-based authentication using express-session
* Cookie-based session tracking (`connect.sid`)
* Logout functionality

### 🔒 Authorization

* Protected routes (only logged-in users can access)
* Users can only edit/delete their own projects and artifacts
* Unauthorized access returns proper HTTP status codes (401/403)

### 📁 Project Management

* Create, view, update, and delete research projects
* Each project includes:

  * Title
  * Description
  * Research field
  * Creation date

### 📄 Artifact Management

* Add artifacts to projects
* Edit and delete artifacts
* Each artifact includes:

  * Title
  * Description
  * Linked project

### 🌐 Frontend (Angular)

* Login & Registration pages
* Dashboard
* Projects page
* Project details page
* Artifact management
* Route protection using Angular guards

---

## 🛠️ Technologies Used

### Backend

* Node.js
* Express.js
* MongoDB
* Mongoose
* bcrypt
* express-session
* connect-mongo
* CORS

### Frontend

* Angular
* TypeScript
* HTML/CSS

---

## 📂 Project Structure

```
ResearchHub/
│
├── backend/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── app.js
│   └── .env
│
├── researchhub-frontend/
│   ├── src/app/
│   │   ├── guards/
│   │   ├── services/
│   │   ├── pages/
│   │   ├── app.routes.ts
│   │   ├── app.component.ts
│   │   └── app.config.ts
│   └── proxy.conf.json
│
└── README.md
```

---

## ⚙️ Installation & Setup

### 1️⃣ Clone the repository

```
git clone <your-repo-link>
cd ResearchHub
```

---

### 2️⃣ Backend Setup

```
cd backend
npm install
```

Create a `.env` file:

```
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/researchhub
SESSION_SECRET=researchhubsecret123
```

Run backend:

```
npm run dev
```

---

### 3️⃣ Frontend Setup

```
cd researchhub-frontend
npm install
```

Run Angular app:

```
ng serve --proxy-config proxy.conf.json
```

App runs at:

```
http://localhost:4200
```

---

## 🔗 API Endpoints

### Authentication

* POST `/api/register`
* POST `/api/login`
* POST `/api/logout`
* GET `/api/profile`

### Projects

* GET `/api/projects`
* POST `/api/projects`
* GET `/api/projects/:id`
* PUT `/api/projects/:id`
* DELETE `/api/projects/:id`

### Artifacts

* GET `/api/artifacts/:projectId`
* POST `/api/artifacts`
* PUT `/api/artifacts/:id`
* DELETE `/api/artifacts/:id`

---

## 🧪 Testing

The application was tested for:

* Successful registration
* Duplicate user rejection
* Successful login
* Invalid login handling
* Session cookie creation
* Protected route access
* Unauthorized access after logout
* Project CRUD functionality
* Artifact CRUD functionality
* Authorization enforcement

---

## 📸 Screenshots

Screenshots demonstrating functionality are included in the `screenshots/` folder.

---

## 🔐 Authentication Flow

1. User registers with username, email, and password
2. Password is hashed using bcrypt
3. User logs in
4. Server validates credentials
5. Session is created using express-session
6. Session ID is stored in a cookie (`connect.sid`)
7. Protected routes verify session before granting access

---

## ⚠️ Notes

* Cookies are HTTP-only for security
* User data is never stored in plain text
* Each user can only manage their own data

---

## 👨‍💻 Author

Gbemiro Abolaji
George Brown College
Practical Nursing / Software Development
