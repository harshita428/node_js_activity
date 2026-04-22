# Student Profile App

A full-stack web application to view and edit a student profile, built with React (Vite) on the frontend and Node.js/Express on the backend.

## Project Structure

```
student-profile/
├── backend/
│   ├── server.js        # Express API server
│   └── package.json
└── frontend/
    ├── src/
    │   ├── App.jsx                    # Root component, fetches & manages state
    │   └── components/
    │       ├── ProfileView.jsx        # Displays student profile
    │       └── ProfileEdit.jsx        # Edit form
    ├── index.html
    ├── vite.config.js
    └── package.json
```

## Prerequisites

- [Node.js](https://nodejs.org/) v16+
- npm

## Getting Started

### 1. Install dependencies

```bash
# Backend
cd backend
npm install

# Frontend
cd ../frontend
npm install
```

### 2. Run the backend

```bash
cd backend
node server.js
```

Server starts at `http://localhost:5000`

### 3. Run the frontend

```bash
cd frontend
npm run dev
```

App opens at `http://localhost:3000`

## API Endpoints

| Method | Endpoint      | Description            |
|--------|---------------|------------------------|
| GET    | /api/student  | Fetch student profile  |
| PUT    | /api/student  | Update student profile |

## Features

- Loads default student data on startup
- View profile with avatar, bio, and contact details
- Edit all fields via a clean form
- Changes saved to the backend and reflected instantly in the UI

## Tech Stack

- Frontend: React 18, Vite
- Backend: Node.js, Express
- Styling: Inline CSS (no external libraries)
