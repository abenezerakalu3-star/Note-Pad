# Note Pad Project

A full stack note-taking application with a React + Vite frontend and an Express + MongoDB backend.

## Overview

This project provides a simple notes management system where users can create, view, update, and delete notes. The frontend is built with React, Vite, Tailwind CSS and Axios, while the backend is powered by Express, Mongoose, and MongoDB.

## Features

- Create new notes with title and detail
- View a list of saved notes
- Edit note content
- Delete notes
- REST API backend with database persistence
- Responsive frontend with client-side routing

## Tech Stack

- Frontend
  - React
  - Vite
  - Tailwind CSS
  - Axios
  - React Router
  - react-hot-toast
  - lucide-react

- Backend
  - Node.js
  - Express
  - MongoDB
  - Mongoose
  - dotenv
  - cors
  - express-rate-limit
  - nodemon (development)

## Repository Structure

- `backend/` - Express API server
  - `src/app.js` - Server entrypoint
  - `src/config/db.js` - MongoDB connection logic
  - `src/route/note.route.js` - Note API routes
  - `src/controller/note.controller.js` - Note CRUD handlers
  - `src/model/note.js` - Note Mongoose schema

- `frontend/` - React client application
  - `src/App.jsx` - Route definitions
  - `src/main.jsx` - Application bootstrap
  - `src/page/home.jsx` - Notes list and delete behavior
  - `src/page/create.jsx` - Create note form
  - `src/page/detail.jsx` - Note detail and update form
  - `src/components/` - UI components

## Environment Variables

The backend and frontend each use environment configuration.

### Backend
Create a `.env` file inside `backend/` with:

```env
CLIENT_URL="http://localhost:5173"
MONGO_URL="your_mongodb_connection_string"
PORT=5000
```

### Frontend
Create a `.env` file inside `frontend/` with:

```env
VITE_API_URL="http://localhost:5000/api/note"
```

## Setup and Run

### Backend

```bash
cd backend
npm install
npm run dev
```

The backend listens on `http://localhost:5000` by default.

### Frontend

```bash
cd frontend
npm install
npm run dev
```

The frontend will start on the Vite development server, usually `http://localhost:5173`.

## API Endpoints

Base API path: `/api/note`

- `GET /api/note` - Get all notes
- `GET /api/note/:id` - Get a single note
- `POST /api/note` - Create a note
- `PUT /api/note/:id` - Update a note
- `DELETE /api/note/:id` - Delete a note

## Frontend Routes

- `/` - Home page with note list
- `/create-note` - Create note page
- `/note/:id` - Edit note detail page

## Notes

- The backend uses `express.json()` and CORS settings from `CLIENT_URL`.
- The frontend reads the API URL from `import.meta.env.VITE_API_URL`.
- MongoDB must be available for the backend to connect successfully.

## Contribution

If you want to extend the project, consider adding:

- user authentication
- search and filter for notes
- note categories or tags
- rich text editing

## License

This project currently uses the same license style as the backend package (`ISC`).
