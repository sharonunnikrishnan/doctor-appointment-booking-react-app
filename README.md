# 🏥 Doctor Appointment Booking Frontend

A modern React-based frontend application for the Doctor Appointment Booking System.

This project consumes a Laravel REST API and provides an intuitive user interface for patients to manage doctor appointments.

---

# 🚀 Features

## Authentication

- User Login
- User Logout
- Protected Routes
- JWT/Sanctum Token Storage
- Automatic Authorization Headers

## Doctors

- View Available Doctors
- Doctor Specialization Display
- Consultation Fee Display
- Experience Information

## Appointments

- Book Appointment
- Select Doctor
- Select Appointment Date
- Select Appointment Time
- View Appointment History
- Cancel Appointment

## Security

- Protected Pages
- Route Guards
- Token-Based Authentication
- Unauthorized Access Prevention

---

# 🛠️ Tech Stack

## Frontend

- React 19
- Vite
- React Router DOM
- Axios
- Bootstrap 5

## Backend

This frontend consumes APIs from:

- Laravel 13 REST API
- Laravel Sanctum Authentication
- MySQL Database

---

# 📂 Project Structure

```text
src
│
├── api
│   └── axios.js
│
├── components
│   ├── Navbar.jsx
│   └── ProtectedRoute.jsx
│
├── pages
│   ├── Login.jsx
│   ├── Doctors.jsx
│   ├── BookAppointment.jsx
│   └── Appointments.jsx
│
├── services
│   ├── authService.js
│   ├── doctorService.js
│   └── appointmentService.js
│
├── App.jsx
│
└── main.jsx
```

---

# 🏗️ Architecture

```text
React Components
        ↓
Service Layer
        ↓
Axios API Client
        ↓
Laravel REST API
        ↓
MySQL Database
```

---

# 🔐 Authentication Flow

```text
User Login
     ↓
Laravel API Validation
     ↓
Sanctum Token Generated
     ↓
Token Stored in localStorage
     ↓
Protected Pages Accessible
```

Example:

```javascript
localStorage.setItem(
    'token',
    response.token
);
```

Authorization header added automatically:

```http
Authorization: Bearer TOKEN
```

---

# 🌐 API Configuration

## Axios Client

```javascript
import axios from 'axios';

const api = axios.create({

    baseURL:
        'http://127.0.0.1:8000/api'

});
```

Interceptor automatically attaches token:

```javascript
api.interceptors.request.use(
    config => {

        const token =
            localStorage.getItem('token');

        if(token)
        {
            config.headers.Authorization =
                `Bearer ${token}`;
        }

        return config;
    }
);
```

---

# 📄 Pages

## Login Page

Route:

```text
/
```

Features:

- Email Login
- Password Login
- Error Handling
- Token Storage
- Automatic Redirection

---

## Doctors Page

Route:

```text
/doctors
```

Features:

- Fetch Doctors
- Display Specialization
- Display Consultation Fee
- Display Experience

API:

```http
GET /api/doctors
```

---

## Book Appointment Page

Route:

```text
/book-appointment
```

Features:

- Select Doctor
- Select Date
- Select Time
- Create Appointment
- Success/Error Messages

API:

```http
POST /api/appointments
```

Example Request:

```json
{
    "doctor_id":1,
    "appointment_date":"2026-06-15",
    "appointment_time":"10:00"
}
```

---

## My Appointments Page

Route:

```text
/appointments
```

Features:

- Appointment History
- Appointment Status
- Cancel Appointment

API:

```http
GET /api/appointments
```

---

# 🔒 Protected Routes

Protected routes prevent unauthenticated access.

Example:

```jsx
<ProtectedRoute>

    <Doctors />

</ProtectedRoute>
```

Implementation:

```jsx
const token =
    localStorage.getItem('token');

return token
    ? children
    : <Navigate to="/" />;
```

---

# 🧭 Navigation

Navbar includes:

```text
Doctors
Book Appointment
My Appointments
Logout
```

Logout:

```javascript
localStorage.removeItem(
    'token'
);
```

---

# 📡 API Services

## Authentication Service

```javascript
login()

logout()
```

File:

```text
services/authService.js
```

---

## Doctor Service

```javascript
getDoctors()
```

File:

```text
services/doctorService.js
```

---

## Appointment Service

```javascript
createAppointment()

getAppointments()

deleteAppointment()
```

File:

```text
services/appointmentService.js
```

---

# ⚙️ Installation

## Clone Repository

```bash
git clone https://github.com/your-username/doctor-booking-ui.git
```

Move into project:

```bash
cd doctor-booking-ui
```

---

## Install Dependencies

```bash
npm install
```

---

## Install Required Packages

```bash
npm install axios react-router-dom bootstrap
```

---

## Configure Backend URL

Open:

```text
src/api/axios.js
```

Update:

```javascript
baseURL:
'http://127.0.0.1:8000/api'
```

to match your Laravel API.

---

## Start Development Server

```bash
npm run dev
```

Application:

```text
http://localhost:5173
```

---

# 🔧 Build for Production

Create production build:

```bash
npm run build
```

Preview build:

```bash
npm run preview
```

Output directory:

```text
dist/
```

---

# 🧪 Manual Testing Checklist

## Authentication

- [ ] Login Success
- [ ] Login Failure
- [ ] Token Stored
- [ ] Logout

## Doctors

- [ ] Doctors Loaded
- [ ] Doctor Details Displayed

## Appointments

- [ ] Appointment Created
- [ ] Appointment Listed
- [ ] Appointment Cancelled

## Security

- [ ] Protected Routes Working
- [ ] Unauthorized Access Blocked

---

# 📚 React Concepts Demonstrated

This project demonstrates:

## Core React

- Components
- JSX
- Props
- State Management
- Event Handling

## React Hooks

- useState
- useEffect

## Routing

- BrowserRouter
- Routes
- Route
- Navigate

## API Integration

- Axios
- Async/Await
- Error Handling

## Authentication

- Protected Routes
- Local Storage
- Token Management

---

# 🚀 Future Enhancements

- Registration Page
- Doctor Dashboard
- Admin Dashboard
- Doctor Availability Slots
- Appointment Status Updates
- Pagination
- Search & Filters
- Profile Management
- Notifications
- Calendar View
- Dark Mode
- Redux Toolkit
- React Query

---

# 👨‍💻 Author

**Sharon Unnikrishnan**

Laravel Developer | React Developer | PHP Developer

Skills:

- Laravel
- React.js
- PHP
- MySQL
- REST APIs
- Sanctum Authentication
- Axios
- Bootstrap
- JavaScript

GitHub:
https://github.com/your-username

Portfolio:
https://keravibes.com

---

## Backend Repository

This frontend works together with the Laravel API backend:

Doctor Appointment Booking API

Features:

- Sanctum Authentication
- Doctor CRUD
- Appointment CRUD
- Policies
- Events
- Queue Jobs
- Email Notifications
- Pest/PHPUnit Testing

---