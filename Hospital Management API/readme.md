# 🏥 Hospital Management API

A RESTful Hospital Management API built with **Node.js** and **Express.js** to manage patients, doctors, appointments, and medical records. This project focuses on learning Express middleware, clean project structure, and REST API development.

## 🚀 Features

- CRUD operations for Patients
- CRUD operations for Doctors
- Appointment management
- Medical record management
- Custom Express middleware
- Request logging & tracking
- Response time measurement
- Maintenance mode
- Centralized error handling
- JSON file-based storage

## 🛠️ Tech Stack

- Node.js
- Express.js
- JavaScript (ES Modules)
- JSON

## 📁 Project Structure

```text
Hospital-Management-API/
├── controllers/
├── middleware/
├── routes/
├── utils/
├── data/
├── server.js
└── package.json
```

## ⚙️ Installation

```bash
git clone https://github.com/your-username/hospital-management-api.git

cd hospital-management-api

npm install
```

## ▶️ Run the Project

Development:

```bash
npm run dev
```

Production:

```bash
npm start
```

Server:

```
http://localhost:3000
```

## API Endpoints

### Patients

- GET `/patients`
- GET `/patients/:id`
- POST `/patients`
- PUT `/patients/:id`
- DELETE `/patients/:id`

### Doctors

- GET `/doctors`
- POST `/doctors`

### Appointments

- GET `/appointments`
- POST `/appointments`
- DELETE `/appointments/:id`

### Medical Records

- GET `/records`
- POST `/records`

### Admin

- POST `/admin/maintenance`
- GET `/admin/stats`

## 🧩 Middleware

- Logger
- Request Counter
- Request Time
- Response Time
- API Key Authentication
- Maintenance Mode
- Validation Middleware
- Duplicate Check
- Error Handler
- Not Found Handler

## 🧪 Testing

Example:

```bash
curl http://localhost:3000/patients
```

or test using **Postman**.

⭐ If you found this project useful, consider giving it a star on GitHub.
