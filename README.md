# DeskFlow — Support Ticket Triage Board

DeskFlow is a modern, responsive, and robust Support Ticket Triage Board built using the MERN stack (MongoDB, Express, React, Node.js). It allows support agents to efficiently triage, prioritize, and manage customer support tickets while tracking Service Level Agreement (SLA) breaches based on priority.

## Features

- **Kanban Board Interface**: Drag and drop tickets between statuses (`open`, `in_progress`, `resolved`, `closed`).
- **SLA Tracking**: Automatically calculates ticket age and flags breached tickets based on priorities (`urgent`: 1h, `high`: 4h, `medium`: 24h, `low`: 72h).
- **Filtering & Stats**: Filter tickets by Status, Priority, and SLA health. View live statistics on the dashboard.
- **Optimistic UI Updates**: Seamless drag-and-drop experience using `@dnd-kit/core` and `Zustand`.
- **Validation & Error Handling**: Robust backend validation using `Joi` and centralized error handling middleware.

## Tech Stack

### Frontend
- **React (Vite)**: Fast, modern UI development.
- **Zustand**: Lightweight, scalable state management.
- **@dnd-kit/core**: Accessible, modern drag-and-drop architecture.
- **Axios**: HTTP client.
- **CSS Modules**: Scoped, maintainable vanilla CSS.

### Backend
- **Node.js + Express**: Scalable API server.
- **MongoDB + Mongoose**: Document-based NoSQL database.
- **Joi**: Request validation.
- **CORS**: Cross-origin resource sharing configured for secure frontend communication.

## Local Setup

### Prerequisites
- Node.js (v18+)
- MongoDB (Local or Atlas URI)

### 1. Clone the repository
```bash
git clone <repository-url>
cd BAJAJ_FINSERV_HEALTH
```

### 2. Backend Setup
```bash
cd backend
npm install
```
Create a `.env` file in the `backend` directory based on `.env.example`:
```env
PORT=8000
MONGODB_URI=mongodb+srv://<username>:<password>@cluster0.mongodb.net
CORS_ORIGIN=http://localhost:5173
NODE_ENV=development
```
Start the backend server:
```bash
npm run dev
```

### 3. Frontend Setup
```bash
cd frontend
npm install
```
Create a `.env` file in the `frontend` directory:
```env
VITE_API_URL=http://localhost:8000/api/v1
```
Start the frontend development server:
```bash
npm run dev
```

## Deployment

- **Backend**: Can be deployed to Render using the provided `render.yaml`. Connect your GitHub repo and select the backend directory. Add your `MONGODB_URI` and `CORS_ORIGIN` to Render's environment variables.
- **Frontend**: Can be deployed to Vercel. Import the `frontend` directory, set the build command to `npm run build`, output directory to `dist`, and add the `VITE_API_URL` environment variable pointing to your deployed backend URL.

## Architecture Decisions

- **Why Zustand?** It reduces boilerplate compared to Redux or Context API, making it ideal for managing the global tickets state, filters, and loading/error states without excessive re-renders.
- **Why @dnd-kit?** `react-beautiful-dnd` is deprecated and lacks modern React concurrent mode support. `@dnd-kit` is modular, highly customizable, and accessible.
- **SLA Calculation**: `slaBreached` and `ageMinutes` are calculated dynamically on the backend (using Mongoose virtuals) and frontend to ensure accuracy without requiring complex, heavy cron jobs for this specific requirement scale.
